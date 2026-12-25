// Three.js 3D Jaipur World, Detailed Landmarks, Infrastructure, Vehicles & VFX
(function (global) {
  function buildTextures() {
    const tex = {};

    // 1. Asphalt Road Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#2d2b2a';
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 3200; i++) {
        const v = 35 + Math.floor(Math.random() * 24);
        g.fillStyle = `rgb(${v},${v - 1},${v - 2})`;
        g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
      }
      // Subtle tire wear tracks (horizontal along road length)
      g.fillStyle = 'rgba(20, 18, 18, 0.25)';
      g.fillRect(0, 52, 256, 32);
      g.fillRect(0, 172, 256, 32);
      // Edge white lines
      g.fillStyle = 'rgba(245, 240, 230, 0.78)';
      g.fillRect(0, 10, 256, 6);
      g.fillRect(0, 240, 256, 6);
      // Center dashed yellow divider
      g.fillStyle = '#f5c518';
      g.fillRect(16, 124, 92, 8);
      g.fillRect(144, 124, 92, 8);

      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.asphalt = t;
    }

    // 2. Pink City Facade Texture (Terracotta Geru + White Chuna Jharokha Arches)
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#cf6850';
      g.fillRect(0, 0, 256, 256);
      // Plaster grain
      for (let i = 0; i < 1600; i++) {
        g.fillStyle = Math.random() > 0.5 ? 'rgba(255,220,200,0.08)' : 'rgba(90,30,20,0.08)';
        g.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
      }
      // Horizontal sandstone cornice bands
      g.fillStyle = '#f6e3c5';
      g.fillRect(0, 6, 256, 6);
      g.fillRect(0, 88, 256, 5);
      g.fillRect(0, 172, 256, 6);

      // Arched Jharokha Windows (2 upper floors)
      [24, 106].forEach((rowY) => {
        for (let colX = 18; colX < 240; colX += 60) {
          // White border frame
          g.fillStyle = '#f6e3c5';
          g.fillRect(colX - 4, rowY - 4, 42, 54);
          // Dark arched window recess
          g.fillStyle = '#2b1a17';
          g.beginPath();
          g.arc(colX + 17, rowY + 14, 15, Math.PI, 0);
          g.lineTo(colX + 32, rowY + 46);
          g.lineTo(colX + 2, rowY + 46);
          g.closePath();
          g.fill();
          // Warm interior glow hint
          g.fillStyle = 'rgba(255, 195, 110, 0.35)';
          g.fillRect(colX + 6, rowY + 20, 22, 22);
        }
      });

      // Ground floor bazaar shutters / arches
      for (let colX = 16; colX < 240; colX += 60) {
        g.fillStyle = '#f6e3c5';
        g.fillRect(colX - 3, 186, 44, 68);
        g.fillStyle = '#3b251e';
        g.fillRect(colX + 2, 192, 34, 62);
        g.fillStyle = '#e76f51';
        g.fillRect(colX, 186, 38, 12);
      }

      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.pinkFacade = t;
    }

    // 3. Modern Glass & Sandstone Tower Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#3f4752';
      g.fillRect(0, 0, 256, 256);
      for (let y = 12; y < 244; y += 32) {
        for (let x = 10; x < 246; x += 30) {
          const lit = Math.random() > 0.62;
          g.fillStyle = lit ? '#ffd993' : '#264653';
          g.fillRect(x, y, 22, 22);
          g.strokeStyle = '#6c757d';
          g.lineWidth = 2;
          g.strokeRect(x, y, 22, 22);
        }
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.modern = t;
    }

    // 4. Sandstone / Aravalli Fort Masonry Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#c89b62';
      g.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 24) {
        const offset = (y / 24) % 2 === 0 ? 0 : 24;
        for (let x = -24; x < 256; x += 48) {
          const shade = (Math.random() - 0.5) * 18;
          g.fillStyle = `rgb(${200 + shade}, ${155 + shade}, ${98 + shade})`;
          g.fillRect(x + offset + 1, y + 1, 46, 22);
        }
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.sandstone = t;
    }

    // 5. Desert / Paver Ground Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#4a3d33';
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2400; i++) {
        g.fillStyle = Math.random() > 0.5 ? 'rgba(210,175,135,0.08)' : 'rgba(30,22,18,0.12)';
        g.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(60, 65);
      t.colorSpace = THREE.SRGBColorSpace;
      tex.ground = t;
    }

    return tex;
  }

  class World3D {
    constructor(canvas, MapRef) {
      this.canvas = canvas;
      this.MapRef = MapRef;

      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.06;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xe5b190);
      this.scene.fog = new THREE.FogExp2(0xe5b190, 0.00044);

      this.camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 4, 3400);
      this.camMode = 'chase'; // 'chase' | 'elevated'
      this.camPos = new THREE.Vector3(2700, 120, 1950);
      this.camLook = new THREE.Vector3(2700, 14, 1750);

      this.tex = buildTextures();
      this.metroTrains = [];
      this.gpsArrows = [];
      this.beaconGroup = null;
      this.beaconBeam = null;
      this.beaconRing = null;
      this.lakeMesh = null;

      this.dynamicGroup = new THREE.Group();
      this.scene.add(this.dynamicGroup);

      this.setupLightsAndSky();
      this.buildTerrainAndLakes();
      this.buildRoadsAndChaupars();
      this.buildPinkCityWallsAndGates();
      this.buildMetroCorridor();
      this.buildBuildingsAndTrees();
      this.buildLandmarks3D();
      this.buildTargetBeacon();
    }

    resize() {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    }

    setupLightsAndSky() {
      // Sky Dome Gradient
      const skyGeo = new THREE.SphereGeometry(2800, 24, 16);
      const skyMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color(0x4676a3) },
          midColor: { value: new THREE.Color(0xebaa84) },
          bottomColor: { value: new THREE.Color(0xf7cca6) }
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 bottomColor;
          varying vec3 vWorldPos;
          void main() {
            float h = normalize(vWorldPos).y;
            vec3 col = mix(bottomColor, midColor, smoothstep(-0.05, 0.22, h));
            col = mix(col, topColor, smoothstep(0.22, 0.72, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `
      });
      this.skyDome = new THREE.Mesh(skyGeo, skyMat);
      this.scene.add(this.skyDome);

      // Warm Golden Rajasthan Sun + Hemisphere Bounce
      const hemi = new THREE.HemisphereLight(0xfff1dc, 0x6b4736, 0.9);
      this.scene.add(hemi);

      this.sunLight = new THREE.DirectionalLight(0xffe7c2, 1.85);
      this.sunLight.position.set(3000, 620, 2200);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.width = 2048;
      this.sunLight.shadow.mapSize.height = 2048;
      this.sunLight.shadow.camera.near = 60;
      this.sunLight.shadow.camera.far = 1800;
      const d = 480;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);
      this.scene.add(this.sunLight.target);
    }

    buildTerrainAndLakes() {
      const { WORLD_WIDTH, WORLD_HEIGHT } = this.MapRef;

      // Main Terrain
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(WORLD_WIDTH + 2400, WORLD_HEIGHT + 2400),
        new THREE.MeshStandardMaterial({ map: this.tex.ground, roughness: 0.95 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(WORLD_WIDTH / 2, 0, WORLD_HEIGHT / 2);
      ground.receiveShadow = true;
      this.scene.add(ground);

      // Pink City Terracotta District Plinth
      const pinkBase = new THREE.Mesh(
        new THREE.BoxGeometry(1840, 0.3, 1080),
        new THREE.MeshStandardMaterial({ color: 0x5d352b, roughness: 0.9 })
      );
      pinkBase.position.set(2320, 0.15, 1770);
      pinkBase.receiveShadow = true;
      this.scene.add(pinkBase);

      // Aravalli Hills (Nahargarh NW Ridge & Amer NE Ridge)
      const hillMat = new THREE.MeshStandardMaterial({
        color: 0x6f5842,
        roughness: 0.92,
        flatShading: true
      });
      const hillSpecs = [
        [720, 520, 560, 290, 0.25],
        [450, 740, 420, 220, -0.2],
        [1020, 420, 380, 240, 0.4],
        [4420, 240, 480, 260, -0.3],
        [4120, 620, 320, 170, 0.2],
        [3780, 320, 360, 190, 0.1]
      ];
      hillSpecs.forEach(([hx, hz, rad, h, rot]) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 8), hillMat);
        cone.position.set(hx, h * 0.42, hz);
        cone.rotation.y = rot;
        cone.scale.set(1.25, 1, 0.85);
        cone.receiveShadow = true;
        cone.castShadow = true;
        this.scene.add(cone);
      });

      // Man Sagar Lake (Jal Mahal)
      const lakeGeo = new THREE.CircleGeometry(310, 40);
      const lakeMat = new THREE.MeshStandardMaterial({
        color: 0x1e6b8a,
        roughness: 0.15,
        metalness: 0.55
      });
      this.lakeMesh = new THREE.Mesh(lakeGeo, lakeMat);
      this.lakeMesh.rotation.x = -Math.PI / 2;
      this.lakeMesh.scale.set(1.08, 0.72, 1);
      this.lakeMesh.position.set(3650, 0.55, 780);
      this.lakeMesh.receiveShadow = true;
      this.scene.add(this.lakeMesh);

      // Lake embankment stone rim
      const rim = new THREE.Mesh(
        new THREE.RingGeometry(306, 322, 40),
        new THREE.MeshStandardMaterial({ color: 0xc99c62, roughness: 0.8 })
      );
      rim.rotation.x = -Math.PI / 2;
      rim.scale.set(1.08, 0.72, 1);
      rim.position.set(3650, 0.62, 780);
      this.scene.add(rim);

      // Ram Niwas Garden & Jawahar Circle Lawns
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x2f6f46, roughness: 0.9 });
      const ramNiwas = new THREE.Mesh(new THREE.BoxGeometry(460, 0.5, 410), lawnMat);
      ramNiwas.position.set(2700, 0.25, 2885);
      ramNiwas.receiveShadow = true;
      this.scene.add(ramNiwas);

      const jawahar = new THREE.Mesh(new THREE.CylinderGeometry(208, 214, 0.6, 36), lawnMat);
      jawahar.position.set(2850, 0.3, 4650);
      jawahar.receiveShadow = true;
      this.scene.add(jawahar);
    }

    buildRoadsAndChaupars() {
      const { NODES, EDGES } = this.MapRef;
      const sidewalkPinkMat = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.85 });
      const sidewalkCityMat = new THREE.MeshStandardMaterial({ color: 0x6b625b, roughness: 0.88 });
      const junctionAsphaltMat = new THREE.MeshStandardMaterial({ color: 0x2d2b2a, roughness: 0.9 });

      // Road segments
      for (const [a, b, , w, isPink] of EDGES) {
        const na = NODES[a];
        const nb = NODES[b];
        const dx = nb.x - na.x;
        const dz = nb.y - na.y;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);
        const mx = (na.x + nb.x) / 2;
        const mz = (na.y + nb.y) / 2;

        // Raised Sidewalk Curb
        const curb = new THREE.Mesh(
          new THREE.BoxGeometry(len + w * 0.4, 0.6, w + 22),
          isPink ? sidewalkPinkMat : sidewalkCityMat
        );
        curb.position.set(mx, 0.3, mz);
        curb.rotation.y = -angle;
        curb.receiveShadow = true;
        this.scene.add(curb);

        // Textured Asphalt Road Ribbon
        const roadTex = this.tex.asphalt.clone();
        roadTex.needsUpdate = true;
        roadTex.repeat.set(Math.max(1, Math.round(len / 95)), 1);

        const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.88 });
        const road = new THREE.Mesh(new THREE.PlaneGeometry(len, w), roadMat);
        road.rotation.x = -Math.PI / 2;
        road.rotation.z = -angle;
        road.position.set(mx, 0.68, mz);
        road.receiveShadow = true;
        this.scene.add(road);
      }

      // Smooth intersection pads
      for (const n of Object.values(NODES)) {
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(58, 58, 0.72, 24), junctionAsphaltMat);
        pad.position.set(n.x, 0.36, n.y);
        pad.receiveShadow = true;
        this.scene.add(pad);
      }

      // Iconic Jaipur Chaupars & Roundabout Fountains / Statues
      const roundabouts = ['chotiChaupar', 'badiChaupar', 'statueCircle', 'rambagh', 'patrikaGate'];
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.7 });
      const terraMat = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.75 });
      const waterMat = new THREE.MeshStandardMaterial({ color: 0x4cc9f0, roughness: 0.15, metalness: 0.4 });

      for (const id of roundabouts) {
        const n = NODES[id];
        const grp = new THREE.Group();
        grp.position.set(n.x, 0.7, n.y);

        const base = new THREE.Mesh(new THREE.CylinderGeometry(28, 31, 4, 16), terraMat);
        base.position.y = 2;
        base.castShadow = true;
        base.receiveShadow = true;
        grp.add(base);

        const basin = new THREE.Mesh(new THREE.CylinderGeometry(20, 22, 2.5, 16), waterMat);
        basin.position.y = 4.2;
        grp.add(basin);

        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(5, 7, 18, 12), stoneMat);
        pillar.position.y = 12;
        pillar.castShadow = true;
        grp.add(pillar);

        const finial = new THREE.Mesh(new THREE.SphereGeometry(5.5, 12, 10), new THREE.MeshStandardMaterial({ color: 0xf5c518, metalness: 0.6, roughness: 0.3 }));
        finial.position.y = 23;
        finial.castShadow = true;
        grp.add(finial);

        this.scene.add(grp);
      }

      // Instanced Streetlights along edges (safe outside road width)
      const lampPositions = [];
      for (const [a, b, , w] of EDGES) {
        const na = NODES[a];
        const nb = NODES[b];
        const dx = nb.x - na.x;
        const dz = nb.y - na.y;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);
        const nx = -dz / len;
        const nz = dx / len;
        const steps = Math.floor(len / 190);
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          const side = s % 2 === 0 ? 1 : -1;
          const lx = na.x + dx * t + nx * (w * 0.5 + 8) * side;
          const lz = na.y + dz * t + nz * (w * 0.5 + 8) * side;
          if (!this.MapRef.isNearAnyRoad(lx, lz, 4)) {
            lampPositions.push({ x: lx, z: lz, angle: angle + (side > 0 ? Math.PI / 2 : -Math.PI / 2) });
          }
        }
      }

      if (lampPositions.length > 0) {
        const poleGeo = new THREE.CylinderGeometry(1.2, 1.8, 36, 6);
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x222020, metalness: 0.5, roughness: 0.5 });
        const bulbGeo = new THREE.SphereGeometry(2.6, 8, 8);
        const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe29a });

        const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampPositions.length);
        const bulbInst = new THREE.InstancedMesh(bulbGeo, bulbMat, lampPositions.length);
        const dummy = new THREE.Object3D();

        lampPositions.forEach((lp, idx) => {
          dummy.position.set(lp.x, 18, lp.z);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          poleInst.setMatrixAt(idx, dummy.matrix);

          dummy.position.set(lp.x, 36.5, lp.z);
          dummy.updateMatrix();
          bulbInst.setMatrixAt(idx, dummy.matrix);
        });
        this.scene.add(poleInst);
        this.scene.add(bulbInst);
      }
    }

    buildPinkCityWallsAndGates() {
      const wallMat = new THREE.MeshStandardMaterial({
        map: this.tex.pinkFacade,
        color: 0xd96b52,
        roughness: 0.85
      });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.7 });

      // Monumental Pink City Gates spanning across actual roads!
      const gates = [
        { x: 1450, z: 1750, rotY: 0, label: 'CHANDPOLE' },
        { x: 1950, z: 2380, rotY: Math.PI / 2, label: 'AJMERI GATE' },
        { x: 2700, z: 2380, rotY: Math.PI / 2, label: 'SANGANERI GATE' },
        { x: 3000, z: 1280, rotY: Math.PI / 2, label: 'ZORAWAR GATE' },
        { x: 3200, z: 2020, rotY: Math.PI / 2, label: 'GHAT GATE' }
      ];

      gates.forEach((gt) => {
        const g = new THREE.Group();
        g.position.set(gt.x, 0, gt.z);
        g.rotation.y = gt.rotY;

        // Left & Right Bastion Towers (outside road width so rider drives right through!)
        [-68, 68].forEach((offsetZ) => {
          const tower = new THREE.Mesh(new THREE.BoxGeometry(28, 62, 28), wallMat);
          tower.position.set(0, 31, offsetZ);
          tower.castShadow = true;
          tower.receiveShadow = true;
          g.add(tower);

          const roof = new THREE.Mesh(new THREE.CylinderGeometry(10, 12, 12, 8), trimMat);
          roof.position.set(0, 68, offsetZ);
          g.add(roof);

          const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), wallMat);
          dome.position.set(0, 74, offsetZ);
          g.add(dome);
        });

        // High Overhead Arch Span (y = 44..62, completely clear for scooters/buses)
        const span = new THREE.Mesh(new THREE.BoxGeometry(24, 18, 136), wallMat);
        span.position.set(0, 53, 0);
        span.castShadow = true;
        g.add(span);

        const cornice = new THREE.Mesh(new THREE.BoxGeometry(28, 4, 144), trimMat);
        cornice.position.set(0, 63, 0);
        g.add(cornice);

        this.scene.add(g);
      });
    }

    buildMetroCorridor() {
      // Jaipur Metro Pink Line Viaduct running along Station -> Chandpole -> Choti Chaupar -> Badi Chaupar
      const route = [
        this.MapRef.NODES.station,
        this.MapRef.NODES.miWest,
        this.MapRef.NODES.sindhiCamp,
        this.MapRef.NODES.chandpole,
        this.MapRef.NODES.chotiChaupar,
        this.MapRef.NODES.tripolia,
        this.MapRef.NODES.badiChaupar
      ];
      const concreteMat = new THREE.MeshStandardMaterial({ color: 0xbcb8b1, roughness: 0.8 });
      const railMat = new THREE.MeshStandardMaterial({ color: 0xef476f, roughness: 0.6 });
      const metroY = 76;

      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i];
        const b = route[i + 1];
        const dx = b.x - a.x;
        const dz = b.y - a.y;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);

        // Viaduct Deck
        const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 5, 22), concreteMat);
        deck.position.set((a.x + b.x) / 2, metroY, (a.y + b.y) / 2);
        deck.rotation.y = -angle;
        deck.castShadow = true;
        this.scene.add(deck);

        // Pink Metro Stripe Trim
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(len, 2, 23.5), railMat);
        stripe.position.set((a.x + b.x) / 2, metroY + 1, (a.y + b.y) / 2);
        stripe.rotation.y = -angle;
        this.scene.add(stripe);

        // Pillars (placed outside road center on side or offset so traffic passes underneath)
        const pillarCount = Math.max(2, Math.floor(len / 240));
        const nx = -dz / len;
        const nz = dx / len;
        for (let p = 1; p < pillarCount; p++) {
          const t = p / pillarCount;
          const px = a.x + dx * t + nx * 62;
          const pz = a.y + dz * t + nz * 62;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.5, metroY, 10), concreteMat);
          col.position.set(px, metroY / 2, pz);
          col.castShadow = true;
          this.scene.add(col);

          // Cantilever arm reaching over to viaduct
          const arm = new THREE.Mesh(new THREE.BoxGeometry(8, 4.5, 68), concreteMat);
          arm.position.set(a.x + dx * t + nx * 31, metroY - 3.5, a.y + dz * t + nz * 31);
          arm.rotation.y = -angle;
          this.scene.add(arm);
        }
      }

      // Animated 3D Jaipur Metro Train
      const trainGroup = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fa, metalness: 0.45, roughness: 0.25 });
      const winMat = new THREE.MeshStandardMaterial({ color: 0x1d3557, roughness: 0.2 });
      const pinkBandMat = new THREE.MeshStandardMaterial({ color: 0xe63973, roughness: 0.4 });
      for (let c = -1.5; c <= 1.5; c += 1) {
        const car = new THREE.Mesh(new THREE.BoxGeometry(44, 12, 13), bodyMat);
        car.position.set(c * 48, metroY + 9, 0);
        car.castShadow = true;
        trainGroup.add(car);

        const win = new THREE.Mesh(new THREE.BoxGeometry(38, 4.5, 13.4), winMat);
        win.position.set(c * 48, metroY + 10.5, 0);
        trainGroup.add(win);

        const band = new THREE.Mesh(new THREE.BoxGeometry(44.2, 2.2, 13.5), pinkBandMat);
        band.position.set(c * 48, metroY + 5.5, 0);
        trainGroup.add(band);
      }
      this.scene.add(trainGroup);
      this.metroTrains.push({ group: trainGroup, route, progress: 0, dir: 1 });
    }

    buildBuildingsAndTrees() {
      const { BUILDINGS, TREES } = this.MapRef;
      const pinkMat = new THREE.MeshStandardMaterial({ map: this.tex.pinkFacade, roughness: 0.85 });
      const modernMat = new THREE.MeshStandardMaterial({ map: this.tex.modern, roughness: 0.5, metalness: 0.2 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.75 });
      const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.9 });

      const pinkList = BUILDINGS.filter((b) => b.isPinkCity);
      const modList = BUILDINGS.filter((b) => !b.isPinkCity);

      const buildBatch = (list, mat, isPink) => {
        if (list.length === 0) return;
        const unitBox = new THREE.BoxGeometry(1, 1, 1);
        const inst = new THREE.InstancedMesh(unitBox, mat, list.length);
        inst.castShadow = true;
        inst.receiveShadow = true;

        const capGeo = new THREE.BoxGeometry(1, 1, 1);
        const capInst = new THREE.InstancedMesh(capGeo, isPink ? trimMat : darkRoofMat, list.length);
        capInst.receiveShadow = true;

        const dummy = new THREE.Object3D();
        const chhatris = [];

        list.forEach((b, idx) => {
          const cx = b.x + b.w / 2;
          const cz = b.y + b.h / 2;
          const h = b.height3d || 56;

          dummy.position.set(cx, h / 2, cz);
          dummy.scale.set(b.w, h, b.h);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);

          // Cornice / parapet cap
          dummy.position.set(cx, h + 1.5, cz);
          dummy.scale.set(b.w + 4, 3, b.h + 4);
          dummy.updateMatrix();
          capInst.setMatrixAt(idx, dummy.matrix);

          if (b.hasChhatri) {
            chhatris.push({ x: cx, y: h + 3, z: cz });
          }
        });
        this.scene.add(inst);
        this.scene.add(capInst);

        // Rooftop Chhatri Domes for authentic Pink City skyline
        if (chhatris.length > 0) {
          const domeGeo = new THREE.SphereGeometry(8, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2);
          const domeMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.65 });
          const domeInst = new THREE.InstancedMesh(domeGeo, domeMat, chhatris.length);
          chhatris.forEach((ch, i) => {
            dummy.position.set(ch.x, ch.y, ch.z);
            dummy.scale.set(1, 1.15, 1);
            dummy.updateMatrix();
            domeInst.setMatrixAt(i, dummy.matrix);
          });
          this.scene.add(domeInst);
        }
      };

      buildBatch(pinkList, pinkMat, true);
      buildBatch(modList, modernMat, false);

      // Instanced 3D Trees
      if (TREES.length > 0) {
        const trunkGeo = new THREE.CylinderGeometry(2.2, 3.2, 18, 6);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
        const crownGeo = new THREE.IcosahedronGeometry(14, 1);
        const crownMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.85, flatShading: true });

        const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, TREES.length);
        const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, TREES.length);
        crownInst.castShadow = true;
        crownInst.receiveShadow = true;

        const dummy = new THREE.Object3D();
        TREES.forEach((t, idx) => {
          const scale = (t.r || 18) / 16;
          dummy.position.set(t.x, 9 * scale, t.y);
          dummy.scale.set(scale, scale, scale);
          dummy.updateMatrix();
          trunkInst.setMatrixAt(idx, dummy.matrix);

          dummy.position.set(t.x, 24 * scale, t.y);
          dummy.scale.set(scale * 1.1, scale, scale * 1.1);
          dummy.updateMatrix();
          crownInst.setMatrixAt(idx, dummy.matrix);
        });
        this.scene.add(trunkInst);
        this.scene.add(crownInst);
      }
    }

    buildLandmarks3D() {
      const terraMat = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.78 });
      const stoneMat = new THREE.MeshStandardMaterial({ map: this.tex.sandstone, roughness: 0.8 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.7 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c518, metalness: 0.65, roughness: 0.28 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x3a86ff, metalness: 0.7, roughness: 0.15 });
      const marbleMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.35 });

      for (const lm of this.MapRef.LANDMARKS) {
        const g = new THREE.Group();
        g.position.set(lm.x, 0, lm.y);

        if (lm.type === 'hawamahal') {
          // 5-Storey Pyramidal Honeycomb Hawa Mahal
          for (let tier = 0; tier < 5; tier++) {
            const w = 138 - tier * 20;
            const d = 56 - tier * 6;
            const h = 22;
            const y = 11 + tier * 21;
            const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), terraMat);
            body.position.y = y;
            body.castShadow = true;
            body.receiveShadow = true;
            g.add(body);

            const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 4, 2.5, d + 4), trimMat);
            ledge.position.y = y + h / 2;
            g.add(ledge);

            // Jharokha bay windows along front facade
            const count = Math.max(2, 6 - tier);
            for (let j = 0; j < count; j++) {
              const jx = -w * 0.38 + (count > 1 ? (j / (count - 1)) * (w * 0.76) : w * 0.38);
              const bay = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, h * 0.75, 6), trimMat);
              bay.position.set(jx, y, d / 2 + 2.5);
              g.add(bay);
              const bayCap = new THREE.Mesh(new THREE.SphereGeometry(5.2, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
              bayCap.position.set(jx, y + h * 0.38, d / 2 + 2.5);
              g.add(bayCap);
            }
          }
          // Top Chhatri Crown
          const topDome = new THREE.Mesh(new THREE.SphereGeometry(12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
          topDome.position.y = 118;
          g.add(topDome);
        } else if (lm.type === 'palace_lake') {
          // Jal Mahal Floating Palace in Man Sagar Lake
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(108, 12, 108), stoneMat);
          plinth.position.y = 6;
          g.add(plinth);
          const main = new THREE.Mesh(new THREE.BoxGeometry(88, 38, 88), terraMat);
          main.position.y = 31;
          main.castShadow = true;
          g.add(main);
          const topPav = new THREE.Mesh(new THREE.BoxGeometry(36, 20, 36), trimMat);
          topPav.position.y = 60;
          g.add(topPav);
          const centralDome = new THREE.Mesh(new THREE.SphereGeometry(14, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
          centralDome.position.y = 70;
          g.add(centralDome);
          // 4 Corner Chhatris
          [[-34, -34], [34, -34], [-34, 34], [34, 34]].forEach(([cx, cz]) => {
            const ch = new THREE.Mesh(new THREE.SphereGeometry(10, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), trimMat);
            ch.position.set(cx, 54, cz);
            g.add(ch);
          });
        } else if (lm.type === 'fort') {
          // Amer Fort / Nahargarh Fort Ramparts & Bastions
          const base = new THREE.Mesh(new THREE.BoxGeometry(176, 56, 112), stoneMat);
          base.position.y = 28;
          base.castShadow = true;
          base.receiveShadow = true;
          g.add(base);
          const upper = new THREE.Mesh(new THREE.BoxGeometry(110, 34, 72), trimMat);
          upper.position.y = 73;
          upper.castShadow = true;
          g.add(upper);
          [[-86, -54], [86, -54], [-86, 54], [86, 54]].forEach(([bx, bz]) => {
            const bastion = new THREE.Mesh(new THREE.CylinderGeometry(18, 22, 66, 12), stoneMat);
            bastion.position.set(bx, 33, bz);
            bastion.castShadow = true;
            g.add(bastion);
            const cap = new THREE.Mesh(new THREE.SphereGeometry(14, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
            cap.position.set(bx, 66, bz);
            g.add(cap);
          });
        } else if (lm.type === 'palace') {
          // City Palace & Chandra Mahal + Samrat Yantra Sundial
          const courtyard = new THREE.Mesh(new THREE.BoxGeometry(156, 36, 112), terraMat);
          courtyard.position.y = 18;
          courtyard.castShadow = true;
          g.add(courtyard);
          const chandraMahal = new THREE.Mesh(new THREE.BoxGeometry(64, 92, 54), trimMat);
          chandraMahal.position.set(-22, 46, 0);
          chandraMahal.castShadow = true;
          g.add(chandraMahal);
          const spire = new THREE.Mesh(new THREE.ConeGeometry(16, 26, 8), goldMat);
          spire.position.set(-22, 104, 0);
          g.add(spire);
          // Jantar Mantar Samrat Yantra Gnomon Triangle
          const gnomon = new THREE.Mesh(new THREE.ConeGeometry(22, 54, 4), stoneMat);
          gnomon.position.set(52, 27, 40);
          gnomon.rotation.y = Math.PI / 4;
          g.add(gnomon);
        } else if (lm.type === 'museum') {
          // Albert Hall Museum Indo-Saracenic Domes
          const hall = new THREE.Mesh(new THREE.BoxGeometry(172, 42, 92), stoneMat);
          hall.position.y = 21;
          hall.castShadow = true;
          g.add(hall);
          [-56, 0, 56].forEach((dx, i) => {
            const r = i === 1 ? 26 : 16;
            const drum = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, 16, 14), trimMat);
            drum.position.set(dx, 50, 0);
            g.add(drum);
            const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
            dome.position.set(dx, 58, 0);
            dome.castShadow = true;
            g.add(dome);
          });
        } else if (lm.type === 'temple') {
          // Birla Mandir White Marble Temple
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(132, 14, 96), marbleMat);
          plinth.position.y = 7;
          g.add(plinth);
          const body = new THREE.Mesh(new THREE.BoxGeometry(108, 36, 74), marbleMat);
          body.position.y = 32;
          body.castShadow = true;
          g.add(body);
          [[-32, 54], [0, 82], [32, 54]].forEach(([sx, sh]) => {
            const shikhara = new THREE.Mesh(new THREE.ConeGeometry(16, sh, 12), marbleMat);
            shikhara.position.set(sx, 50 + sh / 2, 0);
            shikhara.castShadow = true;
            g.add(shikhara);
            const kalash = new THREE.Mesh(new THREE.SphereGeometry(3.5, 8, 8), goldMat);
            kalash.position.set(sx, 50 + sh + 3, 0);
            g.add(kalash);
          });
        } else if (lm.type === 'patrika') {
          // Patrika Gate Rainbow 9-Arch Gateway
          const rainbow = [0xe63946, 0xf4a261, 0xf5c518, 0x2a9d8f, 0x4cc9f0, 0x9d4edd];
          for (let i = 0; i < 6; i++) {
            const pillar = new THREE.Mesh(
              new THREE.BoxGeometry(16, 56, 28),
              new THREE.MeshStandardMaterial({ color: rainbow[i], roughness: 0.6 })
            );
            pillar.position.set(-60 + i * 24, 28, 0);
            pillar.castShadow = true;
            g.add(pillar);
          }
          const crown = new THREE.Mesh(new THREE.BoxGeometry(148, 12, 32), trimMat);
          crown.position.y = 60;
          g.add(crown);
        } else if (lm.type === 'mall') {
          // WTP & Gaurav Tower Futuristic Twin Glass Towers
          [-32, 32].forEach((tx, idx) => {
            const tower = new THREE.Mesh(new THREE.BoxGeometry(46, 138 + idx * 18, 46), glassMat);
            tower.position.set(tx, (138 + idx * 18) / 2, 0);
            tower.rotation.z = idx === 0 ? 0.08 : -0.08;
            tower.castShadow = true;
            g.add(tower);
          });
          const bridge = new THREE.Mesh(new THREE.BoxGeometry(66, 14, 24), trimMat);
          bridge.position.y = 86;
          g.add(bridge);
        } else if (lm.type === 'cinema') {
          // Raj Mandir Art Deco Pink Meringue Cinema
          const main = new THREE.Mesh(new THREE.BoxGeometry(118, 62, 82), new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.6 }));
          main.position.y = 31;
          main.castShadow = true;
          g.add(main);
          const marquee = new THREE.Mesh(new THREE.BoxGeometry(88, 14, 16), goldMat);
          marquee.position.set(0, 22, 46);
          g.add(marquee);
        } else if (lm.type === 'airport') {
          // Jaipur Airport Terminal & ATC Tower
          const term = new THREE.Mesh(new THREE.BoxGeometry(156, 36, 76), marbleMat);
          term.position.y = 18;
          term.castShadow = true;
          g.add(term);
          const atc = new THREE.Mesh(new THREE.CylinderGeometry(8, 11, 118, 12), glassMat);
          atc.position.set(66, 59, -30);
          atc.castShadow = true;
          g.add(atc);
          const pod = new THREE.Mesh(new THREE.CylinderGeometry(18, 14, 14, 12), glassMat);
          pod.position.set(66, 122, -30);
          g.add(pod);
        } else if (lm.type !== 'chaupar' && lm.type !== 'circle') {
          // Detailed Jaipur Bazaar Shop / Station / Hub
          const h = lm.type === 'station' ? 68 : 54;
          const mat = lm.type === 'shop' ? terraMat : stoneMat;
          const bldg = new THREE.Mesh(new THREE.BoxGeometry(102, h, 72), mat);
          bldg.position.y = h / 2;
          bldg.castShadow = true;
          bldg.receiveShadow = true;
          g.add(bldg);

          const awning = new THREE.Mesh(new THREE.BoxGeometry(92, 6, 16), new THREE.MeshStandardMaterial({ color: lm.color || '#f5c518', roughness: 0.6 }));
          awning.position.set(0, 18, 40);
          g.add(awning);

          const roof = new THREE.Mesh(new THREE.BoxGeometry(108, 4, 78), trimMat);
          roof.position.y = h + 2;
          g.add(roof);
        }

        // Floating 3D Landmark Name Signpost (Canvas Texture Sprite)
        const signTex = this.createLandmarkLabelTexture(lm.name, lm.desc);
        const spriteMat = new THREE.SpriteMaterial({ map: signTex, transparent: true, depthTest: true });
        const sprite = new THREE.Sprite(spriteMat);
        const isRoadCircle = lm.type === 'chaupar' || lm.type === 'circle';
        const spriteY = lm.type === 'mall' ? 185 : lm.type === 'airport' ? 158 : lm.type === 'hawamahal' ? 148 : isRoadCircle ? 52 : 104;
        sprite.position.set(isRoadCircle ? -46 : 0, spriteY, isRoadCircle ? 42 : 0);
        sprite.scale.set(isRoadCircle ? 72 : 96, isRoadCircle ? 20 : 26, 1);
        g.add(sprite);

        this.scene.add(g);
      }
    }

    createLandmarkLabelTexture(name, desc) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 140;
      const g = c.getContext('2d');
      g.fillStyle = 'rgba(22, 18, 16, 0.86)';
      g.beginPath();
      g.roundRect(16, 16, 480, 108, 24);
      g.fill();
      g.strokeStyle = '#d96b52';
      g.lineWidth = 5;
      g.stroke();

      g.fillStyle = '#fff8f0';
      g.font = '800 34px Outfit, sans-serif';
      g.textAlign = 'center';
      g.fillText(name, 256, 66);

      g.fillStyle = '#f5c518';
      g.font = '600 22px Outfit, sans-serif';
      g.fillText(desc || 'Jaipur Landmark', 256, 102);

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }

    buildTargetBeacon() {
      this.beaconGroup = new THREE.Group();
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xf4a261,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      this.beaconBeam = new THREE.Mesh(new THREE.CylinderGeometry(16, 36, 420, 18, 1, true), beamMat);
      this.beaconBeam.position.y = 210;
      this.beaconGroup.add(this.beaconBeam);

      const ringMat = new THREE.MeshBasicMaterial({ color: 0xf4a261, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
      this.beaconRing = new THREE.Mesh(new THREE.RingGeometry(42, 54, 32), ringMat);
      this.beaconRing.rotation.x = -Math.PI / 2;
      this.beaconRing.position.y = 1.6;
      this.beaconGroup.add(this.beaconRing);

      this.beaconGroup.visible = false;
      this.scene.add(this.beaconGroup);
    }

    updateGpsPath(gpsPath, activeTarget) {
      // Remove previous arrows
      for (const a of this.gpsArrows) {
        this.scene.remove(a);
      }
      this.gpsArrows = [];
      if (!gpsPath || gpsPath.length === 0 || !activeTarget) {
        if (this.beaconGroup) this.beaconGroup.visible = false;
        return;
      }

      const color = activeTarget.mode === 'pickup' ? 0xf4a261 : 0x2a9d8f;
      if (this.beaconGroup) {
        this.beaconGroup.visible = true;
        this.beaconGroup.position.set(activeTarget.x, 0, activeTarget.y);
        this.beaconBeam.material.color.setHex(color);
        this.beaconRing.material.color.setHex(color);
      }

      const pts = [...gpsPath, { x: activeTarget.x, y: activeTarget.y }];
      const arrowGeo = new THREE.ConeGeometry(8, 18, 3);
      arrowGeo.rotateX(Math.PI / 2);
      const arrowMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });

      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const dx = p2.x - p1.x;
        const dz = p2.y - p1.y;
        const dist = Math.hypot(dx, dz);
        if (dist < 20) continue;
        const ang = Math.atan2(dz, dx);
        const steps = Math.max(1, Math.floor(dist / 95));
        for (let s = 0; s < steps; s++) {
          const t = (s + 0.5) / steps;
          const m = new THREE.Mesh(arrowGeo, arrowMat);
          m.position.set(p1.x + dx * t, 3.8, p1.y + dz * t);
          m.rotation.y = -ang + Math.PI / 2;
          this.scene.add(m);
          this.gpsArrows.push(m);
        }
      }
    }

    // Create 3D Scooter & Rider Mesh (facing +X)
    createPlayerMesh(cfg) {
      const root = new THREE.Group();
      const bodyGrp = new THREE.Group();
      root.add(bodyGrp);

      const brandColor = new THREE.Color(cfg.color);
      const bodyMat = new THREE.MeshStandardMaterial({ color: brandColor, roughness: 0.35, metalness: 0.25 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1817, roughness: 0.7 });
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0xd0d0d0, metalness: 0.7, roughness: 0.3 });

      // Front & Rear Wheels
      const wheelGeo = new THREE.CylinderGeometry(5.5, 5.5, 3.8, 14);
      wheelGeo.rotateX(Math.PI / 2);
      const rearW = new THREE.Mesh(wheelGeo, tireMat);
      rearW.position.set(-11, 5.5, 0);
      rearW.castShadow = true;
      bodyGrp.add(rearW);

      const frontW = new THREE.Mesh(wheelGeo, tireMat);
      frontW.position.set(12, 5.5, 0);
      frontW.castShadow = true;
      bodyGrp.add(frontW);

      // Chassis / Floorboard / Fairing
      const deck = new THREE.Mesh(new THREE.BoxGeometry(24, 5, 9), bodyMat);
      deck.position.set(0, 8, 0);
      deck.castShadow = true;
      bodyGrp.add(deck);

      const frontApron = new THREE.Mesh(new THREE.BoxGeometry(7, 13, 8.5), bodyMat);
      frontApron.position.set(10, 14, 0);
      frontApron.rotation.z = 0.2;
      frontApron.castShadow = true;
      bodyGrp.add(frontApron);

      // Headlight
      const headlight = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff8c8 }));
      headlight.position.set(14.5, 16, 0);
      bodyGrp.add(headlight);

      // Handlebars
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 14, 8), metalMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(9, 20.5, 0);
      bodyGrp.add(bar);

      // Insulated Delivery Bag on Rear Rack
      const bag = new THREE.Mesh(new THREE.BoxGeometry(11, 12, 11), bodyMat);
      bag.position.set(-11, 17, 0);
      bag.castShadow = true;
      bodyGrp.add(bag);

      const bagAccent = new THREE.Mesh(new THREE.BoxGeometry(11.4, 3, 11.4), darkMat);
      bagAccent.position.set(-11, 21, 0);
      bodyGrp.add(bagAccent);

      // Rider Torso & Helmet
      const torso = new THREE.Mesh(new THREE.BoxGeometry(7, 11, 8), bodyMat);
      torso.position.set(0, 18, 0);
      torso.rotation.z = -0.18;
      torso.castShadow = true;
      bodyGrp.add(torso);

      const helmet = new THREE.Mesh(new THREE.SphereGeometry(4.4, 12, 10), darkMat);
      helmet.position.set(2, 26.5, 0);
      helmet.castShadow = true;
      bodyGrp.add(helmet);

      const visor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.5, 5.6), new THREE.MeshStandardMaterial({ color: 0x4cc9f0, metalness: 0.8, roughness: 0.1 }));
      visor.position.set(5, 26.5, 0);
      bodyGrp.add(visor);

      // Kesari Shield Aura
      const shieldMesh = new THREE.Mesh(
        new THREE.SphereGeometry(24, 18, 14),
        new THREE.MeshBasicMaterial({ color: 0xf5c518, wireframe: true, transparent: true, opacity: 0.55 })
      );
      shieldMesh.position.y = 14;
      shieldMesh.visible = false;
      root.add(shieldMesh);

      // Nitro Flame Cone
      const flameMesh = new THREE.Mesh(
        new THREE.ConeGeometry(4, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.9 })
      );
      flameMesh.rotation.z = Math.PI / 2;
      flameMesh.position.set(-22, 8, 0);
      flameMesh.visible = false;
      bodyGrp.add(flameMesh);

      this.dynamicGroup.add(root);
      return { root, bodyGrp, rearW, frontW, shieldMesh, flameMesh };
    }

    createTrafficMesh(type, customColor) {
      const g = new THREE.Group();
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });

      if (type === 'auto') {
        const greenMat = new THREE.MeshStandardMaterial({ color: 0x2a9d8f, roughness: 0.5 });
        const yellowMat = new THREE.MeshStandardMaterial({ color: 0xf5c518, roughness: 0.4 });
        const darkMat = new THREE.MeshStandardMaterial({ color: 0x1d1d1d, roughness: 0.8 });

        const lower = new THREE.Mesh(new THREE.BoxGeometry(30, 10, 18), greenMat);
        lower.position.y = 8;
        lower.castShadow = true;
        g.add(lower);

        const canopy = new THREE.Mesh(new THREE.BoxGeometry(24, 11, 17), yellowMat);
        canopy.position.set(-2, 18, 0);
        canopy.castShadow = true;
        g.add(canopy);

        const wind = new THREE.Mesh(new THREE.BoxGeometry(2, 8, 14), darkMat);
        wind.position.set(11, 16, 0);
        g.add(wind);

        [[-10, -8], [-10, 8], [11, 0]].forEach(([wx, wz]) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 3, 10), tireMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(wx, 4, wz);
          g.add(w);
        });
      } else if (type === 'bus') {
        const redMat = new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.45 });
        const creamMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.5 });
        const winMat = new THREE.MeshStandardMaterial({ color: 0x1d3557, roughness: 0.2 });

        const body = new THREE.Mesh(new THREE.BoxGeometry(58, 24, 24), redMat);
        body.position.y = 16;
        body.castShadow = true;
        g.add(body);

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(58.5, 8, 24.4), creamMat);
        stripe.position.y = 14;
        g.add(stripe);

        const win = new THREE.Mesh(new THREE.BoxGeometry(54, 8, 24.6), winMat);
        win.position.y = 22;
        g.add(win);

        [[-18, -11], [-18, 11], [18, -11], [18, 11]].forEach(([wx, wz]) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 4, 12), tireMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(wx, 5.5, wz);
          g.add(w);
        });
      } else if (type === 'suv') {
        const suvMat = new THREE.MeshStandardMaterial({ color: 0x2b2d42, roughness: 0.3, metalness: 0.4 });
        const cabinMat = new THREE.MeshStandardMaterial({ color: 0x1c2541, roughness: 0.2 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(42, 11, 20), suvMat);
        body.position.y = 9;
        body.castShadow = true;
        g.add(body);

        const cabin = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 18), cabinMat);
        cabin.position.set(-4, 18.5, 0);
        cabin.castShadow = true;
        g.add(cabin);

        [[-13, -9.5], [-13, 9.5], [13, -9.5], [13, 9.5]].forEach(([wx, wz]) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 3.5, 10), tireMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(wx, 4.8, wz);
          g.add(w);
        });
      } else if (type === 'rival') {
        const rMat = new THREE.MeshStandardMaterial({ color: customColor || '#e63946', roughness: 0.4 });
        const bike = new THREE.Mesh(new THREE.BoxGeometry(24, 8, 8), rMat);
        bike.position.y = 7;
        bike.castShadow = true;
        g.add(bike);
        const box = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), rMat);
        box.position.set(-9, 15, 0);
        g.add(box);
        const head = new THREE.Mesh(new THREE.SphereGeometry(4, 8, 8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
        head.position.set(2, 21, 0);
        g.add(head);
      } else {
        // Stray Cow in Pink City
        const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.85 });
        const spotMat = new THREE.MeshStandardMaterial({ color: 0x493829, roughness: 0.9 });
        const hornMat = new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.6 });

        const torso = new THREE.Mesh(new THREE.BoxGeometry(22, 11, 11), whiteMat);
        torso.position.y = 11;
        torso.castShadow = true;
        g.add(torso);

        const spot = new THREE.Mesh(new THREE.BoxGeometry(10, 11.4, 11.4), spotMat);
        spot.position.set(-2, 11, 0);
        g.add(spot);

        const head = new THREE.Mesh(new THREE.BoxGeometry(9, 8, 8), whiteMat);
        head.position.set(13, 14, 0);
        g.add(head);

        [-3.5, 3.5].forEach((hz) => {
          const horn = new THREE.Mesh(new THREE.ConeGeometry(1.4, 5, 6), hornMat);
          horn.position.set(14, 19.5, hz);
          g.add(horn);
        });
        [[-7, -3.5], [-7, 3.5], [7, -3.5], [7, 3.5]].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.3, 8, 6), whiteMat);
          leg.position.set(lx, 4, lz);
          g.add(leg);
        });
      }

      this.dynamicGroup.add(g);
      return g;
    }

    createPickupMesh(kind) {
      const colors = { chappal: 0xf5c518, bomb: 0x2a9d8f, chai: 0xf4a261, repair: 0x5eead4, kesari: 0xff9f1c };
      const g = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.OctahedronGeometry(10, 0),
        new THREE.MeshStandardMaterial({
          color: colors[kind] || 0xf5c518,
          emissive: colors[kind] || 0xf5c518,
          emissiveIntensity: 0.35,
          roughness: 0.25
        })
      );
      box.position.y = 16;
      box.castShadow = true;
      g.add(box);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(12, 15, 20),
        new THREE.MeshBasicMaterial({ color: colors[kind] || 0xf5c518, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 1.2;
      g.add(ring);

      this.dynamicGroup.add(g);
      return g;
    }

    createChappalMesh() {
      const g = new THREE.Group();
      const sole = new THREE.Mesh(new THREE.BoxGeometry(14, 2.5, 6.5), new THREE.MeshStandardMaterial({ color: 0x4cc9f0, roughness: 0.6 }));
      const strap = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.8, 6, 12, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf5c518 }));
      strap.position.set(1.5, 1.5, 0);
      strap.rotation.y = Math.PI / 2;
      g.add(sole, strap);
      this.dynamicGroup.add(g);
      return g;
    }

    createBombMesh() {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 13, 10), new THREE.MeshStandardMaterial({ color: 0x2a9d8f, roughness: 0.5 }));
      body.position.y = 6.5;
      const spark = new THREE.Mesh(new THREE.SphereGeometry(3, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff9f1c }));
      spark.position.y = 14.5;
      g.add(body, spark);
      this.dynamicGroup.add(g);
      return g;
    }

    createHornRingMesh() {
      const mesh = new THREE.Mesh(
        new THREE.RingGeometry(14, 22, 32),
        new THREE.MeshBasicMaterial({ color: 0xf5c518, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 2.5;
      this.dynamicGroup.add(mesh);
      return mesh;
    }

    createParticleMesh(color) {
      const mesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(4, 0),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 })
      );
      this.dynamicGroup.add(mesh);
      return mesh;
    }

    removeMesh(mesh) {
      if (mesh && mesh.parent) mesh.parent.remove(mesh);
    }

    toggleCameraMode() {
      this.camMode = this.camMode === 'chase' ? 'elevated' : 'chase';
      return this.camMode;
    }

    updateAndRender(dt, time, player, shakeMag, shakeTimer) {
      // Animate Man Sagar Lake ripples
      if (this.lakeMesh) {
        this.lakeMesh.position.y = 0.55 + Math.sin(time * 2.2) * 0.15;
      }

      // Animate Target Beacon
      if (this.beaconGroup && this.beaconGroup.visible) {
        const s = 1 + Math.sin(time * 5) * 0.14;
        this.beaconRing.scale.set(s, s, 1);
        this.beaconBeam.rotation.y = time * 1.4;
      }

      // Animate GPS Chevrons
      for (let i = 0; i < this.gpsArrows.length; i++) {
        this.gpsArrows[i].position.y = 3.8 + Math.sin(time * 6 - i * 0.6) * 1.4;
      }

      // Animate Jaipur Metro Train along viaduct
      for (const tr of this.metroTrains) {
        tr.progress += dt * 0.08 * tr.dir;
        if (tr.progress >= 1) { tr.progress = 1; tr.dir = -1; }
        if (tr.progress <= 0) { tr.progress = 0; tr.dir = 1; }
        const segTotal = tr.route.length - 1;
        const scaled = tr.progress * segTotal;
        const idx = Math.min(segTotal - 1, Math.floor(scaled));
        const frac = scaled - idx;
        const a = tr.route[idx];
        const b = tr.route[idx + 1];
        tr.group.position.set(a.x + (b.x - a.x) * frac, 0, a.y + (b.y - a.y) * frac);
        tr.group.rotation.y = -Math.atan2(b.y - a.y, b.x - a.x);
      }

      // Follow camera & sun shadow frustum
      if (player) {
        const fwdX = Math.cos(player.angle);
        const fwdZ = Math.sin(player.angle);
        const speedRatio = Math.min(1.4, Math.abs(player.speed) / player.cfg.maxSpeed);

        let desiredPos;
        let desiredLook;
        if (this.camMode === 'chase') {
          const distBack = 148 + speedRatio * 34;
          const height = 74 + speedRatio * 14;
          desiredPos = new THREE.Vector3(
            player.x - fwdX * distBack,
            height,
            player.y - fwdZ * distBack
          );
          desiredLook = new THREE.Vector3(
            player.x + fwdX * 72,
            18,
            player.y + fwdZ * 72
          );
        } else {
          desiredPos = new THREE.Vector3(player.x - 90, 330, player.y + 150);
          desiredLook = new THREE.Vector3(player.x + fwdX * 30, 12, player.y + fwdZ * 30);
        }

        const smooth = Math.min(1, 7.5 * dt);
        this.camPos.lerp(desiredPos, smooth);
        this.camLook.lerp(desiredLook, Math.min(1, 10 * dt));

        this.camera.position.copy(this.camPos);
        if (shakeTimer > 0) {
          this.camera.position.x += (Math.random() - 0.5) * shakeMag * 1.4;
          this.camera.position.y += (Math.random() - 0.5) * shakeMag * 1.0;
          this.camera.position.z += (Math.random() - 0.5) * shakeMag * 1.4;
        }
        this.camera.lookAt(this.camLook);

        // Snap directional shadow target to texel grid to prevent shadow flicker
        const snap = 8;
        const sx = Math.round(player.x / snap) * snap;
        const sz = Math.round(player.y / snap) * snap;
        this.sunLight.position.set(sx + 240, 520, sz + 180);
        this.sunLight.target.position.set(sx, 0, sz);
        this.sunLight.target.updateMatrixWorld();

        this.skyDome.position.set(player.x, 0, player.y);
      } else {
        // Menu Camera slowly orbiting Hawa Mahal & Badi Chaupar
        const orbitAngle = time * 0.14;
        this.camera.position.set(2700 + Math.cos(orbitAngle) * 320, 145, 1620 + Math.sin(orbitAngle) * 320);
        this.camera.lookAt(2740, 42, 1600);
        this.skyDome.position.set(2700, 0, 1620);
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  global.World3D = World3D;
})(window);
