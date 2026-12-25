// Accurate Jaipur Road Network, Landmarks, Buildings & Renderer
(function (global) {
  const WORLD_WIDTH = 4800;
  const WORLD_HEIGHT = 5200;

  // Road Graph Nodes (x, y, zoneName)
  const NODES = {
    // North & Hills
    nahargarh: { x: 1150, y: 850, name: 'Nahargarh Fort Road' },
    amerFort: { x: 4150, y: 380, name: 'Amer Fort Gate' },
    jalMahal: { x: 3420, y: 950, name: 'Amer Road (Jal Mahal)' },
    zorawarGate: { x: 3000, y: 1280, name: 'Zorawar Singh Gate' },

    // Walled City (Pink City Grid)
    nwCorner: { x: 1450, y: 1280, name: 'Nahargarh Road' },
    cityPalaceN: { x: 2350, y: 1280, name: 'Brahmpuri / Palace North' },
    hawaMahalN: { x: 2700, y: 1280, name: 'Subhash Chowk' },

    chandpole: { x: 1450, y: 1750, name: 'Chandpole Gate' },
    chotiChaupar: { x: 1950, y: 1750, name: 'Choti Chaupar' },
    tripolia: { x: 2350, y: 1750, name: 'Tripolia Bazaar' },
    badiChaupar: { x: 2700, y: 1750, name: 'Badi Chaupar' },
    ramganj: { x: 3200, y: 1750, name: 'Ramganj Bazaar' },

    sindhiCamp: { x: 1450, y: 2250, name: 'Sindhi Camp Bus Stand' },
    ajmeriGateN: { x: 1950, y: 2250, name: 'Kishanpole Bazaar' },
    bapuBazaar: { x: 2350, y: 2250, name: 'Bapu Bazaar' },
    sanganeriGate: { x: 2700, y: 2250, name: 'Sanganeri Gate' },
    ghatGate: { x: 3200, y: 2250, name: 'Ghat Gate' },

    // West & MI Road
    vaishali: { x: 650, y: 2850, name: 'Vaishali Nagar (Amrapali)' },
    station: { x: 1100, y: 2500, name: 'Jaipur Junction Station' },
    miWest: { x: 1450, y: 2500, name: 'MI Road (Khasa Kothi)' },
    ajmeriGate: { x: 1950, y: 2500, name: 'MI Road (Ajmeri Gate)' },
    panchBatti: { x: 2350, y: 2500, name: 'MI Road (Panch Batti)' },
    newGate: { x: 2700, y: 2500, name: 'MI Road (New Gate)' },
    transportNagar: { x: 3650, y: 2450, name: 'Transport Nagar' },

    // Central & Parks
    civilLines: { x: 1450, y: 3150, name: 'Civil Lines' },
    statueCircle: { x: 1950, y: 3000, name: 'Statue Circle' },
    albertHallN: { x: 2700, y: 2780, name: 'Ram Niwas Garden' },
    rajaPark: { x: 3500, y: 2950, name: 'Raja Park' },

    // Tonk Road & JLN Marg
    rambagh: { x: 2350, y: 3400, name: 'Rambagh Circle (Tonk Rd)' },
    birlaMandir: { x: 2850, y: 3350, name: 'Birla Mandir (JLN Marg)' },
    sodala: { x: 1450, y: 3650, name: 'Sodala (Ajmer Rd)' },

    // South Jaipur
    mansarovar: { x: 1150, y: 4150, name: 'Mansarovar (Shipra Path)' },
    gopalpura: { x: 2350, y: 4050, name: 'Gopalpura Bypass (Tonk Rd)' },
    mnitJln: { x: 2850, y: 4050, name: 'JLN Marg (MNIT)' },
    wtpMalviya: { x: 3400, y: 4150, name: 'Malviya Nagar (WTP / GT)' },

    patrikaGate: { x: 2850, y: 4650, name: 'Patrika Gate (Jawahar Circle)' },
    tonkSouth: { x: 2350, y: 4650, name: 'Durgapura (Tonk Rd)' },
    airport: { x: 3400, y: 4850, name: 'Jaipur Airport (Sanganer)' }
  };

  // Road Connections: [nodeA, nodeB, roadName, width, isPinkCity]
  const EDGES = [
    ['nahargarh', 'nwCorner', 'Nahargarh Hill Road', 76, false],
    ['amerFort', 'jalMahal', 'Amer Road', 96, false],
    ['jalMahal', 'zorawarGate', 'Amer Road', 100, false],
    ['zorawarGate', 'hawaMahalN', 'Subhash Chowk Rd', 90, true],

    // Pink City Grid
    ['nwCorner', 'cityPalaceN', 'Gangauri Bazaar', 84, true],
    ['cityPalaceN', 'hawaMahalN', 'Sireh Deori North', 84, true],
    ['hawaMahalN', 'zorawarGate', 'Amer Gate Rd', 84, true],

    ['nwCorner', 'chandpole', 'Nahargarh Road', 84, true],
    ['cityPalaceN', 'tripolia', 'Palace Marg', 84, true],
    ['hawaMahalN', 'badiChaupar', 'Sireh Deori Bazaar', 96, true],

    ['chandpole', 'chotiChaupar', 'Chandpole Bazaar', 98, true],
    ['chotiChaupar', 'tripolia', 'Tripolia Bazaar', 98, true],
    ['tripolia', 'badiChaupar', 'Tripolia Bazaar', 98, true],
    ['badiChaupar', 'ramganj', 'Ramganj Bazaar', 92, true],

    ['chandpole', 'sindhiCamp', 'Station Link Rd', 92, false],
    ['chotiChaupar', 'ajmeriGateN', 'Kishanpole Bazaar', 90, true],
    ['tripolia', 'bapuBazaar', 'Chaura Rasta', 88, true],
    ['badiChaupar', 'sanganeriGate', 'Johari Bazaar', 96, true],
    ['ramganj', 'ghatGate', 'Ghat Gate Rd', 86, true],

    ['sindhiCamp', 'ajmeriGateN', 'Sansar Chandra Rd', 94, false],
    ['ajmeriGateN', 'bapuBazaar', 'Bapu Bazaar', 84, true],
    ['bapuBazaar', 'sanganeriGate', 'Bapu Bazaar', 84, true],
    ['sanganeriGate', 'ghatGate', 'Agra Road Link', 90, true],

    // MI Road & Station
    ['vaishali', 'station', 'Queens Road / Ajmer Rd', 100, false],
    ['vaishali', 'civilLines', 'Sirsi - Civil Lines Rd', 94, false],
    ['vaishali', 'mansarovar', 'New Sanganer Bypass', 96, false],
    ['station', 'miWest', 'Station Road', 104, false],
    ['sindhiCamp', 'miWest', 'Station - MI Link', 96, false],
    ['miWest', 'ajmeriGate', 'MI Road', 110, false],
    ['ajmeriGateN', 'ajmeriGate', 'Ajmeri Gate', 94, false],
    ['ajmeriGate', 'panchBatti', 'MI Road', 110, false],
    ['panchBatti', 'newGate', 'MI Road', 110, false],
    ['sanganeriGate', 'newGate', 'Sanganeri Gate', 96, false],
    ['newGate', 'ghatGate', 'Ghat Gate Link', 92, false],
    ['ghatGate', 'transportNagar', 'Agra Road (NH-21)', 106, false],
    ['ramganj', 'transportNagar', 'Galta Bypass', 90, false],

    // Central & Parks
    ['miWest', 'civilLines', 'Bhawani Singh West', 96, false],
    ['ajmeriGate', 'statueCircle', 'Bhagwan Das Rd', 96, false],
    ['panchBatti', 'statueCircle', 'Prithviraj Rd', 92, false],
    ['newGate', 'albertHallN', 'JLN Marg North', 106, false],
    ['albertHallN', 'rajaPark', 'Govind Marg', 96, false],
    ['ghatGate', 'rajaPark', 'Janta Colony Rd', 90, false],
    ['transportNagar', 'rajaPark', 'Transport Nagar Link', 92, false],

    // Tonk Road & JLN Marg
    ['civilLines', 'statueCircle', 'Raj Bhawan Rd', 92, false],
    ['civilLines', 'sodala', 'Hawa Sadak', 96, false],
    ['statueCircle', 'rambagh', 'Bhawani Singh Rd', 102, false],
    ['albertHallN', 'birlaMandir', 'JLN Marg', 114, false],
    ['rambagh', 'birlaMandir', 'JLN - Tonk Link', 100, false],
    ['rajaPark', 'birlaMandir', 'Tilak Nagar Rd', 92, false],
    ['rajaPark', 'wtpMalviya', 'Malviya Nagar Link', 96, false],

    // South Jaipur
    ['sodala', 'mansarovar', 'New Sanganer Rd', 102, false],
    ['sodala', 'gopalpura', 'Gopalpura Bypass', 104, false],
    ['rambagh', 'gopalpura', 'Tonk Road', 114, false],
    ['birlaMandir', 'mnitJln', 'JLN Marg', 114, false],
    ['mansarovar', 'gopalpura', 'Gopalpura Bypass', 104, false],
    ['gopalpura', 'mnitJln', 'Gopalpura - JLN Link', 102, false],
    ['mnitJln', 'wtpMalviya', 'Gaurav Tower Marg', 104, false],
    ['gopalpura', 'tonkSouth', 'Tonk Road South', 110, false],
    ['mnitJln', 'patrikaGate', 'JLN Marg South', 114, false],
    ['tonkSouth', 'patrikaGate', 'Jawahar Circle Link', 102, false],
    ['wtpMalviya', 'airport', 'Malviya - Airport Rd', 98, false],
    ['patrikaGate', 'airport', 'Airport Approach Rd', 108, false]
  ];

  // Accurate Jaipur Landmarks for Pickups, Dropoffs & Visuals
  const LANDMARKS = [
    { id: 'lm_amer', name: 'Amer Fort', node: 'amerFort', x: 4280, y: 280, type: 'fort', color: '#e9c46a', desc: 'Maota Lake & Sheesh Mahal' },
    { id: 'lm_jalmahal', name: 'Jal Mahal', node: 'jalMahal', x: 3650, y: 780, type: 'palace_lake', color: '#4cc9f0', desc: 'Man Sagar Lake' },
    { id: 'lm_nahargarh', name: 'Nahargarh Fort', node: 'nahargarh', x: 1020, y: 740, type: 'fort', color: '#f4a261', desc: 'Aravalli Ridge' },
    { id: 'lm_hawamahal', name: 'Hawa Mahal', node: 'badiChaupar', x: 2810, y: 1510, type: 'hawamahal', color: '#ef8368', desc: 'Palace of Winds', labelDy: -75 },
    { id: 'lm_citypalace', name: 'City Palace', node: 'tripolia', x: 2300, y: 1480, type: 'palace', color: '#f4a261', desc: 'Jantar Mantar & Palace', labelDy: -75 },
    { id: 'lm_chotichaupar', name: 'Choti Chaupar', node: 'chotiChaupar', x: 1950, y: 1750, type: 'chaupar', color: '#e76f51', desc: 'Tripolia West' },
    { id: 'lm_badichaupar', name: 'Badi Chaupar', node: 'badiChaupar', x: 2700, y: 1750, type: 'chaupar', color: '#e76f51', desc: 'Pink City Heart' },
    { id: 'lm_johari', name: 'LMB (Johari Bazaar)', node: 'sanganeriGate', x: 2790, y: 2040, type: 'shop', color: '#f5c518', desc: 'Famous Ghewar & Sweets' },
    { id: 'lm_rawat', name: 'Rawat Mishtan (Sindhi Camp)', node: 'sindhiCamp', x: 1320, y: 2250, type: 'shop', color: '#f5c518', desc: 'Hot Pyaz Kachori' },
    { id: 'lm_station', name: 'Jaipur Junction', node: 'station', x: 1020, y: 2360, type: 'station', color: '#90e0ef', desc: 'Railway Station' },
    { id: 'lm_rajmandir', name: 'Raj Mandir Cinema', node: 'ajmeriGate', x: 2090, y: 2595, type: 'cinema', color: '#ff8fab', desc: 'MI Road Icon' },
    { id: 'lm_lassiwala', name: 'Lassiwala (MI Road)', node: 'panchBatti', x: 2360, y: 2410, type: 'shop', color: '#f5c518', desc: 'Kulhad Lassi Since 1944' },
    { id: 'lm_alberthall', name: 'Albert Hall Museum', node: 'albertHallN', x: 2700, y: 2950, type: 'museum', color: '#e9c46a', desc: 'Ram Niwas Garden' },
    { id: 'lm_statue', name: 'Statue Circle', node: 'statueCircle', x: 1950, y: 3000, type: 'circle', color: '#f4a261', desc: 'Cold Coffee Hub' },
    { id: 'lm_rajapark', name: 'Raja Park Food Street', node: 'rajaPark', x: 3580, y: 2920, type: 'market', color: '#ff9f1c', desc: 'Chaat & Momos' },
    { id: 'lm_birla', name: 'Birla Mandir', node: 'birlaMandir', x: 2990, y: 3340, type: 'temple', color: '#ffffff', desc: 'White Marble Temple' },
    { id: 'lm_vaishali', name: 'Vaishali Nagar (Amrapali)', node: 'vaishali', x: 560, y: 2780, type: 'market', color: '#a8dadc', desc: 'West Jaipur Hub' },
    { id: 'lm_mansarovar', name: 'Mansarovar Plaza', node: 'mansarovar', x: 1060, y: 4220, type: 'market', color: '#a8dadc', desc: 'Shipra Path' },
    { id: 'lm_wtp', name: 'WTP & Gaurav Tower', node: 'wtpMalviya', x: 3510, y: 4140, type: 'mall', color: '#4cc9f0', desc: 'Malviya Nagar' },
    { id: 'lm_patrika', name: 'Patrika Gate', node: 'patrikaGate', x: 2850, y: 4650, type: 'patrika', color: '#ff6b6b', desc: 'Jawahar Circle' },
    { id: 'lm_airport', name: 'Jaipur Airport', node: 'airport', x: 3520, y: 4880, type: 'airport', color: '#90e0ef', desc: 'Sanganer Terminal' }
  ];

  // Authentic Jaipur Orders
  const ORDER_ITEMS = [
    { item: 'Hot Pyaz Kachori', fromId: 'lm_rawat' },
    { item: 'Special Kesaria Ghewar', fromId: 'lm_johari' },
    { item: 'Kulhad Kesar Lassi', fromId: 'lm_lassiwala' },
    { item: 'Masala Chai & Bun Maska', fromId: 'lm_statue' },
    { item: 'Dal Baati Churma Thali', fromId: 'lm_rajapark' },
    { item: 'Cheese Popcorn & Samosa', fromId: 'lm_rajmandir' },
    { item: 'Cold Coffee & Sandwich', fromId: 'lm_wtp' },
    { item: 'Bikaneri Bhujia Pack', fromId: 'lm_badichaupar' },
    { item: 'Paneer Tikka Roll', fromId: 'lm_vaishali' },
    { item: 'Mirchi Vada Combo', fromId: 'lm_chotichaupar' }
  ];

  // Build adjacency list for A* GPS routing
  const ADJ = {};
  Object.keys(NODES).forEach((k) => { ADJ[k] = []; });
  EDGES.forEach(([a, b, roadName, width, isPinkCity]) => {
    const na = NODES[a];
    const nb = NODES[b];
    const dist = Math.hypot(na.x - nb.x, na.y - nb.y);
    ADJ[a].push({ to: b, dist, roadName, width, isPinkCity });
    ADJ[b].push({ to: a, dist, roadName, width, isPinkCity });
  });

  function nearestNode(x, y) {
    let best = null;
    let bestD = Infinity;
    for (const [id, n] of Object.entries(NODES)) {
      const d = (n.x - x) ** 2 + (n.y - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = id;
      }
    }
    return best;
  }

  function findRoadPath(startX, startY, endX, endY) {
    const startId = nearestNode(startX, startY);
    const goalId = nearestNode(endX, endY);
    if (!startId || !goalId) return [];
    if (startId === goalId) return [NODES[goalId]];

    const open = new Set([startId]);
    const cameFrom = {};
    const gScore = { [startId]: 0 };
    const fScore = { [startId]: Math.hypot(NODES[startId].x - NODES[goalId].x, NODES[startId].y - NODES[goalId].y) };

    while (open.size > 0) {
      let current = null;
      let lowest = Infinity;
      for (const id of open) {
        const f = fScore[id] ?? Infinity;
        if (f < lowest) {
          lowest = f;
          current = id;
        }
      }
      if (current === goalId) {
        const path = [];
        let cur = current;
        while (cur) {
          path.unshift(NODES[cur]);
          cur = cameFrom[cur];
        }
        return path;
      }
      open.delete(current);
      for (const edge of ADJ[current]) {
        const tentativeG = (gScore[current] ?? Infinity) + edge.dist;
        if (tentativeG < (gScore[edge.to] ?? Infinity)) {
          cameFrom[edge.to] = current;
          gScore[edge.to] = tentativeG;
          fScore[edge.to] = tentativeG + Math.hypot(NODES[edge.to].x - NODES[goalId].x, NODES[edge.to].y - NODES[goalId].y);
          open.add(edge.to);
        }
      }
    }
    return [NODES[goalId]];
  }

  // Distance from point to segment (used to ensure buildings never block roads)
  function distToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function isNearAnyRoad(x, y, margin) {
    for (const [a, b, , w] of EDGES) {
      const na = NODES[a];
      const nb = NODES[b];
      if (distToSegment(x, y, na.x, na.y, nb.x, nb.y) < w * 0.5 + margin) {
        return true;
      }
    }
    return false;
  }

  // Deterministic PRNG for consistent city blocks
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Generate city buildings safely away from roads & landmarks
  const BUILDINGS = [];
  const TREES = [];
  (function generateCityScenery() {
    const rng = mulberry32(20261225);
    const pinkColors = ['#c9644d', '#d9755b', '#b85642', '#e08970', '#cc6b54'];
    const modernColors = ['#5c534c', '#72665c', '#8a7a6c', '#4a5568', '#9c8977'];

    for (let gx = 400; gx < WORLD_WIDTH - 250; gx += 170) {
      for (let gy = 300; gy < WORLD_HEIGHT - 250; gy += 170) {
        // Skip Man Sagar Lake & Ram Niwas Garden & Aravalli Ridge
        if (gx > 3250 && gx < 3980 && gy > 520 && gy < 1050) continue; // Lake
        if (gx > 2460 && gx < 2960 && gy > 2650 && gy < 3120) continue; // Ram Niwas Garden
        if (gx > 2620 && gx < 3080 && gy > 4420 && gy < 4880) continue; // Jawahar Circle
        if (gx < 1350 && gy < 1180) continue; // Nahargarh hills

        const bx = gx + (rng() - 0.5) * 30;
        const by = gy + (rng() - 0.5) * 30;
        const bw = 72 + rng() * 44;
        const bh = 72 + rng() * 44;
        const cx = bx + bw / 2;
        const cy = by + bh / 2;

        if (isNearAnyRoad(cx, cy, Math.max(bw, bh) * 0.55 + 14)) {
          // Place a roadside tree instead if space permits
          if (!isNearAnyRoad(cx, cy, 20) && rng() > 0.45) {
            TREES.push({ x: cx, y: cy, r: 16 + rng() * 10 });
          }
          continue;
        }

        // Skip near landmarks
        let nearLm = false;
        for (const lm of LANDMARKS) {
          if (Math.hypot(cx - lm.x, cy - lm.y) < 155) {
            nearLm = true;
            break;
          }
        }
        if (nearLm) continue;

        const isPinkCity = cx >= 1420 && cx <= 3250 && cy >= 1240 && cy <= 2320;
        const isModernHub = (cx > 3150 && cy > 3850) || (cx < 1000 && cy > 2400 && cy < 3200) || (cy > 2350 && cy < 2700 && cx > 1350 && cx < 2900);
        const color = isPinkCity
          ? pinkColors[Math.floor(rng() * pinkColors.length)]
          : modernColors[Math.floor(rng() * modernColors.length)];

        const height3d = isPinkCity
          ? 44 + rng() * 44
          : isModernHub
            ? 70 + rng() * 115
            : 48 + rng() * 68;

        BUILDINGS.push({
          x: bx,
          y: by,
          w: bw,
          h: bh,
          color,
          isPinkCity,
          isModernHub,
          height3d,
          hasChhatri: isPinkCity && rng() > 0.65,
          roofHeight: 8 + rng() * 12
        });
      }
    }
  })();

  function renderWorld(ctx, camX, camY, viewW, viewH, time, gpsPath, activeTarget) {
    // 1. Desert / Sandstone Base Ground
    ctx.fillStyle = '#25201c';
    ctx.fillRect(camX, camY, viewW, viewH);

    // Subtle Pink City Zone Ground Tint
    ctx.fillStyle = '#2f221e';
    ctx.fillRect(1400, 1230, 1850, 1080);

    // 2. Aravalli Hills (NW & NE)
    drawHills(ctx, camX, camY, viewW, viewH);

    // 3. Man Sagar Lake (Jal Mahal)
    drawLake(ctx, time);

    // 4. Ram Niwas Garden & Jawahar Circle Green
    drawParks(ctx);

    // 5. Walled City Fortification Wall
    drawCityWall(ctx);

    // 6. Road Network
    drawRoads(ctx, camX, camY, viewW, viewH);

    // 7. GPS Route Overlay on Road
    if (gpsPath && gpsPath.length > 0 && activeTarget) {
      drawGpsPath(ctx, gpsPath, activeTarget, time);
    }

    // 8. Buildings (viewport culled)
    const pad = 160;
    for (let i = 0; i < BUILDINGS.length; i++) {
      const b = BUILDINGS[i];
      if (b.x + b.w < camX - pad || b.x > camX + viewW + pad || b.y + b.h < camY - pad || b.y > camY + viewH + pad) {
        continue;
      }
      // Building shadow
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(b.x + 8, b.y + 8, b.w, b.h);

      // Main roof
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, b.w, b.h);

      // Pink City parapet / sandstone border
      ctx.strokeStyle = b.isPinkCity ? '#f6e3c5' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = b.isPinkCity ? 2 : 1;
      ctx.strokeRect(b.x + 3, b.y + 3, b.w - 6, b.h - 6);

      if (b.isPinkCity) {
        ctx.fillStyle = 'rgba(246,227,197,0.12)';
        ctx.fillRect(b.x + 10, b.y + 10, b.w - 20, b.h - 20);
      }
    }

    // 9. Trees (viewport culled)
    for (let i = 0; i < TREES.length; i++) {
      const t = TREES[i];
      if (t.x + t.r < camX - 40 || t.x - t.r > camX + viewW + 40 || t.y + t.r < camY - 40 || t.y - t.r > camY + viewH + 40) {
        continue;
      }
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.arc(t.x + 4, t.y + 5, t.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2d6a4f';
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#40916c';
      ctx.beginPath();
      ctx.arc(t.x - 3, t.y - 3, t.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // 10. Iconic Jaipur Landmarks
    drawLandmarks(ctx, camX, camY, viewW, viewH, time);
  }

  function drawHills(ctx, camX, camY, viewW, viewH) {
    if (camX < 1600 && camY < 1300) {
      ctx.fillStyle = '#362e26';
      ctx.beginPath();
      ctx.ellipse(750, 560, 680, 440, -0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#463b30';
      ctx.beginPath();
      ctx.ellipse(900, 640, 420, 260, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (camX + viewW > 3800 && camY < 900) {
      ctx.fillStyle = '#362e26';
      ctx.beginPath();
      ctx.ellipse(4350, 280, 450, 280, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLake(ctx, time) {
    // Man Sagar Lake
    ctx.save();
    ctx.fillStyle = '#1b4965';
    ctx.beginPath();
    ctx.ellipse(3650, 780, 320, 220, 0.12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#62b6cb';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Animated water ripples
    ctx.strokeStyle = 'rgba(144, 224, 239, 0.25)';
    ctx.lineWidth = 2;
    const wave = Math.sin(time * 2) * 8;
    ctx.beginPath();
    ctx.ellipse(3650 + wave, 780, 240, 140, 0.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawParks(ctx) {
    // Ram Niwas Garden (around Albert Hall)
    ctx.fillStyle = '#1e4d38';
    ctx.beginPath();
    ctx.roundRect(2470, 2680, 460, 410, 26);
    ctx.fill();
    ctx.strokeStyle = '#40916c';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Jawahar Circle (Patrika Gate)
    ctx.fillStyle = '#1e4d38';
    ctx.beginPath();
    ctx.arc(2850, 4650, 210, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f4a261';
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  function drawCityWall(ctx) {
    ctx.save();
    ctx.strokeStyle = '#c85a44';
    ctx.lineWidth = 14;
    ctx.setLineDash([28, 8]);
    ctx.strokeRect(1420, 1250, 1800, 1040);
    ctx.restore();
  }

  function drawRoads(ctx, camX, camY, viewW, viewH) {
    // Outer border / sidewalks
    for (const [a, b, , w, isPink] of EDGES) {
      const na = NODES[a];
      const nb = NODES[b];
      ctx.strokeStyle = isPink ? '#d96b52' : '#4a433d';
      ctx.lineWidth = w + 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.stroke();
    }

    // Asphalt surface
    for (const [a, b, , w] of EDGES) {
      const na = NODES[a];
      const nb = NODES[b];
      ctx.strokeStyle = '#33302e';
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.stroke();
    }

    // Center dashed lane dividers
    ctx.save();
    ctx.strokeStyle = 'rgba(245, 197, 24, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([18, 18]);
    for (const [a, b] of EDGES) {
      const na = NODES[a];
      const nb = NODES[b];
      ctx.beginPath();
      ctx.moveTo(na.x, na.y);
      ctx.lineTo(nb.x, nb.y);
      ctx.stroke();
    }
    ctx.restore();

    // Roundabouts at major circles
    const circles = ['chotiChaupar', 'badiChaupar', 'statueCircle', 'rambagh', 'patrikaGate'];
    for (const id of circles) {
      const n = NODES[id];
      if (n.x < camX - 150 || n.x > camX + viewW + 150 || n.y < camY - 150 || n.y > camY + viewH + 150) continue;
      ctx.fillStyle = '#33302e';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 64, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#d96b52';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f6e3c5';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  function drawGpsPath(ctx, gpsPath, activeTarget, time) {
    ctx.save();
    ctx.strokeStyle = activeTarget.mode === 'pickup' ? 'rgba(244, 162, 97, 0.65)' : 'rgba(42, 157, 143, 0.75)';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([20, 14]);
    ctx.lineDashOffset = -time * 60;
    ctx.beginPath();
    ctx.moveTo(gpsPath[0].x, gpsPath[0].y);
    for (let i = 1; i < gpsPath.length; i++) {
      ctx.lineTo(gpsPath[i].x, gpsPath[i].y);
    }
    ctx.lineTo(activeTarget.x, activeTarget.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawLandmarks(ctx, camX, camY, viewW, viewH, time) {
    for (const lm of LANDMARKS) {
      if (lm.x < camX - 240 || lm.x > camX + viewW + 240 || lm.y < camY - 240 || lm.y > camY + viewH + 240) {
        continue;
      }
      ctx.save();
      ctx.translate(lm.x, lm.y);

      if (lm.type === 'hawamahal') {
        // Honeycomb terracotta facade
        ctx.fillStyle = '#d96b52';
        ctx.fillRect(-75, -55, 150, 95);
        ctx.strokeStyle = '#f6e3c5';
        ctx.lineWidth = 3;
        ctx.strokeRect(-75, -55, 150, 95);
        // Jharokha windows
        ctx.fillStyle = '#f6e3c5';
        for (let r = -40; r <= 15; r += 22) {
          for (let c = -58; c <= 52; c += 22) {
            ctx.fillRect(c, r, 10, 12);
          }
        }
      } else if (lm.type === 'palace_lake') {
        // Jal Mahal floating sandstone palace
        ctx.fillStyle = '#e9c46a';
        ctx.fillRect(-52, -40, 104, 80);
        ctx.fillStyle = '#d96b52';
        ctx.fillRect(-38, -26, 76, 52);
        ctx.fillStyle = '#f6e3c5';
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
      } else if (lm.type === 'fort') {
        ctx.fillStyle = '#c89b65';
        ctx.fillRect(-90, -55, 180, 110);
        ctx.strokeStyle = '#f6e3c5';
        ctx.lineWidth = 4;
        ctx.strokeRect(-90, -55, 180, 110);
        // Bastions
        [[-90, -55], [90, -55], [-90, 55], [90, 55]].forEach(([bx, by]) => {
          ctx.fillStyle = '#b0824d';
          ctx.beginPath();
          ctx.arc(bx, by, 18, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (lm.type === 'museum') {
        // Albert Hall Indo-Saracenic domes
        ctx.fillStyle = '#e9c46a';
        ctx.fillRect(-85, -45, 170, 90);
        ctx.fillStyle = '#d96b52';
        [-50, 0, 50].forEach((dx) => {
          ctx.beginPath();
          ctx.arc(dx, 0, 22, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (lm.type === 'patrika') {
        // Colorful 9-gate arches
        const cols = ['#e63946', '#f4a261', '#f5c518', '#2a9d8f', '#4cc9f0'];
        cols.forEach((c, idx) => {
          ctx.fillStyle = c;
          ctx.fillRect(-75 + idx * 30, -25, 26, 50);
        });
      } else if (lm.type === 'temple') {
        // Birla Mandir white marble
        ctx.fillStyle = '#f8f9fa';
        ctx.beginPath();
        ctx.roundRect(-65, -45, 130, 90, 12);
        ctx.fill();
        ctx.fillStyle = '#f4a261';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Generic stylish Jaipur building
        ctx.fillStyle = lm.color;
        ctx.beginPath();
        ctx.roundRect(-50, -36, 100, 72, 10);
        ctx.fill();
        ctx.strokeStyle = '#161210';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Landmark Name Label Pill
      ctx.font = '700 13px Outfit, sans-serif';
      const tw = ctx.measureText(lm.name).width;
      ctx.fillStyle = 'rgba(22, 18, 16, 0.85)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2 - 10, -76, tw + 20, 24, 8);
      ctx.fill();
      ctx.fillStyle = '#f6e3c5';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lm.name, 0, -64);

      ctx.restore();
    }
  }

  global.JaipurMap = {
    WORLD_WIDTH,
    WORLD_HEIGHT,
    NODES,
    EDGES,
    LANDMARKS,
    ORDER_ITEMS,
    BUILDINGS,
    TREES,
    isNearAnyRoad,
    distToSegment,
    findRoadPath,
    nearestNode,
    renderWorld
  };
})(window);
