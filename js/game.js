// Main 3D Game Loop, Order Dispatch, Weapons, Minimap & UI Controller
(function () {
  const MapRef = window.JaipurMap;
  const Sound = window.SoundEngine;
  const World3D = window.World3D;
  const { Player, TrafficUnit } = window.GameEntities;

  const canvas = document.getElementById('game-canvas');
  const world3d = new World3D(canvas, MapRef);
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

  // Create floating 3D-projected popup layer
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
    orderPill: document.getElementById('order-status-pill'),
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

  // Resize WebGL viewport cleanly
  window.addEventListener('resize', () => {
    world3d.resize();
  });

  // Automatic Device Detection (Phone / Tablet / Desktop) + Manual Override
  const touchControlsEl = document.getElementById('touch-controls');
  const detectedLabelEl = document.getElementById('device-detected-label');
  const controlsStripEl = document.getElementById('controls-strip');
  let controlMode = 'auto'; // 'auto' | 'desktop' | 'touch'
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
    const labelMap = {
      desktop: 'Detected: Desktop (Keyboard + Mouse)',
      tablet: 'Detected: Tablet (Touch Controls)',
      phone: 'Detected: Mobile Phone (Touch Controls)'
    };
    if (detectedLabelEl) {
      detectedLabelEl.textContent = labelMap[detected];
    }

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

  // Rider selection
  document.querySelectorAll('.rider-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.rider-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedRider = card.dataset.rider;
    });
  });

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
    floatingTexts.push({ x, y, height: 34, life: 1.15, maxLife: 1.15, el });
  }

  function triggerShake(mag, dur) {
    shakeMag = Math.max(shakeMag, mag);
    shakeTimer = Math.max(shakeTimer, dur);
  }

  function clearDynamic3D() {
    if (player && player.mesh3d) {
      world3d.removeMesh(player.mesh3d.root);
    }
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

  function createOrder() {
    const itemObj = MapRef.ORDER_ITEMS[Math.floor(Math.random() * MapRef.ORDER_ITEMS.length)];
    const pickupLm = MapRef.LANDMARKS.find((l) => l.id === itemObj.fromId) || MapRef.LANDMARKS[0];
    let dropLm = pickupLm;
    while (dropLm.id === pickupLm.id) {
      dropLm = MapRef.LANDMARKS[Math.floor(Math.random() * MapRef.LANDMARKS.length)];
    }

    const dist = Math.hypot(pickupLm.x - dropLm.x, pickupLm.y - dropLm.y);
    const baseReward = Math.round(90 + dist * 0.055);
    const timeLimit = Math.round(32 + dist * 0.022);

    activeOrder = {
      title: itemObj.item,
      pickup: pickupLm,
      dropoff: dropLm,
      mode: 'pickup', // 'pickup' -> 'dropoff'
      timer: timeLimit,
      maxTime: timeLimit,
      reward: baseReward
    };
    updateGps();
  }

  function updateGps() {
    if (!activeOrder || !player) return;
    const target = activeOrder.mode === 'pickup' ? activeOrder.pickup : activeOrder.dropoff;
    gpsPath = MapRef.findRoadPath(player.x, player.y, target.x, target.y);
    world3d.updateGpsPath(gpsPath, { x: target.x, y: target.y, mode: activeOrder.mode });
  }

  function spawnTraffic(count) {
    traffic = [];
    const types = ['auto', 'auto', 'auto', 'suv', 'rival', 'rival', 'bus', 'cow', 'cow'];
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
    const kinds = ['chappal', 'bomb', 'chai', 'repair', 'kesari'];
    for (let i = 0; i < count; i++) {
      const edge = MapRef.EDGES[Math.floor(Math.random() * MapRef.EDGES.length)];
      const na = MapRef.NODES[edge[0]];
      const nb = MapRef.NODES[edge[1]];
      const t = 0.2 + Math.random() * 0.6;
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const mesh3d = world3d.createPickupMesh(kind);
      const px = na.x + (nb.x - na.x) * t;
      const py = na.y + (nb.y - na.y) * t;
      mesh3d.position.set(px, 0, py);
      pickups.push({ x: px, y: py, kind, bob: Math.random() * Math.PI * 2, mesh3d });
    }
  }

  function startGame() {
    Sound.init();
    clearDynamic3D();

    const startNode = MapRef.NODES.badiChaupar;
    player = new Player(selectedRider, startNode.x + 22, startNode.y - 54);
    player.graceTimer = 2.5;
    player.mesh3d = world3d.createPlayerMesh(player.cfg);
    player.syncMesh3D(0, input, false);

    // Snap chase camera cleanly behind player at Badi Chaupar
    world3d.camPos.set(player.x - Math.cos(player.angle) * 148, 76, player.y - Math.sin(player.angle) * 148);
    world3d.camLook.set(player.x + Math.cos(player.angle) * 72, 18, player.y + Math.sin(player.angle) * 72);

    money = 0;
    deliveries = 0;
    combo = 1;
    bestCombo = 1;
    kaleshCount = 0;
    chappals = [];
    bombs = [];
    particles = [];
    floatingTexts = [];
    hornRings = [];

    spawnTraffic(58);
    spawnRoadPickups(24);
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
    pushFeed('3D Shift started at Badi Chaupar! Ride safe (or not).');
  }

  // Actions: Chappal, Sutli Bomb, Horn
  function throwChappal() {
    if (state !== 'playing' || !player || player.chappals <= 0) return;
    player.chappals--;
    Sound.playChappal();

    let bestAngle = player.angle;
    let bestD = 380;
    for (const t of traffic) {
      const d = Math.hypot(t.x - player.x, t.y - player.y);
      if (d < bestD && t.stunTimer <= 0) {
        bestD = d;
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
      vx: Math.cos(bestAngle) * 680,
      vy: Math.sin(bestAngle) * 680,
      rot: 0,
      life: 1.4,
      mesh3d
    });
  }

  function dropSutliBomb() {
    if (state !== 'playing' || !player || player.bombs <= 0) return;
    player.bombs--;
    const bx = player.x - Math.cos(player.angle) * 14;
    const by = player.y - Math.sin(player.angle) * 14;
    const mesh3d = world3d.createBombMesh();
    mesh3d.position.set(bx, 0, by);
    bombs.push({ x: bx, y: by, fuse: 0.95, mesh3d });
    addFloatingText(player.x, player.y, 'SUTLI LIT!', '#5eead4');
  }

  function honkHorn() {
    if (state !== 'playing' || !player || player.hornCd > 0) return;
    player.hornCd = 2.2 * player.cfg.cooldownMult;
    Sound.playHorn();
    const mesh3d = world3d.createHornRingMesh();
    mesh3d.position.set(player.x, 2.5, player.y);
    hornRings.push({ x: player.x, y: player.y, r: 20, maxR: 220, life: 0.45, mesh3d });

    for (const t of traffic) {
      const d = Math.hypot(t.x - player.x, t.y - player.y);
      if (d < 220) {
        const a = Math.atan2(t.y - player.y, t.x - player.x);
        const force = t.type === 'cow' ? 320 : 210;
        t.knockback(Math.cos(a) * force, Math.sin(a) * force, 0.7);
        if (t.type === 'cow') {
          addFloatingText(t.x, t.y, 'MOO!', '#ffffff');
        }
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
    if (state !== 'playing') {
      Sound.updateEngine(0, false);
      return;
    }

    const nitroActive = player.update(dt, input, MapRef.BUILDINGS, MapRef.WORLD_WIDTH, MapRef.WORLD_HEIGHT, MapRef.LANDMARKS);
    player.syncMesh3D(dt, input, nitroActive);
    Sound.updateEngine(Math.abs(player.speed) / player.cfg.maxSpeed, true);

    if (nitroActive && Math.random() < 0.7) {
      spawnParticles(
        player.x - Math.cos(player.angle) * 18,
        player.y - Math.sin(player.angle) * 18,
        0xff9f1c,
        1,
        110
      );
    }

    if (shakeTimer > 0) {
      shakeTimer = Math.max(0, shakeTimer - dt);
      if (shakeTimer === 0) shakeMag = 0;
    }

    // Periodic GPS refresh
    if (Math.floor(gameTime * 2) !== Math.floor((gameTime - dt) * 2)) {
      updateGps();
    }

    // Order Timer & Delivery Check
    if (activeOrder) {
      activeOrder.timer -= dt;
      if (activeOrder.timer <= 0) {
        combo = 1;
        Sound.playCrash();
        pushFeed('Order late! Customer cancelled & left 1★.');
        createOrder();
      } else {
        const target = activeOrder.mode === 'pickup' ? activeOrder.pickup : activeOrder.dropoff;
        const dist = Math.hypot(player.x - target.x, player.y - target.y);
        if (dist < 96) {
          if (activeOrder.mode === 'pickup') {
            activeOrder.mode = 'dropoff';
            Sound.playPickup();
            pushFeed(`Picked up ${activeOrder.title}! Rush to ${activeOrder.dropoff.name}!`);
            addFloatingText(player.x, player.y, 'PARCEL PICKED UP!', '#f4a261');
            updateGps();
          } else {
            const timeBonus = Math.round(activeOrder.timer * 2.5);
            const earned = Math.round((activeOrder.reward + timeBonus) * combo * player.cfg.tipMult);
            money += earned;
            deliveries++;
            combo = Math.min(5, combo + 1);
            bestCombo = Math.max(bestCombo, combo);
            player.hp = Math.min(player.maxHp, player.hp + 12);
            Sound.playCash();
            addFloatingText(player.x, player.y, `+₹${earned}!`, '#5eead4');
            pushFeed(`Delivered to ${activeOrder.dropoff.name}! Earned ₹${earned} (x${combo - 1 || 1})`);
            createOrder();
          }
        }
      }
    }

    // Traffic AI & Collisions
    for (let i = 0; i < traffic.length; i++) {
      const t = traffic[i];
      t.update(dt, MapRef, player);
      t.syncMesh3D();
      const d = Math.hypot(player.x - t.x, player.y - t.y);
      if (d < player.radius + t.radius) {
        if (player.shieldTimer > 0 || nitroActive) {
          const a = Math.atan2(t.y - player.y, t.x - player.x);
          t.knockback(Math.cos(a) * 420, Math.sin(a) * 420, 1.2);
          kaleshCount++;
          triggerShake(5, 0.15);
          Sound.playCrash();
          addFloatingText(t.x, t.y, 'SMASH!', '#f5c518');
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
        if (Math.hypot(c.x - t.x, c.y - t.y) < t.radius + 14) {
          t.knockback(c.vx * 0.55, c.vy * 0.55, 1.5);
          kaleshCount++;
          money += 25;
          Sound.playCrash();
          spawnParticles(c.x, c.y, 0xf5c518, 10, 160);
          addFloatingText(t.x, t.y, 'CHAPPAL HIT! +₹25', '#f5c518');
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
        for (const t of traffic) {
          const d = Math.hypot(t.x - b.x, t.y - b.y);
          if (d < 175) {
            const a = Math.atan2(t.y - b.y, t.x - b.x);
            t.knockback(Math.cos(a) * 520, Math.sin(a) * 520, 1.8);
            kaleshCount++;
            money += 30;
          }
        }
        addFloatingText(b.x, b.y, 'SUTLI BOOM!', '#ff9f1c');
        world3d.removeMesh(b.mesh3d);
        bombs.splice(i, 1);
      }
    }

    // Road Pickups
    for (let i = pickups.length - 1; i >= 0; i--) {
      const p = pickups[i];
      p.bob += 4 * dt;
      p.mesh3d.children[0].position.y = 16 + Math.sin(p.bob) * 4;
      p.mesh3d.children[0].rotation.y += 2.2 * dt;
      if (Math.hypot(player.x - p.x, player.y - p.y) < player.radius + 20) {
        Sound.playPickup();
        if (p.kind === 'chappal') {
          player.chappals = Math.min(9, player.chappals + 2);
          addFloatingText(p.x, p.y, '+2 CHAPPALS', '#f5c518');
        } else if (p.kind === 'bomb') {
          player.bombs = Math.min(6, player.bombs + 1);
          addFloatingText(p.x, p.y, '+1 SUTLI BOMB', '#5eead4');
        } else if (p.kind === 'chai') {
          player.nitro = 100;
          addFloatingText(p.x, p.y, 'KULHAD CHAI FULL!', '#f4a261');
        } else if (p.kind === 'repair') {
          player.hp = Math.min(player.maxHp, player.hp + 30);
          addFloatingText(p.x, p.y, '+30 BIKE HP', '#2a9d8f');
        } else {
          player.shieldTimer = 7;
          addFloatingText(p.x, p.y, 'KESARI SHIELD!', '#f5c518');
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

    // 3D Particles, Horn Rings & Projected Floating Text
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
        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
        ft.el.style.display = 'block';
        ft.el.style.left = `${sx}px`;
        ft.el.style.top = `${sy}px`;
        ft.el.style.opacity = String(Math.min(1, ft.life * 1.4));
      } else {
        ft.el.style.display = 'none';
      }
    }

    updateHud();
  }

  function updateHud() {
    const nearId = MapRef.nearestNode(player.x, player.y);
    els.zone.textContent = MapRef.NODES[nearId]?.name || 'Jaipur';
    els.money.textContent = `₹${money}`;
    els.deliveries.textContent = deliveries;
    els.combo.textContent = `x${combo}`;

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
      const target = activeOrder.mode === 'pickup' ? activeOrder.pickup : activeOrder.dropoff;
      els.orderPill.textContent = activeOrder.mode === 'pickup' ? 'PICKUP' : 'DROP-OFF';
      els.orderPill.classList.toggle('dropoff', activeOrder.mode === 'dropoff');
      els.orderTimer.textContent = `${Math.ceil(activeOrder.timer)}s`;
      els.orderTimer.classList.toggle('urgent', activeOrder.timer < 12);
      els.orderTitle.textContent = activeOrder.title;
      els.orderFrom.textContent = activeOrder.pickup.name;
      els.orderTo.textContent = activeOrder.dropoff.name;
      els.orderReward.textContent = `Est. ₹${activeOrder.reward} (x${combo})`;
      const distM = Math.round(Math.hypot(player.x - target.x, player.y - target.y) * 0.6);
      els.orderDist.textContent = `${distM}m`;
    }
  }

  function renderMinimap(activeTarget) {
    const mw = miniCanvas.width;
    const mh = miniCanvas.height;
    miniCtx.fillStyle = '#191412';
    miniCtx.fillRect(0, 0, mw, mh);

    const sx = mw / MapRef.WORLD_WIDTH;
    const sy = mh / MapRef.WORLD_HEIGHT;

    miniCtx.strokeStyle = 'rgba(246, 227, 197, 0.25)';
    miniCtx.lineWidth = 2;
    for (const [a, b] of MapRef.EDGES) {
      const na = MapRef.NODES[a];
      const nb = MapRef.NODES[b];
      miniCtx.beginPath();
      miniCtx.moveTo(na.x * sx, na.y * sy);
      miniCtx.lineTo(nb.x * sx, nb.y * sy);
      miniCtx.stroke();
    }

    if (activeTarget) {
      miniCtx.fillStyle = activeTarget.mode === 'pickup' ? '#f4a261' : '#2a9d8f';
      miniCtx.beginPath();
      miniCtx.arc(activeTarget.x * sx, activeTarget.y * sy, 5, 0, Math.PI * 2);
      miniCtx.fill();
    }

    if (player) {
      miniCtx.fillStyle = '#f5c518';
      miniCtx.beginPath();
      miniCtx.arc(player.x * sx, player.y * sy, 4.5, 0, Math.PI * 2);
      miniCtx.fill();
    }
  }

  function renderFullMap() {
    const w = fullMapCanvas.width;
    const h = fullMapCanvas.height;
    fullMapCtx.fillStyle = '#1b1715';
    fullMapCtx.fillRect(0, 0, w, h);

    const scale = Math.min(w / MapRef.WORLD_WIDTH, h / MapRef.WORLD_HEIGHT) * 0.94;
    const offX = (w - MapRef.WORLD_WIDTH * scale) / 2;
    const offY = (h - MapRef.WORLD_HEIGHT * scale) / 2;

    fullMapCtx.save();
    fullMapCtx.translate(offX, offY);
    fullMapCtx.scale(scale, scale);

    fullMapCtx.fillStyle = '#1b4965';
    fullMapCtx.beginPath();
    fullMapCtx.ellipse(3650, 780, 320, 220, 0.12, 0, Math.PI * 2);
    fullMapCtx.fill();

    fullMapCtx.fillStyle = 'rgba(217, 107, 82, 0.14)';
    fullMapCtx.fillRect(1420, 1250, 1800, 1040);

    for (const [a, b, , rw, isPink] of MapRef.EDGES) {
      const na = MapRef.NODES[a];
      const nb = MapRef.NODES[b];
      fullMapCtx.strokeStyle = isPink ? '#d96b52' : '#786f67';
      fullMapCtx.lineWidth = rw * 0.45;
      fullMapCtx.lineCap = 'round';
      fullMapCtx.beginPath();
      fullMapCtx.moveTo(na.x, na.y);
      fullMapCtx.lineTo(nb.x, nb.y);
      fullMapCtx.stroke();
    }

    fullMapCtx.font = '700 82px Outfit, sans-serif';
    fullMapCtx.textAlign = 'center';
    for (const lm of MapRef.LANDMARKS) {
      fullMapCtx.fillStyle = '#ef8368';
      fullMapCtx.beginPath();
      fullMapCtx.arc(lm.x, lm.y, 44, 0, Math.PI * 2);
      fullMapCtx.fill();
      fullMapCtx.fillStyle = '#f6e3c5';
      fullMapCtx.fillText(lm.name, lm.x, lm.y - 68);
    }

    if (activeOrder) {
      fullMapCtx.fillStyle = '#f4a261';
      fullMapCtx.beginPath();
      fullMapCtx.arc(activeOrder.pickup.x, activeOrder.pickup.y, 68, 0, Math.PI * 2);
      fullMapCtx.fill();

      fullMapCtx.fillStyle = '#2a9d8f';
      fullMapCtx.beginPath();
      fullMapCtx.arc(activeOrder.dropoff.x, activeOrder.dropoff.y, 68, 0, Math.PI * 2);
      fullMapCtx.fill();
    }

    if (player) {
      fullMapCtx.fillStyle = '#f5c518';
      fullMapCtx.beginPath();
      fullMapCtx.arc(player.x, player.y, 76, 0, Math.PI * 2);
      fullMapCtx.fill();
    }

    fullMapCtx.restore();
  }

  function loop(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    update(dt);
    world3d.updateAndRender(dt, gameTime, player, shakeMag, shakeTimer);
    if (state === 'playing' && activeOrder) {
      renderMinimap({
        x: activeOrder.mode === 'pickup' ? activeOrder.pickup.x : activeOrder.dropoff.x,
        y: activeOrder.mode === 'pickup' ? activeOrder.pickup.y : activeOrder.dropoff.y,
        mode: activeOrder.mode
      });
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Keyboard Listeners
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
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
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') input.up = false;
    if (k === 's' || e.key === 'ArrowDown') input.down = false;
    if (k === 'a' || e.key === 'ArrowLeft') input.left = false;
    if (k === 'd' || e.key === 'ArrowRight') input.right = false;
    if (e.key === 'Shift') input.nitro = false;

    const now = performance.now();
    if (now - lastToggleAt < 350) return;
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
      state = 'paused';
      pauseModal.classList.remove('hidden');
    } else if (state === 'paused') {
      state = 'playing';
      pauseModal.classList.add('hidden');
    }
  }

  // UI Button Bindings
  document.getElementById('btn-start-game').addEventListener('click', startGame);
  document.getElementById('btn-play-again').addEventListener('click', startGame);
  document.getElementById('btn-restart-pause').addEventListener('click', startGame);
  document.getElementById('btn-resume').addEventListener('click', togglePause);
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  document.getElementById('btn-fullmap').addEventListener('click', toggleFullMap);
  document.getElementById('minimap-wrapper').addEventListener('click', toggleFullMap);
  document.getElementById('btn-close-fullmap').addEventListener('click', toggleFullMap);

  document.getElementById('btn-cam-mode').addEventListener('click', () => {
    const m = world3d.toggleCameraMode();
    pushFeed(`Camera: ${m === 'chase' ? '3D Chase View' : '3D Aerial View'}`);
  });

  document.getElementById('btn-toggle-touch').addEventListener('click', () => {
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
    Sound.setMuted(!Sound.muted);
    e.currentTarget.textContent = Sound.muted ? '🔇' : '🔊';
  });

  document.getElementById('slot-chappal').addEventListener('click', throwChappal);
  document.getElementById('slot-bomb').addEventListener('click', dropSutliBomb);
  document.getElementById('slot-horn').addEventListener('click', honkHorn);

  // Multi-touch / Pointer bindings for Mobile & Tablet
  const bindTouch = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    const activePointers = new Set();
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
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
  bindTouch('touch-left', 'left');
  bindTouch('touch-right', 'right');
  bindTouch('touch-gas', 'up');
  bindTouch('touch-brake', 'down');
  bindTouch('touch-nitro', 'nitro');
})();
