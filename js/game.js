// Main 3D Game Loop, Competitive Parcel Race, Meme Triggers, Minimap & UI Controller
(function () {
  const MapRef = window.JaipurMap;
  const Sound = window.SoundEngine;
  const World3D = window.World3D;
  const { Player, TrafficUnit } = window.GameEntities;

  const canvas = document.getElementById('game-canvas');
  let world3d;
  const miniCanvas = document.getElementById('minimap-canvas');
  const miniCtx = miniCanvas.getContext('2d');
  const fullMapCanvas = document.getElementById('fullmap-canvas');
  const fullMapCtx = fullMapCanvas.getContext('2d');

  // UI Elements
  const startScreen = document.getElementById('start-screen');
  const hud = document.getElementById('hud');
  const pauseModal = document.getElementById('pause-modal');
  const fullmapModal = document.getElementById('fullmap-modal');
  const gameoverModal = document.getElementById('gameover-modal');
  const memeBannerEl = document.getElementById('meme-banner');

  const popupLayer = document.createElement('div');
  popupLayer.className = 'floating-popups';
  hud.appendChild(popupLayer);

  const els = {
    bestScore: document.getElementById('start-best-score'),
    appName: document.getElementById('hud-app-name'),
    zone: document.getElementById('hud-current-zone'),
    money: document.getElementById('hud-money'),
    deliveries: document.getElementById('hud-deliveries'),
    combo: document.getElementById('hud-combo'),
    hpText: document.getElementById('hud-hp-text'),
    hpBar: document.getElementById('hud-hp-bar'),
    nitroText: document.getElementById('hud-nitro-text'),
    nitroBar: document.getElementById('hud-nitro-bar'),
    speed: document.getElementById('hud-speed'),
    orderPill: document.getElementById('order-status-pill'),
    orderHolder: document.getElementById('order-holder'),
    orderTimer: document.getElementById('order-timer'),
    orderTitle: document.getElementById('order-title'),
    orderFrom: document.getElementById('order-from'),
    orderTo: document.getElementById('order-to'),
    orderReward: document.getElementById('order-reward'),
    orderDist: document.getElementById('order-distance'),
    countChappal: document.getElementById('count-chappal'),
    countBomb: document.getElementById('count-bomb'),
    cdHorn: document.getElementById('cd-horn'),
    cdNitro: document.getElementById('cd-nitro'),
    kaleshFeed: document.getElementById('kalesh-feed')
  };

  let selectedRider = 'blinksit';
  let state = 'menu'; // 'menu' | 'playing' | 'paused' | 'fullmap' | 'gameover'
  let player = null;
  let traffic = [];
  let chappals = [];
  let bombs = [];
  let pickups = [];
  let particles = [];
  let floatingTexts = [];
  let hornRings = [];

  let activeOrder = null;
  let gpsPath = [];
  let money = 0;
  let deliveries = 0;
  let combo = 1;
  let bestCombo = 1;
  let kaleshCount = 0;
  let bestScore = parseInt(localStorage.getItem('jaipur_kalesh_best') || '0', 10);

  let shakeTimer = 0;
  let shakeMag = 0;
  let gameTime = 0;
  let memeTimer = 0;
  let lastFrame = performance.now();
  const projVec = new THREE.Vector3();

  const input = {
    up: false,
    down: false,
    left: false,
    right: false,
    nitro: false
  };

  els.bestScore.textContent = `BEST: ₹${bestScore}`;

  window.addEventListener('resize', () => {
    world3d?.resize();
  });

  // Automatic Device Detection (Phone / Tablet / Desktop) + Manual Override
  const touchControlsEl = document.getElementById('touch-controls');
  const controlsStripEl = document.getElementById('controls-strip');
  let controlMode = 'auto';
  let touchActive = false;

  function detectDeviceType() {
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    const maxDim = Math.max(window.innerWidth, window.innerHeight);
    if (!hasTouch && !coarsePointer) return 'desktop';
    if (maxDim <= 760 || minDim <= 520) return 'phone';
    return 'tablet';
  }

  function applyControlMode() {
    const detected = detectDeviceType();
    if (controlMode === 'touch') {
      touchActive = true;
    } else if (controlMode === 'desktop') {
      touchActive = false;
    } else {
      touchActive = detected === 'phone' || detected === 'tablet';
    }

    touchControlsEl.classList.toggle('hidden', !touchActive);
    const toggleBtn = document.getElementById('btn-toggle-touch');
    if (toggleBtn) {
      toggleBtn.style.borderColor = touchActive ? '#f5c518' : '';
    }
    if (controlsStripEl) {
      controlsStripEl.innerHTML = touchActive
        ? '<span><b>◀ / ▶</b> Steer</span><span><b>RACE / BRAKE</b> Drive</span><span><b>☕ NITRO</b> Boost</span><span><b>Tap Icons</b> Chappal / Bomb / Horn</span><span><b>🎥</b> 3D Cam</span>'
        : '<span><b>WASD / Arrows</b> Drive</span><span><b>Shift</b> Chai Nitro</span><span><b>Space / H</b> Horn</span><span><b>E / Click</b> Chappal</span><span><b>Q / R-Click</b> Sutli Bomb</span><span><b>C</b> 3D Cam</span><span><b>M</b> Jaipur Map</span>';
    }
  }

  window.addEventListener('resize', applyControlMode);
  applyControlMode();

  document.querySelectorAll('.mode-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach((p) => p.classList.remove('selected'));
      pill.classList.add('selected');
      controlMode = pill.dataset.mode;
      applyControlMode();
    });
  });

  const riders = Object.entries(window.GameEntities.RIDERS);
  const specs = ['Quick acceleration', 'Sharp handling', 'Extra HP · 25% tips', 'Top speed'];
  let selection = 0;
  function cycle(dir) {
    selection = (selection + dir + riders.length) % riders.length;
    const [key, cfg] = riders[selection];
    selectedRider = key;
    document.getElementById('brand').textContent = cfg.name;
    document.getElementById('spec').textContent = specs[selection];
    document.querySelector('.helmet').style.color = cfg.color;
  }
  document.getElementById('prev').onclick = () => cycle(-1);
  document.getElementById('next').onclick = () => cycle(1);
  const guide = document.getElementById('guide');
  document.getElementById('help').onclick = () => guide.showModal();
  document.getElementById('close-help').onclick = () => guide.close();
  document.getElementById('menu-audio').onclick = () => document.getElementById('btn-mute').click();
  document.getElementById('quit').onclick = () => {
    pauseModal.classList.add('hidden');
    document.getElementById('btn-change-rider').click();
  };
  window.addEventListener('blur', () => {
    for (const k in input) input[k] = false;
    if (state === 'playing') togglePause();
    Sound.updateEngine(0, false);
  });

  function showMemeBanner(text, bg = 'linear-gradient(135deg, #f59e0b, #ef4444)') {
    memeBannerEl.textContent = text;
    memeBannerEl.style.background = bg;
    memeBannerEl.classList.remove('hidden');
    memeTimer = 2.4;
  }

  function pushFeed(text) {
    const div = document.createElement('div');
    div.className = 'feed-item';
    div.textContent = text;
    els.kaleshFeed.prepend(div);
    while (els.kaleshFeed.children.length > 4) {
      els.kaleshFeed.lastChild.remove();
    }
    setTimeout(() => {
      if (div.parentNode) div.remove();
    }, 3600);
  }

  function spawnParticles(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.3 + Math.random() * 0.9) * speed;
      const mesh3d = world3d.createParticleMesh(color);
      mesh3d.position.set(x, 12, y);
      particles.push({
        x,
        y,
        zHeight: 12 + Math.random() * 8,
        vz: 40 + Math.random() * 90,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8,
        mesh3d
      });
    }
  }

  function addFloatingText(x, y, text, color) {
    const el = document.createElement('div');
    el.className = 'floating-popup';
    el.textContent = text;
    el.style.color = color;
    popupLayer.appendChild(el);
    floatingTexts.push({ x, y, height: 36, life: 1.2, maxLife: 1.2, el });
  }

  function triggerShake(mag, dur) {
    shakeMag = Math.max(shakeMag, mag);
    shakeTimer = Math.max(shakeTimer, dur);
  }

  function clearDynamic3D() {
    if (player && player.mesh3d) world3d.removeMesh(player.mesh3d.root);
    for (const t of traffic) world3d.removeMesh(t.mesh3d);
    for (const c of chappals) world3d.removeMesh(c.mesh3d);
    for (const b of bombs) world3d.removeMesh(b.mesh3d);
    for (const p of pickups) world3d.removeMesh(p.mesh3d);
    for (const pt of particles) world3d.removeMesh(pt.mesh3d);
    for (const hr of hornRings) world3d.removeMesh(hr.mesh3d);
    for (const ft of floatingTexts) {
      if (ft.el && ft.el.parentNode) ft.el.remove();
    }
  }

  let firstOrder;
  function createOrder() {
    if (player) player.hasParcel = false;
    for (const t of traffic) t.hasParcel = false;

    const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
    const stop = l => ({...l, x:MapRef.NODES[l.node].x, y:MapRef.NODES[l.node].y});
    const stops = MapRef.LANDMARKS.map(stop);
    const shops = MapRef.ORDER_ITEMS.map(item => ({item, spot: stops.find(l => l.id === item.fromId)}));
    const nearby = shops.filter(s => distance(player,s.spot) > 180).sort((a,b) => distance(player,a.spot)-distance(player,b.spot));
    const {item:itemObj, spot:pickupLm} = firstOrder ? shops[0] : nearby[Math.floor(Math.random()*3)];
    const options = stops.filter(l => l.node !== pickupLm.node && distance(l,pickupLm)>350)
      .sort((a,b) => distance(pickupLm,a)-distance(pickupLm,b));
    const dropLm = firstOrder ? {...MapRef.NODES.subhashChowk, node:'subhashChowk'} : options[Math.floor(Math.random()*(deliveries<3 ? 6 : options.length))];
    firstOrder = false;

    const dist = Math.hypot(pickupLm.x - dropLm.x, pickupLm.y - dropLm.y);
    const baseReward = Math.round(110 + dist * 0.027);
    const timeLimit = Math.round(38 + (dist + distance(player,pickupLm)) * 0.009);

    activeOrder = {
      title: itemObj.item,
      pickup: pickupLm,
      dropoff: dropLm,
      mode: 'pickup', // 'pickup' | 'dropoff'
      holder: null, // null | 'player' | TrafficUnit
      timer: timeLimit,
      maxTime: timeLimit,
      reward: baseReward
    };
    updateGps();
  }

  function getActiveTarget() {
    if (!activeOrder) return null;
    if (activeOrder.holder && activeOrder.holder !== 'player') {
      // Track the rival holding the stolen parcel so player can chase & chappal them!
      return { x: activeOrder.holder.x, y: activeOrder.holder.y, mode: 'pickup' };
    }
    return activeOrder.mode === 'pickup'
      ? { x: activeOrder.pickup.x, y: activeOrder.pickup.y, mode: 'pickup' }
      : { x: activeOrder.dropoff.x, y: activeOrder.dropoff.y, mode: 'dropoff' };
  }

  function updateGps() {
    const target = getActiveTarget();
    if (!target || !player) return;
    gpsPath = MapRef.route(player,target);
    world3d.updateGpsPath([player,...gpsPath],target);
  }

  function spawnTraffic(count) {
    traffic = [];
    // 1. Spawn 3 Competitive Named Rival Parcel Racers!
    const rivals = [
      { name: 'Raju_Zopto', color: '#9d4edd', node: 'chotiChaupar' },
      { name: 'Chintu_Swaggy', color: '#f77f00', node: 'ajmeriGate' },
      { name: 'Bunty_Zamato', color: '#e63946', node: 'sanganeriGate' }
    ];
    for (const rv of rivals) {
      const edge = MapRef.EDGES.find(([a, b]) => a === rv.node || b === rv.node) || MapRef.EDGES[0];
      const other = edge[0] === rv.node ? edge[1] : edge[0];
      const unit = new TrafficUnit('rival', rv.node, other, MapRef, {
        isParcelRacer: true,
        racerName: rv.name,
        color: rv.color,
        spawnAtNode: true
      });
      unit.mesh3d = world3d.createTrafficMesh('rival', rv.color);
      unit.syncMesh3D();
      traffic.push(unit);
    }

    for (const [i,type] of ['auto','suv','auto','cow','auto'].entries()) {
      const unit = new TrafficUnit(type,'subhashChowk','winds',MapRef);
      const n = MapRef.NODES.winds;
      unit.x = n.x + 65 + i*62 + (i%2 ? -20 : 19);
      unit.y = n.y - 210 - i*260;
      unit.mesh3d = world3d.createTrafficMesh(type);
      unit.syncMesh3D();
      traffic.push(unit);
    }
    // 2. Ambient Jaipur Traffic (Autos, JCTSL Buses, SUVs, Cows)
    const types = ['auto', 'auto', 'auto', 'suv', 'bus', 'cow', 'cow'];
    let attempts = 0;
    while (traffic.length < count && attempts < count * 5) {
      attempts++;
      const edge = MapRef.EDGES[Math.floor(Math.random() * MapRef.EDGES.length)];
      const type = types[Math.floor(Math.random() * types.length)];
      const flip = Math.random() > 0.5;
      const unit = new TrafficUnit(type, flip ? edge[0] : edge[1], flip ? edge[1] : edge[0], MapRef);
      if (player && Math.hypot(unit.x - player.x, unit.y - player.y) < 380) continue;
      unit.mesh3d = world3d.createTrafficMesh(unit.type, unit.color);
      unit.syncMesh3D();
      traffic.push(unit);
    }
  }

  function spawnRoadPickups(count) {
    pickups = [];
    const kinds = ['chappal', 'bomb', 'chai', 'repair', 'kesari', 'udta'];
    for (let i = 0; i < count; i++) {
      const edge = MapRef.EDGES[Math.floor(Math.random() * MapRef.EDGES.length)];
      const na = MapRef.NODES[edge[0]];
      const nb = MapRef.NODES[edge[1]];
      const t = 0.2 + Math.random() * 0.6;
      const kind = kinds[Math.floor(Math.random() * kinds.length)];

      const px = na.x + (nb.x - na.x) * t;
      const py = na.y + (nb.y - na.y) * t;
      if (Math.hypot(px-player.x,py-player.y)<350) continue;
      const mesh3d=world3d.createPickupMesh(kind);
      mesh3d.position.set(px, 0, py);
      pickups.push({ x: px, y: py, kind, bob: Math.random() * Math.PI * 2, mesh3d });
    }
  }

  function startGame() {
    Sound.init();
    if (!world3d) {
      try { world3d = new World3D(canvas, MapRef); }
      catch (error) {
        console.error(error);
        alert('Unable to start the 3D renderer. Enable hardware acceleration and WebGL, then reload.');
        return;
      }
    }
    Sound.speakMeme(0);
    for(const key in input) input[key]=false;
    clearDynamic3D();

    const startNode = MapRef.NODES.badiChaupar;
    player = new Player(selectedRider, startNode.x + 27, startNode.y - 55);
    player.angle = Math.atan2(MapRef.NODES.winds.y-player.y,MapRef.NODES.winds.x-player.x);
    player.graceTimer = 2.5;
    player.mesh3d = world3d.createPlayerMesh(player.cfg);
    player.syncMesh3D(0, input, false);

    world3d.camPos.set(player.x - Math.cos(player.angle) * 102, 56, player.y - Math.sin(player.angle) * 102);
    world3d.camLook.set(player.x + Math.cos(player.angle) * 72, 27, player.y + Math.sin(player.angle) * 72);

    money = 0;
    deliveries = 0;
    combo = 1;
    bestCombo = 1;
    kaleshCount = 0;
    memeTimer = 0;
    memeBannerEl.classList.add('hidden');
    els.kaleshFeed.innerHTML = '';
    chappals = [];
    bombs = [];
    particles = [];
    floatingTexts = [];
    hornRings = [];

    firstOrder = true;
    spawnTraffic(139);
    spawnRoadPickups(95);
    createOrder();

    els.appName.textContent = player.cfg.name;
    els.appName.style.background = player.cfg.color;
    els.appName.style.color = player.cfg.accent === '#161210' ? '#161210' : '#ffffff';

    startScreen.classList.add('hidden');
    pauseModal.classList.add('hidden');
    gameoverModal.classList.add('hidden');
    fullmapModal.classList.add('hidden');
    hud.classList.remove('hidden');

    state = 'playing';
    lastFrame = performance.now();
    updateHud();
    pushFeed('Follow the gold arrows to Hawa Mahal.');
  }

  function stealParcelFromRival(rival) {
    if (!activeOrder || activeOrder.holder !== rival) return;
    rival.hasParcel = false;
    activeOrder.holder = 'player';
    activeOrder.mode = 'dropoff';
    player.hasParcel = true;
    Sound.playPickup();
    showMemeBanner('PARCEL CHHEEN LIYA! 🛵💨', 'linear-gradient(135deg, #2a9d8f, #10b981)');
    pushFeed(`Snatched the parcel back from ${rival.racerName}!`);
    updateGps();
  }

  let lastChappalAt = 0;
  function throwChappal() {
    const now = performance.now();
    if (state !== 'playing' || !player || player.chappals <= 0 || now - lastChappalAt < 360) return;
    lastChappalAt = now;
    player.chappals--;
    Sound.playChappal();

    let bestAngle = player.angle;
    let bestD = 420;
    for (const t of traffic) {
      const d = Math.hypot(t.x - player.x, t.y - player.y);
      const priority = t.hasParcel ? d * 0.4 : d;
      if (d < bestD && t.stunTimer <= 0 && priority < bestD) {
        bestD = priority;
        bestAngle = Math.atan2(t.y - player.y, t.x - player.x);
      }
    }

    const cx = player.x + Math.cos(bestAngle) * 20;
    const cy = player.y + Math.sin(bestAngle) * 20;
    const mesh3d = world3d.createChappalMesh();
    mesh3d.position.set(cx, 18, cy);

    chappals.push({
      x: cx,
      y: cy,
      vx: Math.cos(bestAngle) * 700,
      vy: Math.sin(bestAngle) * 700,
      rot: 0,
      life: 1.4,
      mesh3d
    });
  }

  let lastBombAt = 0;
  function dropSutliBomb() {
    const now = performance.now();
    if (state !== 'playing' || !player || player.bombs <= 0 || now - lastBombAt < 360) return;
    lastBombAt = now;
    player.bombs--;
    const bx = player.x - Math.cos(player.angle) * 14;
    const by = player.y - Math.sin(player.angle) * 14;
    const mesh3d = world3d.createBombMesh();
    mesh3d.position.set(bx, 0, by);
    bombs.push({ x: bx, y: by, fuse: 0.9, mesh3d });
    addFloatingText(player.x, player.y, 'SUTLI LIT!', '#5eead4');
  }

  function honkHorn() {
    if (state !== 'playing' || !player || player.hornCd > 0) return;
    player.hornCd = 2.2 * player.cfg.cooldownMult;
    Sound.playHorn();
    const mesh3d = world3d.createHornRingMesh();
    mesh3d.position.set(player.x, 2.5, player.y);
    hornRings.push({ x: player.x, y: player.y, r: 20, maxR: 225, life: 0.45, mesh3d });

    for (const t of traffic) {
      const d = Math.hypot(t.x - player.x, t.y - player.y);
      if (d < 225) {
        const a = Math.atan2(t.y - player.y, t.x - player.x);
        const force = t.type === 'cow' ? 320 : 220;
        t.knockback(Math.cos(a) * force, Math.sin(a) * force, 0.75);
        if (t.hasParcel) stealParcelFromRival(t);
        if (t.type === 'cow') addFloatingText(t.x, t.y, 'MOO!', '#ffffff');
      }
    }
  }

  function endGame(reason, verdict) {
    state = 'gameover';
    Sound.updateEngine(0, false);
    if (money > bestScore) {
      bestScore = money;
      localStorage.setItem('jaipur_kalesh_best', String(bestScore));
      els.bestScore.textContent = `BEST: ₹${bestScore}`;
    }
    document.getElementById('gameover-reason').textContent = reason;
    document.getElementById('go-money').textContent = `₹${money}`;
    document.getElementById('go-deliveries').textContent = deliveries;
    document.getElementById('go-combo').textContent = `x${bestCombo}`;
    document.getElementById('go-kalesh').textContent = kaleshCount;
    document.getElementById('go-verdict').textContent = verdict;
    gameoverModal.classList.remove('hidden');
  }

  function update(dt) {
    gameTime += dt;
    if (memeTimer > 0) {
      memeTimer = Math.max(0, memeTimer - dt);
      if (memeTimer === 0) memeBannerEl.classList.add('hidden');
    }

    if (state !== 'playing') {
      Sound.updateEngine(0, false);
      return;
    }

    const nitroActive = player.update(dt, input, MapRef);
    player.syncMesh3D(dt, input, nitroActive);
    Sound.roadEffects(player.speed,nitroActive,input.down);
    Sound.updateEngine(Math.abs(player.speed) / player.cfg.maxSpeed, true);

    if ((nitroActive || player.flyTimer > 0) && Math.random() < 34 * dt) {
      spawnParticles(
        player.x - Math.cos(player.angle) * 18,
        player.y - Math.sin(player.angle) * 18,
        player.flyTimer > 0 ? 0xff006e : 0xff9f1c,
        1,
        110
      );
    }

    if (shakeTimer > 0) {
      shakeTimer = Math.max(0, shakeTimer - dt);
      if (shakeTimer === 0) shakeMag = 0;
    }

    if (Math.floor(gameTime * 6) !== Math.floor((gameTime - dt) * 6)) {
      updateGps();
    }

    // Active Parcel Race & Delivery Logic
    if (activeOrder) {
      if (activeOrder.timer >= 10 && activeOrder.timer-dt < 10) Sound.speakMeme(8);
      activeOrder.timer -= dt;
      if (activeOrder.timer <= 0) {
        combo = 1;
        Sound.playCrash();
        pushFeed('Order late! Customer cancelled & left 1★.');
        createOrder();
      } else if (!activeOrder.holder) {
        // Check if Player grabs unclaimed parcel
        if (Math.hypot(player.x - activeOrder.pickup.x, player.y - activeOrder.pickup.y) < 98) {
          activeOrder.holder = 'player';
          activeOrder.mode = 'dropoff';
          player.hasParcel = true;
          Sound.playPickup();
          Sound.speakMeme(3);
          showMemeBanner(`PARCEL GRABBED! RUSH TO ${activeOrder.dropoff.name.toUpperCase()}!`, 'linear-gradient(135deg, #2a9d8f, #059669)');
          addFloatingText(player.x, player.y, 'PARCEL MIL GAYA!', '#f5c518');
          updateGps();
        }
      } else if (activeOrder.holder === 'player') {
        // Player carries parcel to Drop-off
        if (Math.hypot(player.x - activeOrder.dropoff.x, player.y - activeOrder.dropoff.y) < 102) {
          const timeBonus = Math.round(activeOrder.timer * 2.5);
          const earned = Math.round((activeOrder.reward + timeBonus) * combo * player.cfg.tipMult);
          money += earned;
          deliveries++;
          combo = Math.min(5, combo + 1);
          bestCombo = Math.max(bestCombo, combo);
          player.hp = Math.min(player.maxHp, player.hp + 15);
          Sound.playCash();
          showMemeBanner(`DELIVERED! +₹${earned} UPI RECEIVED! 💸`, 'linear-gradient(135deg, #059669, #10b981)');
          addFloatingText(player.x, player.y, `+₹${earned}!`, '#5eead4');
          pushFeed(`Delivered ${activeOrder.title} to ${activeOrder.dropoff.name}! +₹${earned}`);
          createOrder();
        }
      }
    }

    // Traffic AI & Rival Parcel Racers
    for (let i = 0; i < traffic.length; i++) {
      const t = traffic[i];
      let rivalGoal = null;
      if (t.isParcelRacer && activeOrder) {
        if (!activeOrder.holder) {
          rivalGoal = activeOrder.pickup;
        } else if (activeOrder.holder === t) {
          rivalGoal = activeOrder.dropoff;
        } else if (activeOrder.holder === 'player') {
          rivalGoal = player;
        }
      }

      t.update(dt, MapRef, player, rivalGoal);
      t.syncMesh3D();

      // Check if Rival Racer grabs unclaimed parcel or finishes delivery
      if (t.isParcelRacer && activeOrder && t.stunTimer <= 0) {
        if (!activeOrder.holder && Math.hypot(t.x - activeOrder.pickup.x, t.y - activeOrder.pickup.y) < 62) {
          activeOrder.holder = t;
          activeOrder.mode = 'dropoff';
          t.hasParcel = true;
          Sound.playAlert();
          showMemeBanner(`PARCEL STOLEN BY ${t.racerName.toUpperCase()}! 😱`, 'linear-gradient(135deg, #dc2626, #f97316)');
          pushFeed(`${t.racerName} stole the parcel! Chase & hit them with a Chappal!`);
          updateGps();
        } else if (activeOrder.holder === t && Math.hypot(t.x - activeOrder.dropoff.x, t.y - activeOrder.dropoff.y) < 68) {
          combo = 1;
          Sound.playAlert();
          showMemeBanner(`${t.racerName.toUpperCase()} DELIVERED IT FIRST! 😭`, 'linear-gradient(135deg, #991b1b, #dc2626)');
          pushFeed(`${t.racerName} beat you to ${activeOrder.dropoff.name}! New order spawned.`);
          createOrder();
          continue;
        }
      }

      // Skip vehicle collision if player is flying overhead ("Udta Hi Phirun!")
      if (player.flyTimer > 0) continue;

      const d = Math.hypot(player.x - t.x, player.y - t.y);
      if (d < player.radius + t.radius && !t.stunTimer) {
        if (player.shieldTimer > 0 || nitroActive) {
          const a = Math.atan2(t.y - player.y, t.x - player.x);
          t.knockback(Math.cos(a) * 440, Math.sin(a) * 440, 1.3);
          if (t.hasParcel) stealParcelFromRival(t);
          kaleshCount++;
          triggerShake(5, 0.15);
          Sound.playCrash();
          addFloatingText(t.x, t.y, 'KESARI SMASH!', '#f5c518');
        } else if (player.invulnTimer <= 0 && player.graceTimer <= 0) {
          const dmg = t.type === 'bus' ? 22 : t.type === 'suv' ? 16 : 12;
          player.hp = Math.max(0, player.hp - dmg);
          player.invulnTimer = 1.8;
          player.speed *= -0.35;
          const a = Math.atan2(t.y - player.y, t.x - player.x);
          t.knockback(Math.cos(a) * 240, Math.sin(a) * 240, 0.8);
          combo = 1;
          kaleshCount++;
          triggerShake(8, 0.22);
          Sound.playCrash();
          Sound.speakMeme(1);
          spawnParticles(player.x, player.y, 0xe63946, 12, 180);
          addFloatingText(player.x, player.y, `-${dmg} HP!`, '#e63946');
          if (player.hp <= 0) {
            const msg = t.type === 'cow'
              ? 'Customer left 1★: "Bhaiya Pink City mein cow se takra gaye."'
              : 'Customer left 1★: "Auto wale ne kalesh kar diya!"';
            endGame('BIKE TOTALLED!', msg);
            return;
          }
        }
      }
    }

    // Flying Chappals
    for (let i = chappals.length - 1; i >= 0; i--) {
      const c = chappals[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += 18 * dt;
      c.life -= dt;
      c.mesh3d.position.set(c.x, 18 + Math.sin(c.life * 8) * 5, c.y);
      c.mesh3d.rotation.y = c.rot;
      let hit = false;
      for (const t of traffic) {
        if (Math.hypot(c.x - t.x, c.y - t.y) < t.radius + 16) {
          t.knockback(c.vx * 0.55, c.vy * 0.55, 1.6);
          if (t.hasParcel) stealParcelFromRival(t);
          kaleshCount++;
          money += 25;
          Sound.playSlapHit();
          spawnParticles(c.x, c.y, 0xf5c518, 10, 160);
          addFloatingText(t.x, t.y, 'CHAPPAL MARA BHAI! +₹25', '#f5c518');
          hit = true;
          break;
        }
      }
      if (hit || c.life <= 0) {
        world3d.removeMesh(c.mesh3d);
        chappals.splice(i, 1);
      }
    }

    // Sutli Bombs
    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];
      b.fuse -= dt;
      b.mesh3d.scale.setScalar(1 + Math.sin(b.fuse * 26) * 0.16);
      if (b.fuse <= 0) {
        Sound.playExplosion();
        triggerShake(12, 0.3);
        spawnParticles(b.x, b.y, 0xff9f1c, 20, 280);
        spawnParticles(b.x, b.y, 0xe63946, 14, 220);
        showMemeBanner('MAARO MEREKO MAARO! 🧨', 'linear-gradient(135deg, #ef4444, #f59e0b)');
        for (const t of traffic) {
          const d = Math.hypot(t.x - b.x, t.y - b.y);
          if (d < 190) {
            const a = Math.atan2(t.y - b.y, t.x - b.x);
            t.knockback(Math.cos(a) * 540, Math.sin(a) * 540, 1.9);
            if (t.hasParcel) stealParcelFromRival(t);
            kaleshCount++;
            money += 30;
          }
        }
        addFloatingText(b.x, b.y, 'SUTLI BOOM!', '#ff9f1c');
        world3d.removeMesh(b.mesh3d);
        bombs.splice(i, 1);
      }
    }

    // Road Pickups & Viral Meme Powerups
    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.bob += 4 * dt;
      p.mesh3d.children[0].position.y = 17 + Math.sin(p.bob) * 4;
      p.mesh3d.children[0].rotation.y += 2.2 * dt;
      if (Math.hypot(player.x - p.x, player.y - p.y) < player.radius + 22) {
        if (p.kind === 'chappal') {
          Sound.playPickup();
          player.chappals = Math.min(9, player.chappals + 2);
          addFloatingText(p.x, p.y, '+2 CHAPPALS 🩴', '#f5c518');
        } else if (p.kind === 'bomb') {
          Sound.playPickup();
          player.bombs = Math.min(6, player.bombs + 1);
          addFloatingText(p.x, p.y, '+1 SUTLI BOMB 🧨', '#5eead4');
        } else if (p.kind === 'chai') {
          Sound.playPickup();
          player.nitro = 100;
          addFloatingText(p.x, p.y, 'KULHAD CHAI FULL! ☕', '#f4a261');
        } else if (p.kind === 'repair') {
          Sound.playPickup();
          player.hp = Math.min(player.maxHp, player.hp + 30);
          addFloatingText(p.x, p.y, '+30 BIKE HP 🔧', '#2a9d8f');
        } else if (p.kind === 'kesari') {
          Sound.playKesari();
          player.shieldTimer = 7.5;
          showMemeBanner('BOLO ZUBAAN KESARI! 🧡', 'linear-gradient(135deg, #ea580c, #f59e0b)');
          addFloatingText(p.x, p.y, 'ZUBAAN KESARI!', '#f59e0b');
        } else {
          Sound.playUdta();
          player.flyTimer = 6.0;
          showMemeBanner('UDTA HI PHIRUN! 🎅✨', 'linear-gradient(135deg, #db2777, #9333ea)');
          addFloatingText(p.x, p.y, 'UDTA HI PHIRUN!', '#ff8fab');
        }
        const edge = MapRef.EDGES[Math.floor(Math.random() * MapRef.EDGES.length)];
        const na = MapRef.NODES[edge[0]];
        const nb = MapRef.NODES[edge[1]];
        const t = 0.2 + Math.random() * 0.6;
        p.x = na.x + (nb.x - na.x) * t;
        p.y = na.y + (nb.y - na.y) * t;
        p.mesh3d.position.set(p.x, 0, p.y);
      }
    }

    // Particles, Horn Rings & Floating Popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.zHeight = Math.max(2, pt.zHeight + pt.vz * dt);
      pt.vz -= 240 * dt;
      pt.life -= dt;
      pt.mesh3d.position.set(pt.x, pt.zHeight, pt.y);
      pt.mesh3d.scale.setScalar(Math.max(0.1, pt.life / pt.maxLife));
      if (pt.life <= 0) {
        world3d.removeMesh(pt.mesh3d);
        particles.splice(i, 1);
      }
    }

    for (let i = hornRings.length - 1; i >= 0; i--) {
      const hr = hornRings[i];
      hr.r += 420 * dt;
      hr.life -= dt;
      hr.mesh3d.scale.setScalar(hr.r / 18);
      hr.mesh3d.material.opacity = Math.max(0, hr.life * 2);
      if (hr.life <= 0) {
        world3d.removeMesh(hr.mesh3d);
        hornRings.splice(i, 1);
      }
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.height += 34 * dt;
      ft.life -= dt;
      if (ft.life <= 0) {
        if (ft.el && ft.el.parentNode) ft.el.remove();
        floatingTexts.splice(i, 1);
        continue;
      }
      projVec.set(ft.x, ft.height, ft.y).project(world3d.camera);
      if (projVec.z < 1) {
        const rawX = (projVec.x * 0.5 + 0.5) * window.innerWidth;
        const rawY = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
        const sx = Math.max(115, Math.min(window.innerWidth - 115, rawX));
        const sy = Math.max(70, Math.min(window.innerHeight - 90, rawY));
        ft.el.style.display = 'block';
        ft.el.style.left = `${sx}px`;
        ft.el.style.top = `${sy}px`;
        ft.el.style.opacity = String(Math.min(1, ft.life * 1.4));
      } else {
        ft.el.style.display = 'none';
      }
    }


  }

  function updateHud() {
    const nearId = MapRef.nearestNode(player.x, player.y);
    els.zone.textContent = MapRef.NODES[nearId]?.name || 'Jaipur';
    els.money.textContent = `₹${money}`;
    els.deliveries.textContent = deliveries;
    els.combo.textContent = `x${combo}`;

    const kmh = Math.round(Math.abs(player.speed) * 0.24);
    els.speed.textContent = `${kmh} KM/H`;

    const hpPct = Math.round((player.hp / player.maxHp) * 100);
    els.hpText.textContent = `${hpPct}%`;
    els.hpBar.style.width = `${hpPct}%`;

    const nPct = Math.round(player.nitro);
    els.nitroText.textContent = `${nPct}%`;
    els.nitroBar.style.width = `${nPct}%`;

    els.countChappal.textContent = player.chappals;
    els.countBomb.textContent = player.bombs;
    els.cdHorn.textContent = player.hornCd > 0 ? `${player.hornCd.toFixed(1)}s` : 'READY';
    els.cdNitro.textContent = player.nitro > 15 ? 'READY' : 'LOW';

    if (activeOrder) {
      const target = getActiveTarget();
      if (!activeOrder.holder) {
        els.orderPill.textContent = 'RACE TO PARCEL';
        els.orderPill.classList.remove('dropoff');
        els.orderHolder.textContent = 'UNCLAIMED';
        els.orderHolder.className = 'order-holder';
      } else if (activeOrder.holder === 'player') {
        els.orderPill.textContent = 'DELIVER NOW';
        els.orderPill.classList.add('dropoff');
        els.orderHolder.textContent = 'YOU 🛵';
        els.orderHolder.className = 'order-holder yours';
      } else {
        els.orderPill.textContent = 'STOP RIVAL!';
        els.orderPill.classList.remove('dropoff');
        els.orderHolder.textContent = `${activeOrder.holder.racerName} 😈`;
        els.orderHolder.className = 'order-holder stolen';
      }

      els.orderTimer.textContent = `${Math.ceil(activeOrder.timer)}s`;
      els.orderTimer.classList.toggle('urgent', activeOrder.timer < 12);
      els.orderTitle.textContent = activeOrder.title;
      els.orderFrom.textContent = activeOrder.pickup.name;
      els.orderTo.textContent = activeOrder.dropoff.name;
      els.orderReward.textContent = `Est. ₹${activeOrder.reward} (x${combo})`;
      const distM = target ? Math.round(Math.hypot(player.x - target.x, player.y - target.y) / 2.21) : 0;
      els.orderDist.textContent = `${distM}m`;
    }
  }

  function renderMinimap(target) {
    const c=miniCtx, size=miniCanvas.width, r=size/2;
    c.fillStyle='#211d28';
    c.fillRect(0,0,size,size);
    c.save();
    c.translate(r,r);
    c.rotate(-player.angle-Math.PI/2);
    c.scale(.165,.165);
    c.translate(-player.x,-player.y);
    c.lineCap=c.lineJoin='round';
    function path(points,width,color){
      c.strokeStyle=color;c.lineWidth=width;c.beginPath();
      for(const p of points)c.lineTo(p.x,p.y);
      c.stroke();
    }
    for(const [a,b,,,pink] of MapRef.EDGES)path([MapRef.NODES[a],MapRef.NODES[b]],43,pink?'#895042':'#625c60');
    const color=target.mode==='pickup'?'#ffd129':'#48e9aa';
    path([player,...gpsPath,target],15,color);
    for(const t of traffic){
      if(Math.abs(t.x-player.x)>800||Math.abs(t.y-player.y)>800)continue;
      c.fillStyle=t.hasParcel?'#ff354b':t.isParcelRacer?'#ba92ff':'#d4aa87';
      c.beginPath();c.arc(t.x,t.y,t.isParcelRacer?24:10,0,Math.PI*2);c.fill();
    }
    const k=Math.min(1,555/Math.max(1,Math.hypot(target.x-player.x,target.y-player.y)));
    c.fillStyle=color;c.beginPath();
    c.arc(player.x+(target.x-player.x)*k,player.y+(target.y-player.y)*k,38,0,Math.PI*2);c.fill();
    c.restore();
    c.fillStyle='white';c.strokeStyle='#211d28';c.lineWidth=2;
    c.beginPath();c.moveTo(r,r-13);c.lineTo(r+10,r+9);c.lineTo(r,r+5);c.lineTo(r-10,r+9);c.closePath();c.stroke();c.fill();
  }

  function renderFullMap() {
    const w = fullMapCanvas.width;
    const h = fullMapCanvas.height;
    fullMapCtx.fillStyle = '#181412';
    fullMapCtx.fillRect(0, 0, w, h);

    const scale = Math.min(w / MapRef.WORLD_WIDTH, h / MapRef.WORLD_HEIGHT) * 0.94;
    const offX = (w - MapRef.WORLD_WIDTH * scale) / 2;
    const offY = (h - MapRef.WORLD_HEIGHT * scale) / 2;

    fullMapCtx.save();
    fullMapCtx.translate(offX, offY);
    fullMapCtx.scale(scale, scale);

    // Man Sagar Lake & Central Park & Jawahar Circle
    fullMapCtx.fillStyle = '#1b6588';
    fullMapCtx.beginPath();
    fullMapCtx.ellipse(MapRef.LAKE_CENTER.x, MapRef.LAKE_CENTER.y, 340, 240, 0.12, 0, Math.PI * 2);
    fullMapCtx.fill();

    fullMapCtx.fillStyle = 'rgba(59, 140, 82, 0.35)';
    fullMapCtx.beginPath();
    fullMapCtx.arc(MapRef.CENTRAL_PARK.x, MapRef.CENTRAL_PARK.y, 240, 0, Math.PI * 2);
    fullMapCtx.fill();

    fullMapCtx.beginPath();
    fullMapCtx.arc(MapRef.JAWAHAR_CIRCLE.x, MapRef.JAWAHAR_CIRCLE.y, 230, 0, Math.PI * 2);
    fullMapCtx.fill();

    // Walled Pink City Highlight
    fullMapCtx.fillStyle = 'rgba(217, 107, 82, 0.18)';
    fullMapCtx.fillRect(16210,16256,8580,5166);

    // Roads
    for (const [a, b, , rw, isPink] of MapRef.EDGES) {
      const na = MapRef.NODES[a];
      const nb = MapRef.NODES[b];
      fullMapCtx.strokeStyle = isPink ? '#d96b52' : '#7a726a';
      fullMapCtx.lineWidth = rw * 2.2;
      fullMapCtx.lineCap = 'round';
      fullMapCtx.beginPath();
      fullMapCtx.moveTo(na.x, na.y);
      fullMapCtx.lineTo(nb.x, nb.y);
      fullMapCtx.stroke();
    }

    fullMapCtx.strokeStyle='#ffcd25';
    fullMapCtx.lineWidth=130;
    fullMapCtx.beginPath();
    for(const p of [player,...gpsPath])fullMapCtx.lineTo(p.x,p.y);
    fullMapCtx.stroke();
    // Park & Lake Labels
    fullMapCtx.font = '700 570px Outfit, sans-serif';
    fullMapCtx.textAlign = 'center';
    fullMapCtx.fillStyle = '#74c69d';
    fullMapCtx.fillText('Central Park', MapRef.CENTRAL_PARK.x, MapRef.CENTRAL_PARK.y + 20);
    fullMapCtx.fillStyle = '#90e0ef';
    fullMapCtx.fillText('Man Sagar Lake', MapRef.LAKE_CENTER.x + 220, MapRef.LAKE_CENTER.y + 270);

    // Landmarks (with custom non-overlapping label positions for dense Pink City & MI Rd)
    const mapOffsets = {
      lm_amer: [210, -35],
      lm_jaigarh: [-220, -35],
      lm_jalmahal: [0, -90],
      lm_nahargarh: [0, -95],
      lm_citypalace: [-60, -110],
      lm_hawamahal: [260, -105],
      lm_isarlat: [-60, 150],
      lm_chotichaupar: [-230, -80],
      lm_badichaupar: [290, 20],
      lm_johari: [280, 115],
      lm_rawat: [0, -95],
      lm_station: [-180, 130],
      lm_rajmandir: [-240, 20],
      lm_lassiwala: [190, -85],
      lm_alberthall: [220, 45],
      lm_statue: [-250, -30],
      lm_rambagh: [-220, 20],
      lm_rajapark: [200, 0],
      lm_birla: [220, 15],
      lm_vaishali: [0, -95],
      lm_jkk: [240, 20],
      lm_mansarovar: [0, -95],
      lm_wtp: [240, 20],
      lm_patrika: [230, 30],
      lm_airport: [0, -95]
    };
    const shortNames = {
      'City Palace & Jantar Mantar': 'City Palace',
      'Rawat Mishtan (Sindhi Camp)': 'Rawat Mishtan',
      'Vaishali Nagar (Amrapali)': 'Vaishali Nagar',
      'Raja Park Food Street': 'Raja Park',
      'WTP & Gaurav Tower': 'WTP / GT',
      'LMB (Johari Bazaar)': 'LMB Johari',
      'Lassiwala (MI Road)': 'Lassiwala',
      'Raj Mandir Cinema': 'Raj Mandir',
      'Albert Hall Museum': 'Albert Hall',
      'Sargasuli (Isar Lat)': 'Isar Lat'
    };

    fullMapCtx.font = '700 660px Outfit, sans-serif';
    for (const lm of MapRef.LANDMARKS) {
      fullMapCtx.fillStyle = '#ef8368';
      fullMapCtx.beginPath();
      fullMapCtx.arc(lm.x, lm.y, 172, 0, Math.PI * 2);
      fullMapCtx.fill();
      if (['lm_johari','lm_isarlat','lm_badichaupar','lm_lassiwala','lm_rawat','lm_citypalace'].includes(lm.id)) continue;
      const [ox, oy] = mapOffsets[lm.id] || [0, -78];
      const label = shortNames[lm.name] || lm.name;
      fullMapCtx.fillStyle = '#f6e3c5';
      fullMapCtx.fillText(label, lm.x + ox*8, lm.y + oy*8);
    }

    if (activeOrder) {
      fullMapCtx.fillStyle = '#f4a261';
      fullMapCtx.beginPath();
      fullMapCtx.arc(activeOrder.pickup.x, activeOrder.pickup.y, 382, 0, Math.PI * 2);
      fullMapCtx.fill();

      fullMapCtx.fillStyle = '#2a9d8f';
      fullMapCtx.beginPath();
      fullMapCtx.arc(activeOrder.dropoff.x, activeOrder.dropoff.y, 382, 0, Math.PI * 2);
      fullMapCtx.fill();
    }

    if (player) {
      fullMapCtx.fillStyle = '#f5c518';
      fullMapCtx.beginPath();
      fullMapCtx.arc(player.x, player.y, 325, 0, Math.PI * 2);
      fullMapCtx.fill();
    }

    fullMapCtx.restore();
  }

  function loop(now) {
    const dt = Math.max(0,Math.min((now - lastFrame) / 1000, 0.1));
    lastFrame = now;
    if (state === 'playing') {
      const steps = Math.ceil(dt * 90) || 1;
      for(let i=0;i<steps;i++) update(dt/steps);
      world3d.updateAndRender(dt, gameTime, player, shakeMag, shakeTimer);
    } else if (Sound.active) Sound.updateEngine(0,false);
    if (state === 'playing') {
      updateHud();
      renderMinimap(getActiveTarget());
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Keyboard Listeners
  window.addEventListener('keydown', (e) => {
    if (state === 'menu') {
      if (!guide.open && !e.repeat) {
        if (e.key === 'ArrowLeft') cycle(-1);
        if (e.key === 'ArrowRight') cycle(1);
        if (e.key === 'Enter' && e.target === document.body) startGame();
      }
      return;
    }
    const k = e.key.toLowerCase();
    if (state !== "playing") return;
    if (k === 'w' || e.key === 'ArrowUp') input.up = true;
    if (k === 's' || e.key === 'ArrowDown') input.down = true;
    if (k === 'a' || e.key === 'ArrowLeft') input.left = true;
    if (k === 'd' || e.key === 'ArrowRight') input.right = true;
    if (e.key === 'Shift') input.nitro = true;

    if (e.repeat) return;
    if (k === 'e') throwChappal();
    if (k === 'q') dropSutliBomb();
    if (k === 'h' || e.code === 'Space') {
      if (state === 'playing') e.preventDefault();
      honkHorn();
    }
  });

  let lastToggleAt = 0;
  window.addEventListener('keyup', (e) => {
    if (state === 'menu') return;
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') input.up = false;
    if (k === 's' || e.key === 'ArrowDown') input.down = false;
    if (k === 'a' || e.key === 'ArrowLeft') input.left = false;
    if (k === 'd' || e.key === 'ArrowRight') input.right = false;
    if (e.key === 'Shift') input.nitro = false;

    const now = performance.now();
    if (now - lastToggleAt < 100) return;
    if (k === 'c' && state === 'playing') {
      lastToggleAt = now;
      const m = world3d.toggleCameraMode();
      pushFeed(`Camera: ${m === 'chase' ? '3D Chase View' : '3D Aerial View'}`);
    } else if (k === 'm') {
      lastToggleAt = now;
      toggleFullMap();
    } else if (k === 'p' || e.key === 'Escape') {
      lastToggleAt = now;
      togglePause();
    }
  });

  canvas.addEventListener('mousedown', (e) => {
    if (state !== 'playing' || touchActive) return;
    if (e.button === 0) throwChappal();
    if (e.button === 2) dropSutliBomb();
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  function toggleFullMap() {
    if (state === 'playing') {
      for (const key in input) input[key]=false;
      state = 'fullmap';
      renderFullMap();
      fullmapModal.classList.remove('hidden');
    } else if (state === 'fullmap') {
      state = 'playing';
      fullmapModal.classList.add('hidden');
    }
  }

  function togglePause() {
    if (state === 'playing') {
      for (const key in input) input[key]=false;
      state = 'paused';
      pauseModal.classList.remove('hidden');
    } else if (state === 'paused') {
      state = 'playing';
      pauseModal.classList.add('hidden');
    }
  }

  // UI Button Bindings
  document.getElementById('btn-start-game').addEventListener('click', (e) => { e.currentTarget.blur(); startGame(); });
  document.getElementById('btn-play-again').addEventListener('click', (e) => { e.currentTarget.blur(); startGame(); });
  document.getElementById('btn-restart-pause').addEventListener('click', (e) => { e.currentTarget.blur(); startGame(); });
  document.getElementById('btn-resume').addEventListener('click', (e) => { e.currentTarget.blur(); togglePause(); });
  document.getElementById('btn-pause').addEventListener('click', (e) => { e.currentTarget.blur(); togglePause(); });
  document.getElementById('btn-fullmap').addEventListener('click', (e) => { e.currentTarget.blur(); toggleFullMap(); });
  document.getElementById('minimap-wrapper').addEventListener('click', toggleFullMap);
  document.getElementById('btn-close-fullmap').addEventListener('click', (e) => { e.currentTarget.blur(); toggleFullMap(); });

  document.getElementById('btn-cam-mode').addEventListener('click', (e) => {
    e.currentTarget.blur();
    const m = world3d.toggleCameraMode();
    pushFeed(`Camera: ${m === 'chase' ? '3D Chase View' : '3D Aerial View'}`);
  });

  document.getElementById('btn-toggle-touch').addEventListener('click', (e) => {
    e.currentTarget.blur();
    controlMode = touchActive ? 'desktop' : 'touch';
    document.querySelectorAll('.mode-pill').forEach((p) => {
      p.classList.toggle('selected', p.dataset.mode === controlMode);
    });
    applyControlMode();
  });

  document.getElementById('btn-change-rider').addEventListener('click', () => {
    gameoverModal.classList.add('hidden');
    hud.classList.add('hidden');
    startScreen.classList.remove('hidden');
    state = 'menu';
  });

  document.getElementById('btn-mute').addEventListener('click', (e) => {
    e.currentTarget.blur();
    Sound.setMuted(!Sound.muted);
    document.getElementById('menu-audio').classList.toggle('off', Sound.muted);
    e.currentTarget.textContent = Sound.muted ? '🔇' : '🔊';
  });

  document.getElementById('slot-chappal').addEventListener('click', throwChappal);
  document.getElementById('slot-bomb').addEventListener('click', dropSutliBomb);
  document.getElementById('slot-horn').addEventListener('click', honkHorn);

  const bindTouch = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    const activePointers = new Set();
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      activePointers.add(e.pointerId);
      input[key] = true;
    });
    const release = (e) => {
      e.preventDefault();
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) input[key] = false;
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('pointerleave', release);
  };
  bindTouch('slot-nitro', 'nitro');
  bindTouch('touch-left', 'left');
  bindTouch('touch-right', 'right');
  bindTouch('touch-gas', 'up');
  bindTouch('touch-brake', 'down');
  bindTouch('touch-nitro', 'nitro');
})();
