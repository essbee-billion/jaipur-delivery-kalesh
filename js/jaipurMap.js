// Geographically Accurate Jaipur Map (Projected from Real Lat/Lng Coordinates)
(function (global) {
  const WORLD_WIDTH = 6000;
  const WORLD_HEIGHT = 8600;

  // Real-world GPS -> World (x, z) projection centered on Jaipur, Rajasthan
  function project(lat, lng) {
    return {
      x: Math.round(250 + (lng - 75.735) * 44000),
      y: Math.round(250 + (26.995 - lat) * 48000)
    };
  }

  function node(lat, lng, name) {
    const p = project(lat, lng);
    return { x: p.x, y: p.y, name, lat, lng };
  }

  // Real Jaipur Road Junctions & Zones
  const NODES = {
    // North Aravalli Hills & Amer Corridor
    amerFort: node(26.9855, 75.8513, 'Amer Fort Gate'),
    jaigarhFort: node(26.9830, 75.8452, 'Jaigarh Fort Ridge'),
    kanakVrindavan: node(26.9680, 75.8475, 'Kanak Ghati (Amer Rd)'),
    jalMahal: node(26.9530, 75.8452, 'Jal Mahal Promenade (Amer Rd)'),
    zorawarGate: node(26.9335, 75.8335, 'Zorawar Singh Gate'),
    nahargarh: node(26.9373, 75.8155, 'Nahargarh Fort Road'),

    // Walled Pink City Grid (Sawai Jai Singh's 9-Square Chowkri Plan)
    nahargarhRdN: node(26.9310, 75.8065, 'Brahmpuri / Nahargarh Rd'),
    cityPalaceN: node(26.9295, 75.8215, 'Govind Dev Ji / City Palace N'),
    subhashChowk: node(26.9292, 75.8285, 'Subhash Chowk'),

    chandpole: node(26.9255, 75.8054, 'Chandpole Gate'),
    chotiChaupar: node(26.9250, 75.8130, 'Choti Chaupar'),
    tripolia: node(26.9239, 75.8200, 'Tripolia Bazaar (Isarlat)'),
    badiChaupar: node(26.9232, 75.8268, 'Badi Chaupar'),
    ramganj: node(26.9222, 75.8345, 'Ramganj Chaupar'),
    surajpole: node(26.9212, 75.8415, 'Surajpole Gate'),

    kishanpoleMid: node(26.9195, 75.8144, 'Kishanpole Bazaar'),
    chauraRastaMid: node(26.9195, 75.8197, 'Chaura Rasta'),
    johariMid: node(26.9195, 75.8252, 'Johari Bazaar'),

    sindhiCamp: node(26.9225, 75.7995, 'Sindhi Camp Bus Stand'),
    ajmeriGate: node(26.9170, 75.8158, 'Ajmeri Gate'),
    newGate: node(26.9172, 75.8195, 'New Gate'),
    sanganeriGate: node(26.9175, 75.8240, 'Sanganeri Gate'),
    ghatGate: node(26.9168, 75.8325, 'Ghat Gate'),
    transportNagar: node(26.9105, 75.8485, 'Transport Nagar (NH-21)'),

    // West & MI Road Corridor
    vaishali: node(26.9120, 75.7440, 'Vaishali Nagar (Amrapali)'),
    queensRd: node(26.9135, 75.7640, 'Queens Road'),
    jaipurJunction: node(26.9196, 75.7878, 'Jaipur Junction Station'),
    khasaKothi: node(26.9205, 75.7975, 'Khasa Kothi Circle (MI Rd)'),
    panchBatti: node(26.9162, 75.8105, 'Panch Batti (MI Rd)'),

    // Central Jaipur, Parks & Circles
    civilLines: node(26.9070, 75.7860, 'Civil Lines'),
    statueCircle: node(26.9098, 75.8058, 'Statue Circle'),
    albertHall: node(26.9126, 75.8195, 'Ram Niwas Garden (Albert Hall)'),
    narayanSingh: node(26.9030, 75.8165, 'Narayan Singh Circle'),
    rajaPark: node(26.8990, 75.8330, 'Raja Park (Govind Marg)'),

    sodala: node(26.8970, 75.7740, 'Sodala (Ajmer Rd)'),
    rambagh: node(26.8982, 75.8082, 'Rambagh Circle (Tonk Rd)'),
    birlaMandir: node(26.8921, 75.8155, 'Birla Mandir / Moti Dungri (JLN)'),

    // South Jaipur (Tonk Road, JLN Marg, Mansarovar, Malviya Nagar)
    jkk: node(26.8765, 75.8090, 'Jawahar Kala Kendra (JLN Marg)'),
    tonkGopalpura: node(26.8630, 75.7960, 'Gopalpura Bypass (Tonk Rd)'),
    mansarovar: node(26.8650, 75.7580, 'Mansarovar (Shipra Path)'),
    mnitJln: node(26.8620, 75.8105, 'MNIT / Malviya Nagar (JLN)'),
    wtpMalviya: node(26.8535, 75.8065, 'World Trade Park / GT'),
    durgapura: node(26.8460, 75.7940, 'Durgapura (Tonk Rd)'),
    patrikaGate: node(26.8414, 75.8010, 'Patrika Gate (Jawahar Circle)'),
    airport: node(26.8289, 75.8056, 'Jaipur International Airport')
  };

  // Real Jaipur Road Connections: [nodeA, nodeB, roadName, width, isPinkCity, isDivided]
  const EDGES = [
    // Amer & Nahargarh
    ['amerFort', 'kanakVrindavan', 'Amer Road (NH-248)', 96, false, true],
    ['jaigarhFort', 'amerFort', 'Jaigarh - Amer Hill Rd', 72, false, false],
    ['kanakVrindavan', 'jalMahal', 'Amer Road (Lakefront)', 100, false, true],
    ['jalMahal', 'zorawarGate', 'Amer Road', 100, false, true],
    ['zorawarGate', 'subhashChowk', 'Subhash Chowk Rd', 92, true, false],
    ['nahargarh', 'jaigarhFort', 'Aravalli Ridge Road', 70, false, false],
    ['nahargarh', 'nahargarhRdN', 'Nahargarh Fort Ghat Rd', 74, false, false],

    // Pink City Grid (East-West)
    ['nahargarhRdN', 'cityPalaceN', 'Purani Basti / Brahmpuri', 84, true, false],
    ['cityPalaceN', 'subhashChowk', 'Sireh Deori North', 84, true, false],
    ['subhashChowk', 'zorawarGate', 'Amer Gate Marg', 86, true, false],

    ['chandpole', 'chotiChaupar', 'Chandpole Bazaar', 100, true, false],
    ['chotiChaupar', 'tripolia', 'Tripolia Bazaar', 100, true, false],
    ['tripolia', 'badiChaupar', 'Tripolia Bazaar', 100, true, false],
    ['badiChaupar', 'ramganj', 'Ramganj Bazaar', 94, true, false],
    ['ramganj', 'surajpole', 'Surajpole Bazaar', 90, true, false],

    ['kishanpoleMid', 'chauraRastaMid', 'Bapu / Nehru Bazaar', 84, true, false],
    ['chauraRastaMid', 'johariMid', 'Bapu Bazaar', 84, true, false],

    ['ajmeriGate', 'newGate', 'Pink City South Wall Rd', 90, true, false],
    ['newGate', 'sanganeriGate', 'MI Road / Bapu Link', 96, true, false],
    ['sanganeriGate', 'ghatGate', 'Agra Road Link', 94, true, false],

    // Pink City Grid (North-South)
    ['nahargarhRdN', 'chandpole', 'Nahargarh Road', 84, true, false],
    ['cityPalaceN', 'tripolia', 'City Palace Marg', 86, true, false],
    ['subhashChowk', 'badiChaupar', 'Hawa Mahal / Sireh Deori Rd', 96, true, false],

    ['chandpole', 'sindhiCamp', 'Station - Chandpole Link', 94, false, false],
    ['chotiChaupar', 'kishanpoleMid', 'Kishanpole Bazaar', 90, true, false],
    ['kishanpoleMid', 'ajmeriGate', 'Kishanpole Bazaar', 90, true, false],
    ['tripolia', 'chauraRastaMid', 'Chaura Rasta', 88, true, false],
    ['chauraRastaMid', 'newGate', 'Chaura Rasta', 88, true, false],
    ['badiChaupar', 'johariMid', 'Johari Bazaar', 96, true, false],
    ['johariMid', 'sanganeriGate', 'Johari Bazaar', 96, true, false],
    ['ramganj', 'ghatGate', 'Ghat Gate Bazaar', 88, true, false],
    ['surajpole', 'transportNagar', 'Galta / Agra Bypass', 92, false, false],
    ['ghatGate', 'transportNagar', 'Agra Road (NH-21)', 106, false, true],

    // Station Rd & MI Road
    ['vaishali', 'queensRd', 'Amrapali Marg', 100, false, true],
    ['queensRd', 'jaipurJunction', 'Ajmer - Station Rd', 102, false, true],
    ['queensRd', 'civilLines', 'Queens Road', 96, false, false],
    ['vaishali', 'mansarovar', '200 Ft Bypass (Ajmer Rd)', 104, false, true],

    ['jaipurJunction', 'khasaKothi', 'Station Road', 104, false, true],
    ['khasaKothi', 'sindhiCamp', 'Sansar Chandra Rd', 96, false, false],
    ['sindhiCamp', 'chandpole', 'Sansar Chandra - Chandpole', 92, false, false],
    ['khasaKothi', 'panchBatti', 'MI Road (Mirza Ismail Rd)', 110, false, true],
    ['panchBatti', 'ajmeriGate', 'MI Road', 110, false, true],
    ['panchBatti', 'statueCircle', 'Bhagwan Das Rd', 98, false, false],

    // Central Jaipur
    ['khasaKothi', 'civilLines', 'Jacob Road', 96, false, false],
    ['civilLines', 'statueCircle', 'Sardar Patel Marg', 96, false, false],
    ['civilLines', 'sodala', 'Hawa Sadak (Ajmer Rd)', 100, false, true],
    ['statueCircle', 'rambagh', 'Prithviraj / Bhawani Singh Rd', 102, false, true],
    ['newGate', 'albertHall', 'Ram Niwas Garden Rd', 100, false, true],
    ['albertHall', 'narayanSingh', 'JLN Marg', 112, false, true],
    ['statueCircle', 'narayanSingh', 'Bhawani Singh Rd', 102, false, true],
    ['narayanSingh', 'rambagh', 'Tonk / Bhawani Link', 100, false, true],
    ['narayanSingh', 'birlaMandir', 'JLN Marg', 114, false, true],
    ['narayanSingh', 'rajaPark', 'Govind Marg', 96, false, false],
    ['ghatGate', 'rajaPark', 'Adarsh Nagar Rd', 92, false, false],
    ['transportNagar', 'rajaPark', 'Transport Nagar - Raja Park', 92, false, false],

    // South Jaipur (Tonk Road & JLN Marg)
    ['sodala', 'mansarovar', 'New Sanganer Road', 104, false, true],
    ['sodala', 'rambagh', 'Sahakar Marg', 98, false, false],
    ['rambagh', 'jkk', 'Tonk Road', 112, false, true],
    ['birlaMandir', 'jkk', 'JLN Marg', 114, false, true],
    ['rajaPark', 'birlaMandir', 'Tilak Nagar Marg', 92, false, false],
    ['rajaPark', 'mnitJln', 'Jawahar Nagar Bypass', 96, false, false],

    ['mansarovar', 'tonkGopalpura', 'Gopalpura Bypass', 106, false, true],
    ['jkk', 'tonkGopalpura', 'Tonk Road', 112, false, true],
    ['jkk', 'mnitJln', 'JLN Marg', 114, false, true],
    ['tonkGopalpura', 'mnitJln', 'Gopalpura Bypass', 106, false, true],
    ['tonkGopalpura', 'durgapura', 'Tonk Road South', 110, false, true],
    ['mnitJln', 'wtpMalviya', 'JLN Marg', 114, false, true],
    ['wtpMalviya', 'patrikaGate', 'JLN Marg South', 114, false, true],
    ['durgapura', 'patrikaGate', 'Jawahar Circle Link', 102, false, true],
    ['patrikaGate', 'airport', 'Airport Approach Rd', 108, false, true],
    ['durgapura', 'airport', 'Tonk - Sanganer Rd', 100, false, false]
  ];

  // Real Jaipur Landmarks Placed at Accurate GPS Positions (offset slightly off road centers where appropriate)
  function lmAt(id, name, nodeId, lat, lng, type, color, desc, dx = 0, dy = 0) {
    const p = project(lat, lng);
    return { id, name, node: nodeId, x: p.x + dx, y: p.y + dy, type, color, desc };
  }

  const LANDMARKS = [
    lmAt('lm_amer', 'Amer Fort', 'amerFort', 26.9855, 75.8513, 'fort', '#e9c46a', 'Sheesh Mahal & Maota Lake', 120, -45),
    lmAt('lm_jaigarh', 'Jaigarh Fort', 'jaigarhFort', 26.9851, 75.8456, 'fort', '#d4a373', 'Jaivana Cannon Ridge', -95, -55),
    lmAt('lm_jalmahal', 'Jal Mahal', 'jalMahal', 26.9530, 75.8467, 'palace_lake', '#4cc9f0', 'Man Sagar Lake', 165, 0),
    lmAt('lm_nahargarh', 'Nahargarh Fort', 'nahargarh', 26.9373, 75.8155, 'fort', '#f4a261', 'Aravalli Sunset Point', -70, -85),
    lmAt('lm_citypalace', 'City Palace & Jantar Mantar', 'tripolia', 26.9258, 75.8236, 'palace', '#f4a261', 'Chandra Mahal & Samrat Yantra', -40, -55),
    lmAt('lm_hawamahal', 'Hawa Mahal', 'badiChaupar', 26.9239, 75.8267, 'hawamahal', '#ef8368', 'Palace of Winds (953 Jharokhas)', -78, -95),
    lmAt('lm_isarlat', 'Sargasuli (Isar Lat)', 'tripolia', 26.9233, 75.8191, 'tower', '#f6e3c5', '7-Storey Victory Tower', -60, 70),
    lmAt('lm_chotichaupar', 'Choti Chaupar', 'chotiChaupar', 26.9250, 75.8130, 'chaupar', '#e76f51', 'Pink City West Chaupar', 0, 0),
    lmAt('lm_badichaupar', 'Badi Chaupar', 'badiChaupar', 26.9232, 75.8268, 'chaupar', '#e76f51', 'Pink City Heart', 0, 0),
    lmAt('lm_johari', 'LMB (Johari Bazaar)', 'johariMid', 26.9195, 75.8252, 'shop', '#f5c518', 'Famous Ghewar & Kulfi', 82, 0),
    lmAt('lm_rawat', 'Rawat Mishtan (Sindhi Camp)', 'sindhiCamp', 26.9225, 75.7995, 'shop', '#f5c518', 'Hot Pyaz Kachori Hub', -95, -20),
    lmAt('lm_station', 'Jaipur Junction', 'jaipurJunction', 26.9196, 75.7878, 'station', '#90e0ef', 'Heritage Railway Station', -60, -90),
    lmAt('lm_rajmandir', 'Raj Mandir Cinema', 'panchBatti', 26.9150, 75.8101, 'cinema', '#ff8fab', 'MI Road Art Deco Icon', -85, 65),
    lmAt('lm_lassiwala', 'Lassiwala (MI Road)', 'panchBatti', 26.9162, 75.8105, 'shop', '#f5c518', 'Original Kulhad Lassi Since 1944', 82, -52),
    lmAt('lm_alberthall', 'Albert Hall Museum', 'albertHall', 26.9116, 75.8195, 'museum', '#e9c46a', 'Ram Niwas Garden', 120, 40),
    lmAt('lm_statue', 'Statue Circle', 'statueCircle', 26.9098, 75.8058, 'circle', '#f4a261', 'Cold Coffee & Central Park', 0, 0),
    lmAt('lm_rambagh', 'Rambagh Palace', 'rambagh', 26.8982, 75.8082, 'palace', '#f6e3c5', 'Jewel of Jaipur', -115, 0),
    lmAt('lm_rajapark', 'Raja Park Food Street', 'rajaPark', 26.8990, 75.8330, 'market', '#ff9f1c', 'Chaat, Rolls & Momos', 85, -30),
    lmAt('lm_birla', 'Birla Mandir', 'birlaMandir', 26.8921, 75.8155, 'temple', '#ffffff', 'White Marble Temple (Moti Dungri)', 98, -20),
    lmAt('lm_vaishali', 'Vaishali Nagar (Amrapali)', 'vaishali', 26.9120, 75.7440, 'market', '#a8dadc', 'West Jaipur Hub', -95, -45),
    lmAt('lm_jkk', 'Jawahar Kala Kendra', 'jkk', 26.8765, 75.8090, 'museum', '#d96b52', 'Charles Correa 9-Square Art Hub', 105, 0),
    lmAt('lm_mansarovar', 'Mansarovar Plaza', 'mansarovar', 26.8650, 75.7580, 'market', '#a8dadc', 'Shipra Path', -95, 35),
    lmAt('lm_wtp', 'WTP & Gaurav Tower', 'wtpMalviya', 26.8535, 75.8048, 'mall', '#4cc9f0', 'World Trade Park Twin Towers', 110, 0),
    lmAt('lm_patrika', 'Patrika Gate', 'patrikaGate', 26.8414, 75.8010, 'patrika', '#ff6b6b', 'Jawahar Circle 9-Arch Gate', 0, 0),
    lmAt('lm_airport', 'Jaipur Airport', 'airport', 26.8289, 75.8056, 'airport', '#90e0ef', 'Sanganer International Terminal', 115, 25)
  ];

  // Authentic Jaipur Orders
  const ORDER_ITEMS = [
    { item: 'Hot Pyaz Kachori (Rawat)', fromId: 'lm_rawat' },
    { item: 'Kesaria Ghewar (LMB)', fromId: 'lm_johari' },
    { item: 'Kulhad Kesar Lassi', fromId: 'lm_lassiwala' },
    { item: 'Statue Circle Cold Coffee', fromId: 'lm_statue' },
    { item: 'Raja Park Dal Baati Thali', fromId: 'lm_rajapark' },
    { item: 'Raj Mandir Cheese Samosa', fromId: 'lm_rajmandir' },
    { item: 'WTP Iced Matcha & Fries', fromId: 'lm_wtp' },
    { item: 'Badi Chaupar Kachori Pack', fromId: 'lm_badichaupar' },
    { item: 'Vaishali Paneer Tikka Roll', fromId: 'lm_vaishali' },
    { item: 'Choti Chaupar Mirchi Vada', fromId: 'lm_chotichaupar' }
  ];

  // Build adjacency list for A* GPS routing
  const ADJ = {};
  Object.keys(NODES).forEach((k) => { ADJ[k] = []; });
  EDGES.forEach(([a, b, roadName, width, isPinkCity, isDivided]) => {
    const na = NODES[a];
    const nb = NODES[b];
    const dist = Math.hypot(na.x - nb.x, na.y - nb.y);
    ADJ[a].push({ to: b, dist, roadName, width, isPinkCity, isDivided });
    ADJ[b].push({ to: a, dist, roadName, width, isPinkCity, isDivided });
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

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Generate street-hugging Pink City bazaar colonnades & modern Jaipur city blocks
  const BUILDINGS = [];
  const TREES = [];
  const LAKE_CENTER = project(26.9530, 75.8476); // Man Sagar Lake center
  const CENTRAL_PARK = project(26.9045, 75.8095); // Central Park Jaipur
  const JAWAHAR_CIRCLE = NODES.patrikaGate;
  const RAM_NIWAS = project(26.9116, 75.8195);

  (function generateCityScenery() {
    const rng = mulberry32(20261225);

    const canPlace = (cx, cy, radius) => {
      if (cx < 200 || cx > WORLD_WIDTH - 200 || cy < 200 || cy > WORLD_HEIGHT - 200) return false;
      if (isNearAnyRoad(cx, cy, radius + 12)) return false;
      // Avoid Man Sagar Lake
      if (Math.hypot((cx - LAKE_CENTER.x) / 360, (cy - LAKE_CENTER.y) / 260) < 1.1) return false;
      // Avoid Central Park
      if (Math.hypot((cx - CENTRAL_PARK.x) / 250, (cy - CENTRAL_PARK.y) / 230) < 1.05) return false;
      // Avoid Ram Niwas Garden lawn
      if (Math.abs(cx - RAM_NIWAS.x) < 230 && Math.abs(cy - RAM_NIWAS.y) < 190) return false;
      // Avoid Jawahar Circle
      if (Math.hypot(cx - JAWAHAR_CIRCLE.x, cy - JAWAHAR_CIRCLE.y) < 250) return false;
      // Avoid Airport runway south of terminal
      if (cx > 2900 && cx < 3850 && cy > 8150) return false;
      // Avoid overlapping Landmarks
      for (const lm of LANDMARKS) {
        if (Math.hypot(cx - lm.x, cy - lm.y) < 150) return false;
      }
      // Avoid overlapping existing buildings
      for (let i = 0; i < BUILDINGS.length; i++) {
        const b = BUILDINGS[i];
        const bcx = b.x + b.w / 2;
        const bcy = b.y + b.h / 2;
        if (Math.abs(cx - bcx) < (b.w * 0.5 + radius + 12) && Math.abs(cy - bcy) < (b.h * 0.5 + radius + 12)) {
          return false;
        }
      }
      return true;
    };

    // 1. Place street-facing bazaar buildings & shops along every road corridor!
    for (const [a, b, , w, isPink] of EDGES) {
      const na = NODES[a];
      const nb = NODES[b];
      const dx = nb.x - na.x;
      const dy = nb.y - na.y;
      const len = Math.hypot(dx, dy);
      if (len < 120) continue;
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const roadAngle = Math.atan2(dy, dx);

      const step = isPink ? 95 : 135;
      for (let dist = 85; dist < len - 85; dist += step) {
        for (const side of [-1, 1]) {
          const bw = isPink ? 68 + rng() * 18 : 74 + rng() * 34;
          const bh = isPink ? 68 + rng() * 18 : 74 + rng() * 34;
          const offset = w * 0.5 + Math.max(bw, bh) * 0.55 + 22;
          const cx = na.x + ux * dist + nx * offset * side;
          const cy = na.y + uy * dist + ny * offset * side;

          if (!canPlace(cx, cy, Math.max(bw, bh) * 0.52)) {
            if (!isNearAnyRoad(cx, cy, 18) && rng() > 0.55) {
              TREES.push({ x: cx, y: cy, r: 15 + rng() * 9 });
            }
            continue;
          }

          const isModernHub = (cx > 2900 && cy > 6300) || (cx < 1200 && cy > 3800 && cy < 4800) || (cy > 3800 && cy < 4300 && cx > 2500 && cx < 4200);
          const height3d = isPink
            ? 46 + rng() * 36
            : isModernHub
              ? 82 + rng() * 125
              : 48 + rng() * 64;

          BUILDINGS.push({
            x: cx - bw / 2,
            y: cy - bh / 2,
            w: bw,
            h: bh,
            angle: roadAngle,
            isPinkCity: isPink,
            isModernHub,
            hasAwning: isPink || rng() > 0.55,
            height3d,
            hasChhatri: isPink && rng() > 0.58
          });
        }
      }
    }

    // 2. Fill interior city blocks with secondary havelis, apartments & neem trees
    for (let gx = 450; gx < WORLD_WIDTH - 400; gx += 190) {
      for (let gy = 550; gy < WORLD_HEIGHT - 400; gy += 190) {
        if (gx < 3600 && gy < 2800) continue; // Northwest Aravalli hills
        if (gx > 4700 && gy < 1700) continue; // Northeast Amer valley hills
        const cx = gx + (rng() - 0.5) * 45;
        const cy = gy + (rng() - 0.5) * 45;
        const bw = 72 + rng() * 44;
        const bh = 72 + rng() * 44;
        if (!canPlace(cx, cy, Math.max(bw, bh) * 0.55)) continue;

        if (rng() > 0.72) {
          TREES.push({ x: cx, y: cy, r: 18 + rng() * 10 });
          continue;
        }

        const isPink = cx >= 3200 && cx <= 4850 && cy >= 3300 && cy <= 4050;
        const isModernHub = (cx > 2800 && cy > 6200) || (cy > 3800 && cy < 4400 && cx > 2500);
        BUILDINGS.push({
          x: cx - bw / 2,
          y: cy - bh / 2,
          w: bw,
          h: bh,
          angle: 0,
          isPinkCity: isPink,
          isModernHub,
          hasAwning: false,
          height3d: isPink ? 44 + rng() * 34 : isModernHub ? 75 + rng() * 110 : 44 + rng() * 58,
          hasChhatri: isPink && rng() > 0.65
        });
      }
    }

    // 3. Park Trees inside Central Park & Ram Niwas Garden
    for (let i = 0; i < 42; i++) {
      const a = rng() * Math.PI * 2;
      const r = 35 + rng() * 165;
      const tx = CENTRAL_PARK.x + Math.cos(a) * r;
      const ty = CENTRAL_PARK.y + Math.sin(a) * r;
      if (!isNearAnyRoad(tx, ty, 16)) TREES.push({ x: tx, y: ty, r: 18 + rng() * 10 });
    }
  })();

  global.JaipurMap = {
    WORLD_WIDTH,
    WORLD_HEIGHT,
    NODES,
    EDGES,
    LANDMARKS,
    ORDER_ITEMS,
    BUILDINGS,
    TREES,
    LAKE_CENTER,
    CENTRAL_PARK,
    JAWAHAR_CIRCLE,
    RAM_NIWAS,
    project,
    isNearAnyRoad,
    distToSegment,
    findRoadPath,
    nearestNode
  };
})(window);
