// High-Graphics Three.js 3D Jaipur World, Accurate Monuments, Bazaars, Metro, Traffic & VFX
(function (global) {
  function buildTextures() {
    const tex = {};

    // 1. Crisp Asphalt Road Texture (Horizontal along road length)
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#2b2d30';
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 3600; i++) {
        const v = 36 + Math.floor(Math.random() * 20);
        g.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
        g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
      }
      g.fillStyle = 'rgba(18, 19, 22, 0.25)';
      g.fillRect(0, 46, 256, 36);
      g.fillRect(0, 174, 256, 36);
      g.fillStyle = 'rgba(255, 255, 255, 0.85)';
      g.fillRect(0, 8, 256, 5);
      g.fillRect(0, 243, 256, 5);
      g.fillStyle = '#f5c518';
      g.fillRect(14, 124, 96, 8);
      g.fillRect(146, 124, 96, 8);

      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.asphalt = t;
    }

    // 2. Pink City Geru Terracotta & White Chuna Jharokha Facade
    {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const g = c.getContext('2d');
      g.fillStyle = '#d4664e';
      g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 3200; i++) {
        g.fillStyle = Math.random() > 0.5 ? 'rgba(255,225,205,0.09)' : 'rgba(90,25,15,0.08)';
        g.fillRect(Math.random() * 512, Math.random() * 512, 4, 4);
      }

      // White chuna cornice bands
      g.fillStyle = '#fff1dc';
      g.fillRect(0, 12, 512, 12);
      g.fillRect(0, 176, 512, 10);
      g.fillRect(0, 344, 512, 12);

      // Ornate Rajasthani scalloped arches on 2 upper floors
      [48, 212].forEach((rowY) => {
        for (let colX = 28; colX < 490; colX += 118) {
          g.fillStyle = '#fff1dc';
          g.fillRect(colX - 6, rowY - 6, 84, 108);
          g.fillStyle = '#2d1915';
          g.beginPath();
          g.arc(colX + 36, rowY + 30, 30, Math.PI, 0);
          g.lineTo(colX + 66, rowY + 94);
          g.lineTo(colX + 6, rowY + 94);
          g.closePath();
          g.fill();
          // Lattice jaali highlight
          g.fillStyle = 'rgba(255, 200, 115, 0.35)';
          g.fillRect(colX + 14, rowY + 38, 44, 48);
          g.strokeStyle = '#fff1dc';
          g.lineWidth = 2;
          g.strokeRect(colX + 14, rowY + 38, 44, 48);
        }
      });

      // Ground floor colonnade shop arches
      for (let colX = 22; colX < 490; colX += 118) {
        g.fillStyle = '#fff1dc';
        g.fillRect(colX - 4, 368, 92, 144);
        g.fillStyle = '#2e1d18';
        g.beginPath();
        g.arc(colX + 42, 412, 36, Math.PI, 0);
        g.lineTo(colX + 78, 512);
        g.lineTo(colX + 6, 512);
        g.closePath();
        g.fill();
        // Colorful shop signboard strip
        g.fillStyle = colX % 236 === 22 ? '#f5c518' : '#2a9d8f';
        g.fillRect(colX + 4, 368, 76, 18);
      }

      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.pinkFacade = t;
    }

    // 3. Modern Glass & Corporate Tower Texture
    {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const g = c.getContext('2d');
      g.fillStyle = '#36414d';
      g.fillRect(0, 0, 512, 512);
      for (let y = 18; y < 494; y += 54) {
        g.fillStyle = '#d4cbb8';
        g.fillRect(0, y - 8, 512, 6);
        for (let x = 16; x < 490; x += 56) {
          const lit = Math.random() > 0.55;
          g.fillStyle = lit ? '#ffe6a7' : '#3a7ca5';
          g.fillRect(x, y, 42, 38);
          g.strokeStyle = '#1f2933';
          g.lineWidth = 3;
          g.strokeRect(x, y, 42, 38);
        }
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.modern = t;
    }

    // 4. Rajasthan Sandstone Masonry Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#cfa066';
      g.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 22) {
        const off = (y / 22) % 2 === 0 ? 0 : 24;
        for (let x = -24; x < 256; x += 48) {
          const s = (Math.random() - 0.5) * 20;
          g.fillStyle = `rgb(${207 + s}, ${160 + s}, ${102 + s})`;
          g.fillRect(x + off + 1, y + 1, 46, 20);
        }
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      tex.sandstone = t;
    }

    // 5. Warm Sunlit Jaipur Ground Texture
    {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const g = c.getContext('2d');
      g.fillStyle = '#9b856b';
      g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2600; i++) {
        g.fillStyle = Math.random() > 0.5 ? 'rgba(235,205,165,0.12)' : 'rgba(65,48,35,0.09)';
        g.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(90, 125);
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
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFShadowMap;
      this.resolution = this.renderer.getPixelRatio();
      this.frameLoad = 0;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x9fd0f0);
      this.scene.fog = new THREE.FogExp2(0xffdec0, 0.00152);

      this.camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 3, 1450);
      this.camMode = 'chase'; // 'chase' | 'elevated'
      this.camPos = new THREE.Vector3(4289, 130, 3900);
      this.camLook = new THREE.Vector3(4289, 14, 3696);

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
      this.buildTerrainParksAndLakes();
      this.buildRoadsMediansAndSignals();
      this.buildPinkCityWallsAndGates();
      this.buildMetroCorridor();
      this.buildBuildingsAwningsAndTrees();
      OldCity.build(this);
      this.buildLandmarks3D();
      this.partitionInstances();
      this.buildTargetBeacon();
      // Reject remote groups before traversing their children in the shadow and colour passes.
      this.sectors = this.scene.children.filter(o => o.isGroup && o !== this.dynamicGroup && o !== this.beaconGroup);
      this.scene.updateMatrixWorld();
      for(const obj of this.scene.children) {
        if(obj.isMesh && obj !== this.lakeMesh && obj !== this.skyDome) obj.matrixAutoUpdate=false;
      }
    }

    // Partition city-wide instances so the camera and the sun can cull distant blocks.
    partitionInstances() {
      const matrix=new THREE.Matrix4();
      for (const obj of this.scene.children.slice()) {
        if (!obj.isInstancedMesh) continue;
        const tiles=new Map();
        for(let i=0;i<obj.count;i++){
          obj.getMatrixAt(i,matrix);
          const id=Math.floor(matrix.elements[12]/1600)*100+Math.floor(matrix.elements[14]/1600);
          if(!tiles.has(id))tiles.set(id,[]);
          tiles.get(id).push(i);
        }
        for(const indices of tiles.values()){
          const tile=new THREE.InstancedMesh(obj.geometry,obj.material,indices.length);
          indices.forEach((i,j)=>{
            obj.getMatrixAt(i,matrix);
            tile.setMatrixAt(j,matrix);
          });
          tile.computeBoundingSphere();
          tile.castShadow=obj.castShadow;
          tile.receiveShadow=obj.receiveShadow;
          this.scene.add(tile);
        }
        this.scene.remove(obj);
        obj.dispose();
      }
    }

    // Combine repeated palace details into a few draws, one per finish.
    batchPalace(group) {
      const batches=new Map();
      for(const mesh of group.children.slice()){
        const key=mesh.material.map || mesh.material;
        if(!batches.has(key))batches.set(key,[]);
        batches.get(key).push(mesh);
      }
      for(const parts of batches.values()){
        const data={position:[],normal:[],uv:[]};
        for(const m of parts){
          m.updateMatrix();
          const geom=m.geometry.index?m.geometry.toNonIndexed():m.geometry;
          geom.applyMatrix4(m.matrix);
          for(const name in data)data[name].push(...geom.attributes[name].array);
          group.remove(m);
        }
        const g=new THREE.BufferGeometry();
        for(const name in data)g.setAttribute(name,new THREE.Float32BufferAttribute(data[name],name==='uv'?2:3));
        const m=new THREE.Mesh(g,parts[0].material);
        m.receiveShadow=m.castShadow=true;
        group.add(m);
      }
    }

    resize() {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    }

    setupLightsAndSky() {
      // Bright Clear Jaipur Daytime Sky Dome
      const skyGeo = new THREE.SphereGeometry(1370, 24, 16);
      const skyMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color(0x2c78c5) },
          midColor: { value: new THREE.Color(0x65bcd7) },
          bottomColor: { value: new THREE.Color(0xf6d9b8) }
        },
        vertexShader: `
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = position;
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
            vec3 col = mix(bottomColor, midColor, smoothstep(-0.04, 0.25, h));
            col = mix(col, topColor, smoothstep(0.25, 0.78, h));
            gl_FragColor = vec4(mix(vec3(1.,.865,.74),col,smoothstep(0.,.23,h)), 1.0);
          }
        `
      });
      this.skyDome = new THREE.Mesh(skyGeo, skyMat);
      this.scene.add(this.skyDome);
      this.skyDome.frustumCulled=false;

      const hemi = new THREE.HemisphereLight(0xfff5df, 0xffc69e, 1.75);
      this.scene.add(hemi);

      this.sunLight = new THREE.DirectionalLight(0xffefd2, 2.3);
      this.sunLight.position.set(4200, 680, 3600);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.width = 1024;
      this.sunLight.shadow.mapSize.height = 1024;
      this.sunLight.shadow.camera.near = 60;
      this.sunLight.shadow.camera.far = 2000;
      const d = 310;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);
      this.scene.add(this.sunLight.target);
    }

    buildTerrainParksAndLakes() {
      const { WORLD_WIDTH, WORLD_HEIGHT, LAKE_CENTER, CENTRAL_PARK, JAWAHAR_CIRCLE, RAM_NIWAS, NODES } = this.MapRef;

      // Ground Plane
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(WORLD_WIDTH + 3000, WORLD_HEIGHT + 3000),
        new THREE.MeshStandardMaterial({ map: this.tex.ground, roughness: 0.95 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(WORLD_WIDTH / 2, 0, WORLD_HEIGHT / 2);
      ground.receiveShadow = true;
      this.scene.add(ground);

      // Walled Pink City Sandstone Plinth (covering accurate tilted Pink City bounds)
      const pinkBase = new THREE.Mesh(
        new THREE.BoxGeometry(8580, 0.3, 5166),
        new THREE.MeshStandardMaterial({ color: 0xb96c54, roughness: 0.9 })
      );
      pinkBase.position.set(20500, 0.15, 18839);
      pinkBase.rotation.y = -0.06;
      pinkBase.receiveShadow = true;
      this.scene.add(pinkBase);

      // Aravalli Hills (Nahargarh Ridge, Jaigarh Ridge, Amer Valley, Jhalana Hills SE)
      const hillMat = new THREE.MeshStandardMaterial({
        color: 0x7a694e,
        roughness: 0.92,
        flatShading: true
      });
      const hillSpecs = [
        [3450, 2650, 460, 270, 0.3], // Nahargarh Ridge NW of Pink City
        [3050, 2300, 480, 310, -0.2],
        [3950, 2000, 400, 260, 0.4],
        [4580, 1250, 440, 290, 0.15], // Jaigarh / Amer Ridge
        [4820, 620, 460, 320, -0.25],
        [5620, 820, 440, 280, 0.35],
        [5550, 2650, 390, 230, 0.2], // Galta / East Hills
        [4900, 5800, 420, 220, -0.2] // Jhalana Leopard Hills
      ];
      hillSpecs.forEach(([hx, hz, rad, h, rot]) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 8), hillMat);
        cone.position.set(hx*5, h * 0.42, hz*5);
        cone.rotation.y = rot;
        cone.scale.set(1.3, 1, 0.9);
        cone.receiveShadow = true;
        cone.castShadow = true;
        this.scene.add(cone);
      });

      // Man Sagar Lake (Jal Mahal) + Maota Lake (Amer Fort)
      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x2081a8,
        roughness: 0.12,
        metalness: 0.5
      });
      this.lakeMesh = new THREE.Mesh(new THREE.CircleGeometry(330, 40), waterMat);
      this.lakeMesh.rotation.x = -Math.PI / 2;
      this.lakeMesh.scale.set(1.12, 0.78, 1);
      this.lakeMesh.position.set(LAKE_CENTER.x, 0.58, LAKE_CENTER.y);
      this.lakeMesh.receiveShadow = true;
      this.scene.add(this.lakeMesh);

      const lakeRim = new THREE.Mesh(
        new THREE.RingGeometry(326, 344, 40),
        new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.8 })
      );
      lakeRim.rotation.x = -Math.PI / 2;
      lakeRim.scale.set(1.12, 0.78, 1);
      lakeRim.position.set(LAKE_CENTER.x, 0.64, LAKE_CENTER.y);
      this.scene.add(lakeRim);

      // Maota Lake below Amer Fort
      const maota = new THREE.Mesh(new THREE.CircleGeometry(140, 24), waterMat);
      maota.rotation.x = -Math.PI / 2;
      maota.scale.set(1.3, 0.7, 1);
      maota.position.set(NODES.amerFort.x + 120, 0.58, NODES.amerFort.y + 150);
      this.scene.add(maota);

      // Lush Green Parks: Ram Niwas Garden, Central Park, Jawahar Circle
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x3b8c52, roughness: 0.88 });
      const ramNiwas = new THREE.Mesh(new THREE.BoxGeometry(450, 0.55, 370), lawnMat);
      ramNiwas.position.set(RAM_NIWAS.x, 0.28, RAM_NIWAS.y);
      ramNiwas.receiveShadow = true;
      this.scene.add(ramNiwas);

      const centralPark = new THREE.Mesh(new THREE.CylinderGeometry(235, 242, 0.55, 32), lawnMat);
      centralPark.position.set(CENTRAL_PARK.x, 0.28, CENTRAL_PARK.y);
      centralPark.receiveShadow = true;
      this.scene.add(centralPark);

      const jawahar = new THREE.Mesh(new THREE.CylinderGeometry(230, 236, 0.6, 36), lawnMat);
      jawahar.position.set(JAWAHAR_CIRCLE.x, 0.3, JAWAHAR_CIRCLE.y);
      jawahar.receiveShadow = true;
      this.scene.add(jawahar);

      // Jaipur Airport Runway South of Terminal
      const runway = new THREE.Mesh(
        new THREE.BoxGeometry(820, 0.8, 92),
        new THREE.MeshStandardMaterial({ color: 0x26282b, roughness: 0.9 })
      );
      runway.position.set(NODES.airport.x + 160, 0.4, NODES.airport.y + 190);
      runway.receiveShadow = true;
      this.scene.add(runway);
      // Runway centerline markings
      for (let rx = -340; rx <= 340; rx += 80) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(42, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(NODES.airport.x + 160 + rx, 0.85, NODES.airport.y + 190);
        this.scene.add(dash);
      }
    }

    buildRoadsMediansAndSignals() {
      const { NODES, EDGES } = this.MapRef;
      const sidewalkPinkMat = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.82 });
      const sidewalkCityMat = new THREE.MeshStandardMaterial({ color: 0x8d8278, roughness: 0.86 });
      const junctionAsphaltMat = new THREE.MeshStandardMaterial({ color: 0x2b2d30, roughness: 0.9 });
      const medianMat = new THREE.MeshStandardMaterial({ color: 0x3b8c52, roughness: 0.85 });

      const poleGeo = new THREE.CylinderGeometry(1.2, 1.8, 36, 6);
      const poleMat = new THREE.MeshStandardMaterial({ color: 0x202226, metalness: 0.6, roughness: 0.4 });
      const bulbGeo = new THREE.SphereGeometry(2.6, 8, 8);
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe8a3 });
      const lampPositions = [];

      for (const [a, b, , w, isPink, isDivided] of EDGES) {
        const na = NODES[a];
        const nb = NODES[b];
        const dx = nb.x - na.x;
        const dz = nb.y - na.y;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);
        const mx = (na.x + nb.x) / 2;
        const mz = (na.y + nb.y) / 2;

        // Raised Sidewalk Curbs
        const curb = new THREE.Mesh(
          new THREE.BoxGeometry(len + w * 0.35, 0.65, w + 24),
          isPink ? sidewalkPinkMat : sidewalkCityMat
        );
        curb.position.set(mx, 0.32, mz);
        curb.rotation.y = -angle;
        curb.receiveShadow = true;
        this.scene.add(curb);

        // Textured Asphalt Road
        const roadTex = this.tex.asphalt.clone();
        roadTex.needsUpdate = true;
        roadTex.repeat.set(Math.max(1, Math.round(len / 95)), 1);
        const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.88 });
        const road = new THREE.Mesh(new THREE.PlaneGeometry(len, w), roadMat);
        road.rotation.x = -Math.PI / 2;
        road.rotation.z = -angle;
        road.position.set(mx, 0.7, mz);
        road.receiveShadow = true;
        this.scene.add(road);

        // Planted Center Median Strip on Major Divided Boulevards (MI Rd, JLN Marg, Tonk Rd, Amer Rd)
        if (isDivided && len > 240) {
          const med = new THREE.Mesh(new THREE.BoxGeometry(len - 130, 1.8, 7), medianMat);
          med.position.set(mx, 1.2, mz);
          med.rotation.y = -angle;
          med.receiveShadow = true;
          this.scene.add(med);
        }

        // Streetlights along sidewalks
        const nx = -dz / len;
        const nz = dx / len;
        const steps = Math.floor(len / 185);
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          const side = s % 2 === 0 ? 1 : -1;
          const lx = na.x + dx * t + nx * (w * 0.5 + 8) * side;
          const lz = na.y + dz * t + nz * (w * 0.5 + 8) * side;
          if (!this.MapRef.isNearAnyRoad(lx, lz, 4)) {
            lampPositions.push({ x: lx, z: lz });
          }
        }
      }

      // Intersection Pads & Traffic Signal Poles
      const majorNodes = ['chotiChaupar', 'badiChaupar', 'panchBatti', 'ajmeriGate', 'newGate', 'sanganeriGate', 'rambagh', 'narayanSingh', 'tonkGopalpura', 'wtpMalviya'];
      for (const [id, n] of Object.entries(NODES)) {
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(58, 58, 0.74, 24), junctionAsphaltMat);
        pad.position.set(n.x, 0.37, n.y);
        pad.receiveShadow = true;
        this.scene.add(pad);

        if (majorNodes.includes(id)) {
          const sigPole = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.8, 32, 6), poleMat);
          sigPole.position.set(n.x + 56, 16, n.y + 56);
          this.scene.add(sigPole);
          const box = new THREE.Mesh(new THREE.BoxGeometry(5, 12, 5), new THREE.MeshStandardMaterial({ color: 0x111111 }));
          box.position.set(n.x + 56, 28, n.y + 56);
          this.scene.add(box);
          const greenLight = new THREE.Mesh(new THREE.SphereGeometry(1.8, 8, 8), new THREE.MeshBasicMaterial({ color: 0x2ec4b6 }));
          greenLight.position.set(n.x + 56, 25, n.y + 58.6);
          this.scene.add(greenLight);
        }
      }

      // Iconic Jaipur Chaupars & Roundabout Fountains
      const roundabouts = ['statueCircle'];
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf6e3c5, roughness: 0.7 });
      const terraMat = new THREE.MeshStandardMaterial({ color: 0xd96b52, roughness: 0.75 });
      const waterMat = new THREE.MeshStandardMaterial({ color: 0x4cc9f0, roughness: 0.15, metalness: 0.4 });

      for (const id of roundabouts) {
        const n = NODES[id];
        const grp = new THREE.Group();
        grp.position.set(n.x, 0.72, n.y);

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
        grp.add(finial);

        this.scene.add(grp);
      }

      if (lampPositions.length > 0) {
        const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampPositions.length);
        const bulbInst = new THREE.InstancedMesh(bulbGeo, bulbMat, lampPositions.length);
        const dummy = new THREE.Object3D();
        lampPositions.forEach((lp, idx) => {
          dummy.position.set(lp.x, 18, lp.z);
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
      const { NODES } = this.MapRef;
      const wallMat = new THREE.MeshStandardMaterial({
        map: this.tex.pinkFacade,
        color: 0xd96b52,
        roughness: 0.84
      });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.7 });

      // Monumental Jaipur Heritage Gates spanning across actual Pink City roads
      const gates = [
        { node: NODES.chandpole, rotY: 0 },
        { node: NODES.ajmeriGate, rotY: Math.PI / 2 },
        { node: NODES.newGate, rotY: Math.PI / 2 },
        { node: NODES.sanganeriGate, rotY: Math.PI / 2 },
        { node: NODES.ghatGate, rotY: Math.PI / 2 },
        { node: NODES.zorawarGate, rotY: Math.PI / 2 },
        { node: NODES.surajpole, rotY: 0 }
      ];

      gates.forEach(({ node, rotY }) => {
        const g = new THREE.Group();
        g.position.set(node.x, 0, node.y);
        g.rotation.y = rotY;

        [-70, 70].forEach((offsetZ) => {
          const tower = new THREE.Mesh(new THREE.BoxGeometry(30, 64, 28), wallMat);
          tower.position.set(0, 32, offsetZ);
          tower.castShadow = true;
          tower.receiveShadow = true;
          g.add(tower);

          const chhatri = new THREE.Mesh(new THREE.CylinderGeometry(10, 12, 12, 8), trimMat);
          chhatri.position.set(0, 70, offsetZ);
          g.add(chhatri);

          const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), wallMat);
          dome.position.set(0, 76, offsetZ);
          g.add(dome);
        });

        const archSpan = new THREE.Mesh(new THREE.BoxGeometry(26, 20, 140), wallMat);
        archSpan.position.set(0, 56, 0);
        archSpan.castShadow = true;
        g.add(archSpan);

        const cornice = new THREE.Mesh(new THREE.BoxGeometry(30, 4, 148), trimMat);
        cornice.position.set(0, 67, 0);
        g.add(cornice);

        this.scene.add(g);
      });
    }

    buildMetroCorridor() {
      const { NODES } = this.MapRef;
      // Real Jaipur Metro Pink Line Path: Sodala -> Civil Lines -> Jaipur Junction -> Sindhi Camp
      const route = [
        NODES.sodala,
        NODES.civilLines,
        NODES.jaipurJunction,
        NODES.sindhiCamp // Underground beyond the western approach
      ];
      const concreteMat = new THREE.MeshStandardMaterial({ color: 0xc2beb8, roughness: 0.78 });
      const railMat = new THREE.MeshStandardMaterial({ color: 0xe63973, roughness: 0.5 });
      const metroY = 82;

      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i];
        const b = route[i + 1];
        const dx = b.x - a.x;
        const dz = b.y - a.y;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dz, dx);

        const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 5, 22), concreteMat);
        deck.position.set((a.x + b.x) / 2, metroY, (a.y + b.y) / 2);
        deck.rotation.y = -angle;
        deck.castShadow = true;
        this.scene.add(deck);

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(len, 2.2, 23.5), railMat);
        stripe.position.set((a.x + b.x) / 2, metroY + 1, (a.y + b.y) / 2);
        stripe.rotation.y = -angle;
        this.scene.add(stripe);

        const pillarCount = Math.max(2, Math.floor(len / 260));
        const nx = -dz / len;
        const nz = dx / len;
        for (let p = 1; p < pillarCount; p++) {
          const t = p / pillarCount;
          const px = a.x + dx * t + nx * 64;
          const pz = a.y + dz * t + nz * 64;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.5, metroY, 10), concreteMat);
          col.position.set(px, metroY / 2, pz);
          col.castShadow = true;
          this.scene.add(col);

          const arm = new THREE.Mesh(new THREE.BoxGeometry(8, 4.5, 70), concreteMat);
          arm.position.set(a.x + dx * t + nx * 32, metroY - 3.5, a.y + dz * t + nz * 32);
          arm.rotation.y = -angle;
          this.scene.add(arm);
        }
      }

      // Animated 4-Car Jaipur Metro Train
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
      this.metroTrains.push({ group: trainGroup, route, progress: 0.35, dir: 1 });
    }

    buildBuildingsAwningsAndTrees() {
      const { BUILDINGS, TREES } = this.MapRef;
      const pinkMat = new THREE.MeshStandardMaterial({ map: this.tex.pinkFacade, roughness: 0.82 });
      const modernMat = new THREE.MeshStandardMaterial({ map: this.tex.modern, roughness: 0.45, metalness: 0.25 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.72 });
      const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x454a52, roughness: 0.88 });

      const pinkList = BUILDINGS.filter((b) => b.isPinkCity);
      const modList = BUILDINGS.filter((b) => !b.isPinkCity);

      const buildBatch = (list, mat, isPink) => {
        if (list.length === 0) return;
        const unitBox = new THREE.BoxGeometry(1, 1, 1);
        const inst = new THREE.InstancedMesh(unitBox, mat, list.length);
        inst.castShadow = true;
        inst.receiveShadow = true;

        const capInst = new THREE.InstancedMesh(unitBox, isPink ? trimMat : darkRoofMat, list.length);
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

        if (chhatris.length > 0) {
          const domeGeo = new THREE.SphereGeometry(8.5, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2);
          const domeMat = new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.65 });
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

      // Instanced Neem & Ashoka Trees
      if (TREES.length > 0) {
        const trunkGeo = new THREE.CylinderGeometry(2.2, 3.2, 18, 6);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
        const crownGeo = new THREE.IcosahedronGeometry(14, 1);
        const crownMat = new THREE.MeshStandardMaterial({ color: 0x337a4e, roughness: 0.85, flatShading: true });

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
          dummy.scale.set(scale * 1.15, scale, scale * 1.15);
          dummy.updateMatrix();
          crownInst.setMatrixAt(idx, dummy.matrix);
        });
        this.scene.add(trunkInst);
        this.scene.add(crownInst);
      }
    }

    buildLandmarks3D() {
      const terraMat = new THREE.MeshStandardMaterial({ color: 0xd96348, roughness: 0.78 });
      const darkTerraMat = new THREE.MeshStandardMaterial({ color: 0xb04832, roughness: 0.82 });
      const stoneMat = new THREE.MeshStandardMaterial({ map: this.tex.sandstone, roughness: 0.78 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.68 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c518, metalness: 0.7, roughness: 0.25 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x2196f3, metalness: 0.75, roughness: 0.14 });
      const marbleMat = new THREE.MeshStandardMaterial({ color: 0xfcfaf7, roughness: 0.3 });

      for (const lm of this.MapRef.LANDMARKS) {
        const g = new THREE.Group();
        g.position.set(lm.x, 0, lm.y);

        if (lm.type === 'hawamahal') {
          // True-to-life 5-Storey Hawa Mahal Honeycomb Facade (East-facing onto Sireh Deori Bazaar!)
          g.rotation.y = Math.PI / 2 - .23;
          for (let tier = 0; tier < 5; tier++) {
            const w = 178 - Math.max(0,tier-1) * 36;
            const d = 48 - tier * 5;
            const h = 23;
            const y = 11.5 + tier * 22;
            const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({map:this.tex.pinkFacade}));
            body.position.y = y;
            body.castShadow = true;
            body.receiveShadow = true;
            g.add(body);

            const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 5, 2.5, d + 5), trimMat);
            ledge.position.y = y + h / 2;
            g.add(ledge);

            const bays = Math.round(w / 13);
            for (let j = 0; j < bays; j++) {
              const jx = -w * 0.4 + (j / (bays - 1)) * (w * 0.8);
              const bay = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, h * 0.78, 6), terraMat);
              bay.position.set(jx, y, d / 2 + 3.5);
              g.add(bay);
              const jaali = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, h * 0.5, 8), darkTerraMat);
              jaali.position.set(jx, y, d / 2 + 5.8);
              g.add(jaali);
              const lattice = new THREE.Mesh(new THREE.BoxGeometry(9,11,1),new THREE.MeshStandardMaterial({map:this.tex.pinkFacade}));
              lattice.position.set(jx,y,d/2+10.2);
              g.add(lattice);
              const cap = new THREE.Mesh(new THREE.SphereGeometry(5.8, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
              cap.position.set(jx, y + h * 0.4, d / 2 + 3.5);
              g.add(cap);
            }
          }
          [-26, 0, 26].forEach((dx, i) => {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(i === 1 ? 13 : 9, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
            dome.position.set(dx, 124, 0);
            g.add(dome);
          });
        } else if (lm.type === 'palace_lake') {
          // Jal Mahal Floating in Man Sagar Lake
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(114, 14, 114), stoneMat);
          plinth.position.y = 7;
          g.add(plinth);
          const main = new THREE.Mesh(new THREE.BoxGeometry(92, 40, 92), terraMat);
          main.position.y = 34;
          main.castShadow = true;
          g.add(main);
          const topPav = new THREE.Mesh(new THREE.BoxGeometry(40, 22, 40), trimMat);
          topPav.position.y = 65;
          g.add(topPav);
          const centralDome = new THREE.Mesh(new THREE.SphereGeometry(15, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
          centralDome.position.y = 76;
          g.add(centralDome);
          [[-36, -36], [36, -36], [-36, 36], [36, 36]].forEach(([cx, cz]) => {
            const ch = new THREE.Mesh(new THREE.SphereGeometry(10, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), trimMat);
            ch.position.set(cx, 58, cz);
            g.add(ch);
          });
        } else if (lm.type === 'fort') {
          // Amer / Jaigarh / Nahargarh Hillside Forts
          const base = new THREE.Mesh(new THREE.BoxGeometry(176, 58, 114), stoneMat);
          base.position.y = 29;
          base.castShadow = true;
          base.receiveShadow = true;
          g.add(base);
          const palace = new THREE.Mesh(new THREE.BoxGeometry(114, 36, 72), trimMat);
          palace.position.y = 76;
          palace.castShadow = true;
          g.add(palace);
          [[-86, -55], [86, -55], [-86, 55], [86, 55]].forEach(([bx, bz]) => {
            const bastion = new THREE.Mesh(new THREE.CylinderGeometry(18, 22, 68, 12), stoneMat);
            bastion.position.set(bx, 34, bz);
            bastion.castShadow = true;
            g.add(bastion);
            const cap = new THREE.Mesh(new THREE.SphereGeometry(14, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
            cap.position.set(bx, 68, bz);
            g.add(cap);
          });
        } else if (lm.type === 'tower') {
          // Sargasuli (Isar Lat) 7-Storey Octagonal Victory Tower
          for (let s = 0; s < 6; s++) {
            const r = 18 - s * 1.8;
            const tier = new THREE.Mesh(new THREE.CylinderGeometry(r - 1.2, r, 22, 8), s % 2 === 0 ? trimMat : terraMat);
            tier.position.y = 11 + s * 22;
            tier.castShadow = true;
            g.add(tier);
          }
          const chhatri = new THREE.Mesh(new THREE.SphereGeometry(10, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
          chhatri.position.y = 143;
          g.add(chhatri);
        } else if (lm.type === 'palace') {
          // City Palace & Chandra Mahal + Jantar Mantar Samrat Yantra
          const courtyard = new THREE.Mesh(new THREE.BoxGeometry(160, 36, 114), terraMat);
          courtyard.position.y = 18;
          courtyard.castShadow = true;
          g.add(courtyard);
          const chandraMahal = new THREE.Mesh(new THREE.BoxGeometry(66, 94, 54), trimMat);
          chandraMahal.position.set(-24, 47, 0);
          chandraMahal.castShadow = true;
          g.add(chandraMahal);
          const spire = new THREE.Mesh(new THREE.ConeGeometry(16, 26, 8), goldMat);
          spire.position.set(-24, 107, 0);
          g.add(spire);
          const gnomon = new THREE.Mesh(new THREE.ConeGeometry(22, 58, 4), stoneMat);
          gnomon.position.set(54, 29, 42);
          gnomon.rotation.y = Math.PI / 4;
          g.add(gnomon);
        } else if (lm.type === 'museum') {
          // Albert Hall Museum / JKK
          const hall = new THREE.Mesh(new THREE.BoxGeometry(176, 44, 96), stoneMat);
          hall.position.y = 22;
          hall.castShadow = true;
          g.add(hall);
          [-56, 0, 56].forEach((dx, i) => {
            const r = i === 1 ? 26 : 16;
            const drum = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, 16, 14), trimMat);
            drum.position.set(dx, 52, 0);
            g.add(drum);
            const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
            dome.position.set(dx, 60, 0);
            dome.castShadow = true;
            g.add(dome);
          });
        } else if (lm.type === 'temple') {
          // Birla Mandir White Makrana Marble Temple
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(136, 14, 98), marbleMat);
          plinth.position.y = 7;
          g.add(plinth);
          const body = new THREE.Mesh(new THREE.BoxGeometry(110, 38, 76), marbleMat);
          body.position.y = 33;
          body.castShadow = true;
          g.add(body);
          [[-32, 56], [0, 86], [32, 56]].forEach(([sx, sh]) => {
            const shikhara = new THREE.Mesh(new THREE.ConeGeometry(16, sh, 12), marbleMat);
            shikhara.position.set(sx, 52 + sh / 2, 0);
            shikhara.castShadow = true;
            g.add(shikhara);
            const kalash = new THREE.Mesh(new THREE.SphereGeometry(3.8, 8, 8), goldMat);
            kalash.position.set(sx, 52 + sh + 3, 0);
            g.add(kalash);
          });
        } else if (lm.type === 'patrika') {
          // Iconic 9-Arch Rainbow Patrika Gate spanning Jawahar Circle entrance!
          const rainbow = [0xe63946, 0xf4a261, 0xf5c518, 0x2a9d8f, 0x4cc9f0, 0x3a86ff, 0x9d4edd, 0xff6b6b, 0xe76f51];
          for (let i = 0; i < 9; i++) {
            const px = -80 + i * 20;
            const pier = new THREE.Mesh(
              new THREE.BoxGeometry(10, 48, 24),
              new THREE.MeshStandardMaterial({ color: rainbow[i], roughness: 0.55 })
            );
            pier.position.set(px, 24, 0);
            pier.castShadow = true;
            g.add(pier);
          }
          const crown = new THREE.Mesh(new THREE.BoxGeometry(176, 16, 28), trimMat);
          crown.position.y = 56;
          crown.castShadow = true;
          g.add(crown);
          [-55, 0, 55].forEach((cx) => {
            const ch = new THREE.Mesh(new THREE.SphereGeometry(11, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), terraMat);
            ch.position.set(cx, 64, 0);
            g.add(ch);
          });
        } else if (lm.type === 'mall') {
          // WTP & Gaurav Tower Futuristic Slanted Twin Glass Towers
          [-34, 34].forEach((tx, idx) => {
            const h = 148 + idx * 20;
            const tower = new THREE.Mesh(new THREE.BoxGeometry(46, h, 46), glassMat);
            tower.position.set(tx, h / 2, 0);
            tower.rotation.z = idx === 0 ? 0.09 : -0.09;
            tower.castShadow = true;
            g.add(tower);
          });
          const bridge = new THREE.Mesh(new THREE.BoxGeometry(68, 15, 26), trimMat);
          bridge.position.y = 92;
          g.add(bridge);
        } else if (lm.type === 'cinema') {
          // Raj Mandir Art Deco Cinema
          const main = new THREE.Mesh(new THREE.BoxGeometry(122, 64, 84), new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.55 }));
          main.position.y = 32;
          main.castShadow = true;
          g.add(main);
          const marquee = new THREE.Mesh(new THREE.BoxGeometry(92, 14, 18), goldMat);
          marquee.position.set(0, 24, 46);
          g.add(marquee);
        } else if (lm.type === 'airport') {
          // Jaipur International Airport Terminal + ATC Tower + Parked Jet
          const term = new THREE.Mesh(new THREE.BoxGeometry(164, 38, 76), marbleMat);
          term.position.y = 19;
          term.castShadow = true;
          g.add(term);
          const atc = new THREE.Mesh(new THREE.CylinderGeometry(8, 11, 124, 12), glassMat);
          atc.position.set(68, 62, -32);
          atc.castShadow = true;
          g.add(atc);
          const pod = new THREE.Mesh(new THREE.CylinderGeometry(18, 14, 14, 12), glassMat);
          pod.position.set(68, 128, -32);
          g.add(pod);
          // Parked Airplane
          const fuse = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 64, 10), marbleMat);
          fuse.rotation.z = Math.PI / 2;
          fuse.position.set(-40, 10, 95);
          g.add(fuse);
          const wing = new THREE.Mesh(new THREE.BoxGeometry(18, 1.5, 58), marbleMat);
          wing.position.set(-40, 10, 95);
          g.add(wing);
        } else if (lm.type !== 'chaupar' && lm.type !== 'circle') {
          const h = lm.type === 'station' ? 70 : 54;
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

        if (lm.type === 'hawamahal') this.batchPalace(g);
        // Landmark Nameplate
        const signTex = this.createLandmarkLabelTexture(lm.name, lm.desc);
        const spriteMat = new THREE.SpriteMaterial({ map: signTex, transparent: true, depthTest: true });
        const sprite = new THREE.Sprite(spriteMat);
        const isRoadCircle = lm.type === 'chaupar' || lm.type === 'circle';
        const spriteY = lm.type === 'mall' ? 195 : lm.type === 'tower' ? 168 : lm.type === 'airport' ? 162 : lm.type === 'hawamahal' ? 148 : isRoadCircle ? 52 : 106;
        sprite.position.set(isRoadCircle ? -46 : 0, spriteY, isRoadCircle ? 42 : 0);
        sprite.scale.set(isRoadCircle ? 70 : 94, isRoadCircle ? 19 : 25, 1);
        if (!isRoadCircle && lm.type !== "hawamahal") g.add(sprite);

        this.scene.add(g);
      }
    }

    createLandmarkLabelTexture(name, desc) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 140;
      const g = c.getContext('2d');
      g.fillStyle = 'rgba(20, 16, 14, 0.88)';
      g.beginPath();
      g.roundRect(16, 16, 480, 108, 24);
      g.fill();
      g.strokeStyle = '#d96b52';
      g.lineWidth = 5;
      g.stroke();

      g.fillStyle = '#fff8f0';
      g.font = '800 32px Outfit, sans-serif';
      g.textAlign = 'center';
      g.fillText(name, 256, 65);

      g.fillStyle = '#f5c518';
      g.font = '600 21px Outfit, sans-serif';
      g.fillText(desc || 'Jaipur Landmark', 256, 100);

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }

    buildTargetBeacon() {
      this.beaconGroup = new THREE.Group();
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xf4a261,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      this.beaconBeam = new THREE.Mesh(new THREE.CylinderGeometry(12, 25, 120, 18, 1, true), beamMat);
      this.beaconBeam.position.y = 60;
      this.beaconGroup.add(this.beaconBeam);

      const ringMat = new THREE.MeshBasicMaterial({ color: 0xf4a261, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
      this.beaconRing = new THREE.Mesh(new THREE.RingGeometry(42, 56, 32), ringMat);
      this.beaconRing.rotation.x = -Math.PI / 2;
      this.beaconRing.position.y = 1.6;
      this.beaconGroup.add(this.beaconRing);

      this.beaconGroup.visible = false;
      this.scene.add(this.beaconGroup);
    }

    updateGpsPath(gpsPath, activeTarget) {
      for (const a of this.gpsArrows) this.scene.remove(a);
      this.gpsArrows = [];
      if (!gpsPath || gpsPath.length === 0 || !activeTarget) {
        if (this.beaconGroup) this.beaconGroup.visible = false;
        return;
      }

      const color = activeTarget.mode === 'pickup' ? 0xf5c518 : 0x2ec4b6;
      if (this.beaconGroup) {
        this.beaconGroup.visible = true;
        this.beaconGroup.position.set(activeTarget.x, 0, activeTarget.y);
        this.beaconBeam.material.color.setHex(color);
        this.beaconRing.material.color.setHex(color);
      }

      const pts = [...gpsPath, { x: activeTarget.x, y: activeTarget.y }];
      if (!this.arrowGeo) {
        const shape = new THREE.Shape();
        shape.moveTo(0,9);shape.lineTo(10,-4);shape.lineTo(10,-10);
        shape.lineTo(0,1);shape.lineTo(-10,-10);shape.lineTo(-10,-4);
        this.arrowGeo = new THREE.ShapeGeometry(shape).rotateX(Math.PI / 2);
      }
      const arrowGeo = this.arrowGeo;
      const arrowMat = this.arrowMat ||= new THREE.MeshBasicMaterial({ color, side:THREE.DoubleSide });
      arrowMat.color.setHex(color);

      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const dx = p2.x - p1.x;
        const dz = p2.y - p1.y;
        const dist = Math.hypot(dx, dz);
        if (dist < 50) continue;
        const ang = Math.atan2(dz, dx);
        const steps = Math.max(1, Math.ceil(dist / 85));
        for (let s = 0; s < steps; s++) {
          if (this.gpsArrows.length >= 22) return;
          const t = 1 - (steps-s-.5)*85/dist;
          if (t<0) continue;
          const m = new THREE.Mesh(arrowGeo, arrowMat);
          m.position.set(p1.x + dx * t, 4, p1.y + dz * t);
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
      const bodyMat = new THREE.MeshStandardMaterial({ color: brandColor, roughness: 0.32, metalness: 0.25 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1817, roughness: 0.7 });
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0xd0d0d0, metalness: 0.7, roughness: 0.3 });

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

      const deck = new THREE.Mesh(new THREE.BoxGeometry(24, 5, 9), bodyMat);
      deck.position.set(0, 8, 0);
      deck.castShadow = true;
      bodyGrp.add(deck);

      const frontApron = new THREE.Mesh(new THREE.BoxGeometry(7, 13, 8.5), bodyMat);
      frontApron.position.set(10, 14, 0);
      frontApron.rotation.z = 0.2;
      frontApron.castShadow = true;
      bodyGrp.add(frontApron);

      const headlight = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff8c8 }));
      headlight.position.set(14.5, 16, 0);
      bodyGrp.add(headlight);

      const bar = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 14, 8), metalMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(9, 20.5, 0);
      bodyGrp.add(bar);

      const bag = new THREE.Mesh(new THREE.BoxGeometry(11, 11, 11), bodyMat);
      bag.position.set(-11, 16, 0);
      bag.castShadow = true;
      bodyGrp.add(bag);

      const bagAccent = new THREE.Mesh(new THREE.BoxGeometry(11.4, 3, 11.4), darkMat);
      bagAccent.position.set(-11, 20, 0);
      bodyGrp.add(bagAccent);

      const torso = new THREE.Mesh(new THREE.BoxGeometry(7, 12, 10), bodyMat);
      torso.position.set(0, 18, 0);
      torso.rotation.z = -0.18;
      torso.castShadow = true;
      bodyGrp.add(torso);

      const helmet = new THREE.Mesh(new THREE.SphereGeometry(4.6, 24, 16), bodyMat);
      helmet.position.set(2, 26.5, 0);
      helmet.castShadow = true;
      bodyGrp.add(helmet);

      const visor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.5, 5.6), new THREE.MeshStandardMaterial({ color: 0x4cc9f0, metalness: 0.8, roughness: 0.1 }));
      visor.position.set(5, 26.5, 0);
      bodyGrp.add(visor);

      function part(geometry,material,x,y,z) {
        const mesh=new THREE.Mesh(geometry,material);
        mesh.position.set(x,y,z);
        mesh.castShadow=true;
        bodyGrp.add(mesh);
        return mesh;
      }
      function limb(a,b,r,mat) {
        const vector=b.clone().sub(a), mid=a.clone().lerp(b,.5);
        const joint=part(new THREE.CapsuleGeometry(r,vector.length(),4,8),mat,...mid);
        joint.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),vector.normalize());
      }
      const V=(...p)=>new THREE.Vector3(...p);
      const skin=new THREE.MeshStandardMaterial({color:0xa95731});
      for(const side of [-1,1]){
        const z=side*4, elbow=V(3,17,1.4*z);
        limb(V(0,21,z),elbow,1.6,bodyMat);
        limb(elbow,V(9,20,1.5*z),1.14,skin);
        limb(V(-1,13,z),V(5,12,z),2,darkMat);
        limb(V(5,12,z),V(4,6,z),1.7,darkMat);
        limb(V(9,20,1.3*z),V(10,25,2.1*z),.32,metalMat);
        part(new THREE.SphereGeometry(1.6),metalMat,10,25,2.1*z).scale.x=.36;
        part(new THREE.SphereGeometry(1.1),new THREE.MeshBasicMaterial({color:0xff8822}),-15.6,10,z);
      }
      part(new THREE.SphereGeometry(4.7,20,16),darkMat,2,26.5,0).scale.z=.22;
      part(new THREE.SphereGeometry(5,16,12),bodyMat,-9,8,0).scale.set(1.72,.96,1.36);
      part(new THREE.BoxGeometry(1,2.1,6),new THREE.MeshBasicMaterial({color:0xff2323}),-17.4,10,0);
      part(new THREE.BoxGeometry(1,2.8,5),metalMat,-17,6.8,0);
      for(const w of [rearW,frontW])w.add(new THREE.Mesh(new THREE.CylinderGeometry(3,3,4,16).rotateX(Math.PI/2),metalMat));
      const bolt=new THREE.Shape();
      bolt.moveTo(-.4,3);bolt.lineTo(-2,-.3);bolt.lineTo(0,-.3);bolt.lineTo(-.7,-3);bolt.lineTo(2,.6);bolt.lineTo(.4,.6);bolt.lineTo(1.6,3);
      part(new THREE.ShapeGeometry(bolt),darkMat,-16.6,15.8,0).rotation.y=-Math.PI/2;

      // Kesari / Zubaan Shield Aura
      const shieldMesh = new THREE.Mesh(
        new THREE.SphereGeometry(24, 18, 14),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true, transparent: true, opacity: 0.65 })
      );
      shieldMesh.position.y = 14;
      shieldMesh.visible = false;
      root.add(shieldMesh);

      // Santa / Udta Hi Phirun Wings (when flying boost active!)
      const wingsGroup = new THREE.Group();
      const wingMat = new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide });
      const leftWing = new THREE.Mesh(new THREE.BoxGeometry(12, 1.5, 20), wingMat);
      leftWing.position.set(-2, 18, -14);
      leftWing.rotation.x = 0.25;
      const rightWing = new THREE.Mesh(new THREE.BoxGeometry(12, 1.5, 20), wingMat);
      rightWing.position.set(-2, 18, 14);
      rightWing.rotation.x = -0.25;
      wingsGroup.add(leftWing, rightWing);
      wingsGroup.visible = false;
      bodyGrp.add(wingsGroup);

      // Mint reflective strip on the courier bag while carrying an order
      const parcelBox = new THREE.Mesh(
        new THREE.BoxGeometry(11.6, 2, 11.6),
        new THREE.MeshBasicMaterial({color:0x42ffd0})
      );
      parcelBox.position.set(-11, 20, 0);
      parcelBox.visible = false;
      bodyGrp.add(parcelBox);

      const flameMesh = new THREE.Mesh(
        new THREE.ConeGeometry(4, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.9 })
      );
      flameMesh.rotation.z = Math.PI / 2;
      flameMesh.position.set(-22, 8, 0);
      flameMesh.visible = false;
      bodyGrp.add(flameMesh);

      this.dynamicGroup.add(root);
      return { root, bodyGrp, rearW, frontW, shieldMesh, wingsGroup, parcelBox, flameMesh };
    }

    createTrafficMesh(type, customColor) {
      const g = new THREE.Group();
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });

      if (type === 'auto') {
        const greenMat = new THREE.MeshStandardMaterial({ color: 0x127044, roughness: 0.5 });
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
        for(const side of [-1,1]){
          const windowPane = new THREE.Mesh(new THREE.BoxGeometry(20,8,1),darkMat);
          windowPane.position.set(-2,16,side*8.6);
          g.add(windowPane);
          const lamp=new THREE.Mesh(new THREE.SphereGeometry(1.55,8,6),new THREE.MeshBasicMaterial({color:0xffedd3}));
          lamp.position.set(15,8,side*5);
          g.add(lamp);
        }
        const plate=new THREE.Mesh(new THREE.BoxGeometry(1,3,7),yellowMat);
        plate.position.set(-15,8,0);
        g.add(plate);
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
        const rMat = new THREE.MeshStandardMaterial({ color: customColor || '#e63946', roughness: 0.35 });
        const bike = new THREE.Mesh(new THREE.BoxGeometry(26, 8, 9), rMat);
        bike.position.y = 7;
        bike.castShadow = true;
        g.add(bike);
        const box = new THREE.Mesh(new THREE.BoxGeometry(11, 11, 11), rMat);
        box.position.set(-10, 16, 0);
        g.add(box);
        const head = new THREE.Mesh(new THREE.SphereGeometry(4.2, 8, 8), new THREE.MeshStandardMaterial({ color: 0x111111 }));
        head.position.set(2, 22, 0);
        g.add(head);
        // Parcel indicator above rival (shown only when rival steals the parcel!)
        const stolenParcel = new THREE.Mesh(
          new THREE.BoxGeometry(10, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0xffbe0b, emissive: 0xf4a261, emissiveIntensity: 0.7 })
        );
        stolenParcel.position.set(0, 36, 0);
        stolenParcel.visible = false;
        stolenParcel.name = 'stolenParcel';
        g.add(stolenParcel);
      } else {
        // Stray Cow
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
      const colors = { chappal: 0xf5c518, bomb: 0x2ec4b6, chai: 0xf4a261, repair: 0x5eead4, kesari: 0xff7b00, udta: 0xff006e };
      const g = new THREE.Group();
      const box = new THREE.Mesh(
        new THREE.OctahedronGeometry(11, 0),
        new THREE.MeshStandardMaterial({
          color: colors[kind] || 0xf5c518,
          emissive: colors[kind] || 0xf5c518,
          emissiveIntensity: 0.45,
          roughness: 0.25
        })
      );
      box.position.y = 17;
      box.castShadow = true;
      g.add(box);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(13, 16, 20),
        new THREE.MeshBasicMaterial({ color: colors[kind] || 0xf5c518, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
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
      if (!mesh) return;
      mesh.removeFromParent();
      mesh.traverse(m => {
        m.geometry?.dispose();
        m.material?.dispose();
      });
    }

    toggleCameraMode() {
      this.camMode = this.camMode === 'chase' ? 'elevated' : 'chase';
      return this.camMode;
    }

    updateAndRender(dt, time, player, shakeMag, shakeTimer) {
      const { LAKE_CENTER, NODES } = this.MapRef;

      if (this.lakeMesh) {
        this.lakeMesh.position.y = 0.58 + Math.sin(time * 2.2) * 0.14;
      }

      if (this.beaconGroup && this.beaconGroup.visible) {
        const s = 1 + Math.sin(time * 5) * 0.14;
        this.beaconRing.scale.set(s, s, 1);
        this.beaconBeam.rotation.y = time * 1.4;
      }

      for (let i = 0; i < this.gpsArrows.length; i++) {
        this.gpsArrows[i].position.y = 2.3;
      }

      for (const tr of this.metroTrains) {
        tr.progress += dt * 0.075 * tr.dir;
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

      if (player) {
        const fwdX = Math.cos(player.angle);
        const fwdZ = Math.sin(player.angle);
        const speedRatio = Math.min(1.4, Math.abs(player.speed) / player.cfg.maxSpeed);
        const flyHeight = player.flyTimer > 0 ? 28 : 0;

        let desiredPos;
        let desiredLook;
        if (this.camMode === 'chase') {
          const distBack = 102 + speedRatio * 18;
          const height = 56 + flyHeight + speedRatio * 10;
          desiredPos = new THREE.Vector3(
            player.x - fwdX * distBack,
            height,
            player.y - fwdZ * distBack
          );
          desiredLook = new THREE.Vector3(
            player.x + fwdX * 72,
            27 + flyHeight * 0.7,
            player.y + fwdZ * 72
          );
        } else {
          desiredPos = new THREE.Vector3(player.x - 90, 330 + flyHeight, player.y + 150);
          desiredLook = new THREE.Vector3(player.x + fwdX * 30, 12 + flyHeight * 0.5, player.y + fwdZ * 30);
        }

        const smooth = 1 - Math.exp(-16 * dt);
        this.camPos.lerp(desiredPos, smooth);
        const fov = (this.camera.aspect < .85 ? 80 : 64) + speedRatio * 9;
        if(Math.abs(this.camera.fov-fov)>.08){
          this.camera.fov += (fov-this.camera.fov)*smooth;
          this.camera.updateProjectionMatrix();
        }
        this.camLook.lerp(desiredLook, 1 - Math.exp(-19 * dt));

        this.camera.position.copy(this.camPos);
        // Lift the view over obstructions in tight turns and back alleys.
        if (this.camMode === 'chase') {
          const rise = OldCity.cameraLift(player,this.camPos);
          this.lift = Math.max(rise,(this.lift||0)*Math.exp(-6*dt));
          this.camera.position.y += this.lift;
        }
        if (shakeTimer > 0) {
          this.camera.position.x += (Math.random() - 0.5) * shakeMag * 1.4;
          this.camera.position.y += (Math.random() - 0.5) * shakeMag * 1.0;
          this.camera.position.z += (Math.random() - 0.5) * shakeMag * 1.4;
        }
        if(this.camMode==='chase' && this.lift>0){
          const follow = Math.min(1,this.lift/50);
          this.camera.lookAt(THREE.MathUtils.lerp(this.camLook.x,player.x,follow),this.camLook.y,THREE.MathUtils.lerp(this.camLook.z,player.y,follow));
        } else this.camera.lookAt(this.camLook);

        const snap = 1;
        const sx = Math.round(player.x / snap) * snap;
        const sz = Math.round(player.y / snap) * snap;
        this.sunLight.position.set(sx + 420, 480, sz - 240);
        this.sunLight.target.position.set(sx, 0, sz);
        this.sunLight.target.updateMatrixWorld();

        this.skyDome.position.copy(this.camera.position);
      } else {
        // Orbit around Hawa Mahal & Badi Chaupar on Start Screen
        const orbitAngle = time * 0.16;
        const focus = NODES.badiChaupar;
        this.camera.position.set(focus.x - 40 + Math.cos(orbitAngle) * 310, 155, focus.y - 40 + Math.sin(orbitAngle) * 310);
        this.camera.lookAt(focus.x - 40, 48, focus.y - 50);
        this.skyDome.position.set(focus.x, 0, focus.y);
      }

      for(const flag of this.flags){
        const center=flag.geometry.boundingSphere.center;
        const dx=center.x-this.camera.position.x,dz=center.z-this.camera.position.z;
        flag.visible=dx*dx+dz*dz>119*119;
      }
      for(const g of this.sectors) g.visible=g.position.distanceToSquared(this.camera.position)<1250*1250;
      for (const obj of this.dynamicGroup.children) {
        obj.visible = obj.position.distanceToSquared(this.camera.position)<950*950;
      }
      // Avoid oscillating after a single slow frame or after resuming the tab.
      this.frameLoad += dt>.032 ? 1 : dt<.019 ? -1 : 0;
      if (Math.abs(this.frameLoad)>=65){
        const next=THREE.MathUtils.clamp(this.resolution+(this.frameLoad>0?-.2:.1),.7,Math.min(1.5,devicePixelRatio));
        if (next!==this.resolution){
          this.resolution=next;
          this.renderer.setPixelRatio(next);
        }
        this.frameLoad=0;
      }
      this.renderer.render(this.scene, this.camera);
    }
  }

  global.World3D = World3D;
})(window);
