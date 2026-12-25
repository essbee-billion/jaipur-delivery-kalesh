// Player, Competitive Rival Racers, Traffic AI & Meme Powerups
(function (global) {
  const RIDERS = {
    blinksit: {
      name: 'BLINKSIT',
      color: '#f5c518',
      accent: '#161210',
      maxSpeed: 560,
      accel: 700,
      turnSpeed: 3.5,
      maxHp: 100,
      tipMult: 1.0,
      cooldownMult: 1.0
    },
    zopto: {
      name: 'ZOPTO',
      color: '#9d4edd',
      accent: '#ffffff',
      maxSpeed: 540,
      accel: 660,
      turnSpeed: 4.2,
      maxHp: 95,
      tipMult: 1.1,
      cooldownMult: 0.72
    },
    swaggy: {
      name: 'SWAGGY',
      color: '#f77f00',
      accent: '#ffffff',
      maxSpeed: 515,
      accel: 610,
      turnSpeed: 3.3,
      maxHp: 135,
      tipMult: 1.25,
      cooldownMult: 1.0
    },
    zamato: {
      name: 'ZAMATO',
      color: '#e63946',
      accent: '#ffffff',
      maxSpeed: 610,
      accel: 670,
      turnSpeed: 3.4,
      maxHp: 100,
      tipMult: 1.05,
      cooldownMult: 0.9
    }
  };

  class Player {
    constructor(riderKey, x, y) {
      const cfg = RIDERS[riderKey] || RIDERS.blinksit;
      this.cfg = cfg;
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
      this.angle = -Math.PI / 2;
      this.speed = 0;
      this.radius = 10;

      this.hp = cfg.maxHp;
      this.maxHp = cfg.maxHp;
      this.nitro = 100;
      this.shieldTimer = 0;
      this.flyTimer = 0;
      this.invulnTimer = 0;
      this.graceTimer = 0;
      this.hasParcel = false;

      this.chappals = 5;
      this.bombs = 3;
      this.hornCd = 0;
    }

    update(dt, input, MapRef) {
      if (this.shieldTimer > 0) this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.flyTimer > 0) this.flyTimer = Math.max(0, this.flyTimer - dt);
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.graceTimer > 0) this.graceTimer = Math.max(0, this.graceTimer - dt);
      if (this.hornCd > 0) this.hornCd = Math.max(0, this.hornCd - dt);

      if (this.nitro >= 21) this.boostLocked = false;
      const nitroActive = !!(input.nitro && !this.boostLocked && this.nitro > 0 && (input.up || this.speed > 40));
      if (nitroActive) {
        this.nitro = Math.max(0, this.nitro - 26 * dt);
      } else {
        this.nitro = Math.min(100, this.nitro + 12 * dt);
      }

      if (this.nitro <= 0) this.boostLocked = true;
      const boostMult = (nitroActive ? 1.4 : 1.0) * (this.flyTimer > 0 ? 1.25 : 1.0) * (this.shieldTimer > 0 ? 1.18 : 1.0);
      const topSpeed = this.cfg.maxSpeed * 0.64 * boostMult;
      if (this.speed>topSpeed) this.speed=Math.max(topSpeed,this.speed-540*dt);
      const accel = this.cfg.accel * 0.52 * boostMult;

      if (!input.down) this.brakeTime = 0;
      if (input.up && !input.down) {
        const target = topSpeed * input.up;
        if (this.speed < target) this.speed=Math.min(target,this.speed + accel*dt*Math.sqrt(input.up));
        else this.speed=Math.max(target,this.speed-accel*.9*dt);
      } else if (input.down) {
        // Brief stop before reverse lets a quick brake tap settle at zero.
        if (this.speed > 0) {
          this.speed=Math.max(0,this.speed-accel*2.25*dt*Math.sqrt(input.down));
          this.brakeTime=0;
        } else {
          this.brakeTime=(this.brakeTime || 0)+dt;
          if (this.brakeTime>.16 || this.speed<0) {
            const reverse=-topSpeed*.42*input.down;
            if (this.speed>reverse) this.speed=Math.max(reverse,this.speed-accel*.72*dt*Math.sqrt(input.down));
            else this.speed=Math.min(reverse,this.speed+accel*dt);
          }
        }
      } else {
        this.speed *= Math.pow(0.18, dt);
      }

      this.speed = Math.max(-topSpeed * 0.42, this.speed);

      const turn = input.steering ?? (Number(!!input.right)-Number(!!input.left));
      this.steer = (this.steer || 0) + (turn-(this.steer || 0))*(1-Math.exp(-(turn?11:20)*dt));
      const ratio = Math.abs(this.speed)/this.cfg.maxSpeed;
      const factor = Math.min(1,.55+ratio*2.7)/(1+1.65*ratio*ratio);
      this.angle += this.steer*this.cfg.turnSpeed*factor*(this.speed < -6 ? -1 : 1)*dt;

      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;

      this.x += this.vx * dt;
      if (this.flyTimer <= 0) this.resolveBuildings(MapRef.nearBuildings(this.x,this.y), true);
      this.y += this.vy * dt;
      if (this.flyTimer <= 0) this.resolveBuildings(MapRef.nearBuildings(this.x,this.y), false);

      if (this.flyTimer <= 0) OldCity.resolve(this);

      // Keep out of Man Sagar Lake water
      if (this.flyTimer <= 0 && MapRef.LAKE_CENTER) {
        const lx = (this.x - MapRef.LAKE_CENTER.x) / 365;
        const ly = (this.y - MapRef.LAKE_CENTER.y) / 255;
        const lDist = Math.hypot(lx, ly);
        if (lDist < 1 && lDist > 0.001) {
          this.x = MapRef.LAKE_CENTER.x + (lx / lDist) * 365;
          this.y = MapRef.LAKE_CENTER.y + (ly / lDist) * 255;
          this.speed *= 0.6;
        }
      }

      // Resolve solid landmark monument footprints & Chaupar roundabout fountains
      if (this.flyTimer <= 0 && MapRef.LANDMARKS) {
        for (let i = 0; i < MapRef.LANDMARKS.length; i++) {
          const lm = MapRef.LANDMARKS[i];
          if (lm.type === 'chaupar' || lm.type === 'patrika' || lm.type === 'palace_lake') continue;
          const isFountain = lm.type === 'circle';
          const minR = isFountain ? 38 : 54;
          const dx = this.x - lm.x;
          const dy = this.y - lm.y;
          const d = Math.hypot(dx, dy);
          if (d < minR && d > 0.001) {
            this.x = lm.x + (dx / d) * minR;
            this.y = lm.y + (dy / d) * minR;
            this.speed *= 0.72;
          }
        }
      }

      this.x = Math.max(80, Math.min(MapRef.WORLD_WIDTH - 80, this.x));
      this.y = Math.max(80, Math.min(MapRef.WORLD_HEIGHT - 80, this.y));

      return nitroActive;
    }

    syncMesh3D(dt, input, nitroActive) {
      if (!this.mesh3d) return;
      const { root, bodyGrp, rearW, frontW, shieldMesh, wingsGroup, parcelBox, flameMesh } = this.mesh3d;
      const hoverY = this.flyTimer > 0 ? 22 + Math.sin(performance.now() * 0.01) * 3 : 0;
      root.position.set(this.x, hoverY, this.y);
      root.rotation.y = -this.angle;

      const steerInput = this.steer || 0;
      const speedRatio = Math.min(1.2, Math.abs(this.speed) / this.cfg.maxSpeed);
      const targetLean = steerInput * 0.6 * speedRatio;
      const targetPitch = nitroActive || this.flyTimer > 0 ? 0.14 : (input.down ? -0.08 : 0);
      bodyGrp.rotation.x += (targetLean - bodyGrp.rotation.x) * Math.min(1, 12 * dt);
      bodyGrp.rotation.z += (targetPitch - bodyGrp.rotation.z) * Math.min(1, 10 * dt);

      const spin = (this.speed * dt) / 5.5;
      rearW.rotation.z -= spin;
      frontW.rotation.z -= spin;

      shieldMesh.visible = this.shieldTimer > 0;
      if (shieldMesh.visible) shieldMesh.rotation.y += 2.6 * dt;

      if (wingsGroup) wingsGroup.visible = this.flyTimer > 0;
      if (parcelBox) {
        parcelBox.visible = this.hasParcel;
      }

      flameMesh.visible = !!nitroActive || this.flyTimer > 0;
      if (flameMesh.visible) {
        flameMesh.scale.set(1, 0.8 + Math.random() * 0.5, 1);
      }

      // Preserve a stable silhouette during collision immunity.
      if (this.invulnTimer > 0) root.position.y += Math.abs(Math.sin(this.invulnTimer * 12))*1.8;
    }

    resolveBuildings(buildings, isX) {
      const r = this.radius;
      for (let i = 0; i < buildings.length; i++) {
        const b = buildings[i];
        if (this.x + r > b.x && this.x - r < b.x + b.w && this.y + r > b.y && this.y - r < b.y + b.h) {
          if (isX) {
            if (this.vx > 0) this.x = b.x - r;
            else if (this.vx < 0) this.x = b.x + b.w + r;
          } else {
            if (this.vy > 0) this.y = b.y - r;
            else if (this.vy < 0) this.y = b.y + b.h + r;
          }
          this.speed *= 0.65;
        }
      }
    }
  }

  class TrafficUnit {
    constructor(type, nodeA, nodeB, MapRef, options = {}) {
      this.type = type; // 'auto' | 'bus' | 'suv' | 'rival' | 'cow'
      this.fromNode = nodeA;
      this.toNode = nodeB;
      const na = MapRef.NODES[nodeA];
      const nb = MapRef.NODES[nodeB];
      const t = options.spawnAtNode ? 0.05 : Math.random();
      this.x = na.x + (nb.x - na.x) * t;
      this.y = na.y + (nb.y - na.y) * t;
      this.angle = Math.atan2(nb.y - na.y, nb.x - na.x);
      this.x += Math.sin(this.angle)*22;
      this.y -= Math.cos(this.angle)*22;
      this.stunTimer = 0;
      this.vx = 0;
      this.vy = 0;

      this.isParcelRacer = !!options.isParcelRacer;
      this.racerName = options.racerName || null;
      this.hasParcel = false;

      if (type === 'auto') {
        this.baseSpeed = 165 + Math.random() * 55;
        this.radius = 18;
      } else if (type === 'bus') {
        this.baseSpeed = 125 + Math.random() * 25;
        this.radius = 28;
      } else if (type === 'suv') {
        this.baseSpeed = 215 + Math.random() * 65;
        this.radius = 22;
      } else if (type === 'rival') {
        this.baseSpeed = this.isParcelRacer ? (180 + Math.random() * 45) : (265 + Math.random() * 65);
        this.radius = 16;
        const colors = ['#f5c518', '#9d4edd', '#f77f00', '#e63946'];
        this.color = options.color || colors[Math.floor(Math.random() * colors.length)];
      } else {
        this.baseSpeed = 24 + Math.random() * 18;
        this.radius = 16;
      }
    }

    update(dt, MapRef, player, parcelGoal) {
      if (this.stunTimer > 0) {
        this.stunTimer = Math.max(0, this.stunTimer - dt);
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vx *= Math.pow(0.03, dt);
        this.vy *= Math.pow(0.03, dt);
        this.angle += 5 * dt;
        for (let i = 0; i < MapRef.BUILDINGS.length; i++) {
          const b = MapRef.BUILDINGS[i];
          if (this.x + this.radius > b.x && this.x - this.radius < b.x + b.w &&
              this.y + this.radius > b.y && this.y - this.radius < b.y + b.h) {
            this.vx *= -0.4;
            this.vy *= -0.4;
            this.x += this.vx * dt * 2;
            this.y += this.vy * dt * 2;
            break;
          }
        }
        return;
      }

      const target = MapRef.NODES[this.toNode];
      const start = MapRef.NODES[this.fromNode];
      const roadAngle = Math.atan2(target.y-start.y,target.x-start.x);
      const lane = this.isParcelRacer ? 12 : 22;
      const dx = target.x + Math.sin(roadAngle)*lane - this.x;
      const dy = target.y - Math.cos(roadAngle)*lane - this.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 44) {
        const neighbors = MapRef.EDGES.filter(([a, b]) => a === this.toNode || b === this.toNode)
          .map(([a, b]) => (a === this.toNode ? b : a));
        const forward = neighbors.filter((n) => n !== this.fromNode);
        const choices = forward.length > 0 ? forward : neighbors;
        this.fromNode = this.toNode;

        // Competitive Rival Racers steer via road graph toward parcelGoal!
        if (this.isParcelRacer && parcelGoal) {
          const path=MapRef.findRoadPath(target.x,target.y,parcelGoal.x,parcelGoal.y);
          this.toNode = neighbors.find(id=>MapRef.NODES[id]===path[1]) || choices[0];
        } else {
          this.toNode = choices[Math.floor(Math.random() * choices.length)];
        }
      }

      let desiredAngle = Math.atan2(dy, dx);
      let speedMult = 1.0;
      const pd = Math.hypot(player.x - this.x, player.y - this.y);

      if (this.isParcelRacer && parcelGoal && Math.hypot(parcelGoal.x - this.x, parcelGoal.y - this.y) < 160) {
        desiredAngle = Math.atan2(parcelGoal.y - this.y, parcelGoal.x - this.x);
      } else if (pd < 120 && Math.abs(player.speed) < 35) {
        speedMult = 0;
      } else if (this.type === 'rival' && !this.hasParcel && pd < 220 && player.invulnTimer <= 0 && Math.abs(player.speed) > 25) {
        desiredAngle = Math.atan2(player.y - this.y, player.x - this.x);
      }

      this.angle = desiredAngle;
      this.x += Math.cos(this.angle) * this.baseSpeed * speedMult * dt;
      this.y += Math.sin(this.angle) * this.baseSpeed * speedMult * dt;
    }

    syncMesh3D() {
      if (!this.mesh3d) return;
      this.mesh3d.position.set(this.x, this.stunTimer > 0 ? Math.abs(Math.sin(this.stunTimer * 14)) * 10 : 0, this.y);
      this.mesh3d.rotation.y = -this.angle;
      const stolenParcel = this.mesh3d.getObjectByName('stolenParcel');
      if (stolenParcel) {
        stolenParcel.visible = this.hasParcel;
        if (this.hasParcel) stolenParcel.rotation.y += 0.08;
      }
    }

    knockback(fx, fy, duration) {
      this.stunTimer = duration;
      this.vx = fx;
      this.vy = fy;
    }
  }

  global.GameEntities = {
    RIDERS,
    Player,
    TrafficUnit
  };
})(window);
