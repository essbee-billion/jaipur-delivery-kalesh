// Procedural Web Audio SFX + Indian Meme Voiceover Engine (deliverykalesh.in style)
(function (global) {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.engineOsc = null;
      this.engineGain = null;
      this.lastVoiceAt = -Infinity;
      this.ready = Promise.all(['commentary','bazaar'].map(async id => {
        const data = await fetch('assets/' + id + '.mp3').then(r => r.arrayBuffer());
        this[id] = await new OfflineAudioContext(1,1,44100).decodeAudioData(data);
      })).catch(() => {});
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

    // Each isolated line has a 3.5s slot in the local voice recording.
    speakMeme(index) {
      const now = performance.now();
      if (!this.ctx || this.muted || (index && now - this.lastVoiceAt < 3100)) return;
      this.lastVoiceAt = now;
      this.voice?.stop();
      if (this.commentary) {
        this.voice = this.ctx.createBufferSource();
        this.voice.buffer = this.commentary;
        this.voice.connect(this.ctx.destination);
        this.voice.start(0, index * 3.5, 3.42);
      } else if (window.speechSynthesis) {
        const lines = ["पधारो म्हारे जयपुर! चल भाई, रेस शुरू!","भाई, सड़क है, बैटल रॉयल नहीं!","ये ले, हवाई चप्पल!","पार्सल मिल गया, अब भाग!","अरे, ऑर्डर ले गया वो!","पैसे आ गए! अब होगी पार्टी!","चाय पी, रॉकेट बन!","अरे भाई भाई भाई!","कचौरी ठंडी हो जाएगी यार!","उड़ता हुआ जयपुर!"];
        const line = new SpeechSynthesisUtterance(lines[index]);
        line.lang = 'hi-IN';
        speechSynthesis.cancel();
        speechSynthesis.speak(line);
      }
    }

    updateEngine(speedRatio, active) {
      if (!this.ctx || !this.engineOsc || !this.engineGain) return;
      if (this.active !== (active && !this.muted)) {
        this.active = active && !this.muted;
        this.bed.gain.setTargetAtTime(this.active ? 0.27 : 0, this.ctx.currentTime, 0.12);
        if (!this.active) {
          this.voice?.stop();
          window.speechSynthesis?.cancel();
        }
      }
      if (this.muted || !active) {
        this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
        return;
      }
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
      this.speakMeme(7);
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
      this.speakMeme(9);
    }

    playAlert() {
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
      this.speakMeme(4);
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
      this.speakMeme(5);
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
