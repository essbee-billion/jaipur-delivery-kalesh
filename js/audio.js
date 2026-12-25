// Procedural Web Audio SFX + Indian Meme Voiceover Engine (deliverykalesh.in style)
(function (global) {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.engineOsc = null;
      this.engineGain = null;
      this.plays = [];
      this.nextLine = 0;
      this.ready = Promise.allSettled(['memes','commentary','bazaar'].map(async id => {
        const data = await fetch('assets/' + id + '.mp3').then(r => r.arrayBuffer());
        this[id] = await new OfflineAudioContext(1,1,44100).decodeAudioData(data);
      }));
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.engineOsc = this.ctx.createOscillator();
      this.engineGain = this.ctx.createGain();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 55;
      this.engineGain.gain.value = 0;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 240;

      this.engineOsc.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();
      this.pulse = this.ctx.createOscillator();
      this.pulse.type = 'triangle';
      this.pulse.connect(filter);
      this.pulse.start();
      this.bed = this.ctx.createGain();
      this.bed.gain.value = 0;
      this.bed.connect(this.ctx.destination);
      this.ready.then(() => {
        if (!this.bazaar) return;
        const traffic = this.ctx.createBufferSource();
        traffic.buffer = this.bazaar;
        traffic.loop = true;
        traffic.connect(this.bed);
        traffic.start();
      });
    }

    setMuted(m) {
      this.muted = m;
      if (m) this.updateEngine(0,false);
      if (this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      }
      try {
        if (m && window.speechSynthesis) window.speechSynthesis.cancel();
      } catch (_) {}
    }

    // A single short queue keeps a nearby pickup from being lost during the
    // opening line. A delivery, theft or timeout supersedes lesser reactions.
    speakMeme(index) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const priority = [4,5,11,13,15].includes(index) ? 3 :
        [1,2,3,7,9,10,12,14].includes(index) ? 2 : 1;
      if (index && now < this.nextLine) {
        if (priority < 2 || priority < (this.pending?.priority || 0)) return;
        this.pending = {index,priority};
        return;
      }
      this.pending = null;
      const count = this.plays[index] || 0;
      this.plays[index] = count + 1;
      // Alternate takes on repeated events without making the first gag random.
      const useOld = index < 10 && this.commentary && (!this.memes || count % 3 === 2);
      const buffer = useOld ? this.commentary : this.memes;
      this.voice?.stop();
      window.speechSynthesis?.cancel();
      this.nextLine = now + 3.25;
      if (buffer) {
        const voice = this.ctx.createBufferSource();
        voice.buffer = buffer;
        voice.playbackRate.value = 1.075;
        voice.connect(this.ctx.destination);
        voice.start(0,index*3.5,3.45);
        this.voice = voice;
      } else if (window.speechSynthesis) {
        const lines = ["जयपुर वालों, आज तो सिस्टम हिला देंगे!","भाई, ये क्या कर रहा है तू?","मम्मी की चप्पल! निशाना एकदम सटीक!","पार्सल अपना है! बाकी सब मोह माया!","अरे, मेरे साथ स्कैम हो गया!","पच्चीस दिन में पैसा डबल? आज ही डबल!","चाय पियो, बिस्कुट खाओ, भागो!","मारो, मुझे मारो! दिवाली है क्या?","जल्दी बोल, कल सुबह पनवेल निकलना है!","पापा की परी, हवा में उड़ी!","बोलो ज़ुबान केसरी! जयपुर एडिशन!","गज़ब बेइज़्ज़ती है यार!","ये तो धोती खोल रहा है!","रसौड़े में कौन था? कचौरी कहाँ है?","ओ भाई! मुझे घर जाना है!","मौज कर दी, भाई ने!"];
        const line = new SpeechSynthesisUtterance(lines[index]);
        line.lang = 'hi-IN';
        speechSynthesis.speak(line);
      }
      // Leave room for the punchline in the street noise.
      this.bed.gain.cancelScheduledValues(now);
      this.bed.gain.setTargetAtTime(.08,now,.04);
      this.bed.gain.setTargetAtTime(.27,now+2.8,.14);
    }

    // Pitch sweeps for the comedy sting, comeback and flight cues.
    sting(kind) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const sweeps = {
        fail: [[330,90,.36,0],[180,48,.42,.24]],
        steal: [[105,710,.16,0],[340,96,.24,.14]],
        fly: [[280,1420,.48,0],[320,1660,.46,.06]],
        thump: [[142,39,.26,0],[76,36,.36,.03]]
      };
      for(const [a,b,length,offset] of sweeps[kind]){
        const osc=this.ctx.createOscillator(),gain=this.ctx.createGain();
        const t=now+offset;
        osc.type=kind==='thump'?'sine':'triangle';
        osc.frequency.setValueAtTime(a,t);
        osc.frequency.exponentialRampToValueAtTime(b,t+length);
        gain.gain.setValueAtTime(.001,t);
        gain.gain.linearRampToValueAtTime(kind === 'thump' ? .24 : .085,t+.012);
        gain.gain.exponentialRampToValueAtTime(.001,t+length);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t+length+.01);
      }
    }

    updateEngine(speedRatio, active) {
      if (!this.ctx || !this.engineOsc || !this.engineGain) return;
      if (this.active !== (active && !this.muted)) {
        this.active = active && !this.muted;
        if (!this.active) {
          this.bed.gain.cancelScheduledValues(this.ctx.currentTime);
          this.bed.gain.setTargetAtTime(0,this.ctx.currentTime,.035);
          this.pending = null;
          this.nextLine = 0;
          this.voice?.stop();
          window.speechSynthesis?.cancel();
        } else if (this.ctx.currentTime >= this.nextLine) {
          this.bed.gain.setTargetAtTime(.27,this.ctx.currentTime,.1);
        }
      }
      if (this.muted || !active) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        return;
      }
      if (this.pending && this.ctx.currentTime >= this.nextLine) this.speakMeme(this.pending.index);
      const freq = 52 + Math.min(1.5, speedRatio) * 90;
      const vol = 0.016 + Math.min(1, speedRatio) * 0.026;
      this.pulse.frequency.setTargetAtTime(freq*.503,this.ctx.currentTime,.08);
      this.engineOsc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.06);
      this.engineGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.06);
    }

    // Air rush on boost and a short tyre squeal on hard braking.
    roadEffects(speed, nitro, braking) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      if (nitro && !this.boosting) {
        const source = this.ctx.createBufferSource();
        const buffer = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate*.55), this.ctx.sampleRate);
        const data=buffer.getChannelData(0);
        for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
        source.buffer=buffer;
        const filter=this.ctx.createBiquadFilter();
        filter.type='bandpass';
        filter.frequency.setValueAtTime(340,now);
        filter.frequency.exponentialRampToValueAtTime(3200,now+.47);
        const gain=this.ctx.createGain();
        gain.gain.setValueAtTime(.001,now);
        gain.gain.exponentialRampToValueAtTime(.27,now+.11);
        gain.gain.exponentialRampToValueAtTime(.001,now+.54);
        source.connect(filter).connect(gain).connect(this.ctx.destination);
        source.start(now);
        this.speakMeme(6);
      }
      if(braking && !this.braking && speed>215){
        const osc=this.ctx.createOscillator(),gain=this.ctx.createGain();
        osc.type='triangle';
        osc.frequency.setValueAtTime(1150,now);
        osc.frequency.linearRampToValueAtTime(820,now+.18);
        gain.gain.setValueAtTime(.038,now);
        gain.gain.exponentialRampToValueAtTime(.001,now+.22);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now+.23);
      }
      this.boosting=nitro;
      this.braking=braking;
    }

    playHorn() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      // Musical Indian Desi Truck/Scooter Horn: Pee-Pee-Poo!
      [
        [523, 0, 0.09],
        [659, 0.1, 0.09],
        [784, 0.2, 0.18]
      ].forEach(([freq, delay, dur]) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.09, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.01);
      });
    }

    playChappal() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    playSlapHit() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      // Crisp comedic slap!
      const len = Math.floor(this.ctx.sampleRate * 0.11);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.025));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      this.speakMeme(2);
    }

    playExplosion() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.42);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.12));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(75, now + 0.4);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.36, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.41);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
      this.sting("thump");
      this.speakMeme(7);
    }

    playKesari() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.14, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.3);
      });
      this.speakMeme(10);
    }

    playUdta() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.12, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.27);
      });
      this.sting("fly");
      this.speakMeme(9);
    }

    playAlert(lost = false) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [740, 520, 740, 520].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.07, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.07);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.08);
      });
      this.sting(lost ? 'fail' : 'steal');
      this.speakMeme(lost ? 11 : 4);
    }

    playCash() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [880, 1174.66, 1567.98, 1760].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.12, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.24);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.26);
      });
      this.speakMeme((this.plays[5]||0) > (this.plays[15]||0) ? 15 : 5);
    }

    playCrash() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    playPickup() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.15);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }
  }

  global.SoundEngine = new SoundEngine();
})(window);
