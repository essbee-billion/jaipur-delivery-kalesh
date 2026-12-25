// Player, Traffic AI, Projectiles, Powerups & Particles
(function (global) {
  const RIDERS = {
    blinksit: {
      name: 'BLINKSIT',
      color: '#f5c518',
      accent: '#161210',
      maxSpeed: 540,
      accel: 680,
      turnSpeed: 3.4,
      maxHp: 100,
      tipMult: 1.0,
      cooldownMult: 1.0
    },
    zopto: {
      name: 'ZOPTO',
      color: '#9d4edd',
      accent: '#ffffff',
      maxSpeed: 520,
      accel: 640,
      turnSpeed: 4.1,
      maxHp: 95,
      tipMult: 1.1,
      cooldownMult: 0.72
    },
    swaggy: {
      name: 'SWAGGY',
      color: '#f77f00',
      accent: '#ffffff',
      maxSpeed: 495,
      accel: 590,
      turnSpeed: 3.2,
      maxHp: 135,
      tipMult: 1.25,
      cooldownMult: 1.0
    },
    zamato: {
      name: 'ZAMATO',
      color: '#e63946',
      accent: '#ffffff',
      maxSpeed: 590,
      accel: 650,
      turnSpeed: 3.3,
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
      this.radius = 16;

      this.hp = cfg.maxHp;
      this.maxHp = cfg.maxHp;
      this.nitro = 100;
      this.shieldTimer = 0;
      this.invulnTimer = 0;

      this.chappals = 4;
      this.bombs = 2;
      this.hornCd = 0;
    }

    update(dt, input, buildings, worldW, worldH) {
      if (this.shieldTimer > 0) this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.hornCd > 0) this.hornCd = Math.max(0, this.hornCd - dt);

      const nitroActive = input.nitro && this.nitro > 4 && (input.up || Math.abs(this.speed) > 40);
      if (nitroActive) {
        this.nitro = Math.max(0, this.nitro - 28 * dt);
      } else {
        this.nitro = Math.min(100, this.nitro + 10 * dt);
      }

      const topSpeed = this.cfg.maxSpeed * (nitroActive ? 1.42 : 1.0);
      const accel = this.cfg.accel * (nitroActive ? 1.55 : 1.0);

      if (input.up) {
        this.speed += accel * dt;
      } else if (input.down) {
        this.speed -= accel * 0.85 * dt;
      } else {
        // Natural rolling friction
        this.speed *= Math.pow(0.18, dt);
      }

      this.speed = Math.max(-topSpeed * 0.42, Math.min(topSpeed, this.speed));

      // Responsive steering
      const steerFactor = Math.min(1, Math.abs(this.speed) / 90 + 0.32);
      const dir = this.speed >= -5 ? 1 : -1;
      if (input.left) this.angle -= this.cfg.turnSpeed * steerFactor * dir * dt;
      if (input.right) this.angle += this.cfg.turnSpeed * steerFactor * dir * dt;

      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;

      // Move & resolve building collisions smoothly (axis-separated sliding)
      this.x += this.vx * dt;
      this.resolveBuildings(buildings, true);
      this.y += this.vy * dt;
      this.resolveBuildings(buildings, false);

      // World boundaries
      this.x = Math.max(80, Math.min(worldW - 80, this.x));
      this.y = Math.max(80, Math.min(worldH - 80, this.y));

      return nitroActive;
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

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);

      // Shield aura
      if (this.shieldTimer > 0) {
        ctx.strokeStyle = 'rgba(245, 197, 24, 0.85)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.ellipse(2, 4, 20, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Scooter / Bike Chassis
      ctx.fillStyle = this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0 ? '#ffffff' : this.cfg.color;
      ctx.beginPath();
      ctx.roundRect(-18, -8, 36, 16, 6);
      ctx.fill();

      // Delivery Bag on back
      ctx.fillStyle = this.cfg.accent;
      ctx.fillRect(-16, -7, 13, 14);
      ctx.strokeStyle = this.cfg.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -7, 13, 14);

      // Rider Helmet
      ctx.fillStyle = '#161210';
      ctx.beginPath();
      ctx.arc(2, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = this.cfg.color;
      ctx.beginPath();
      ctx.arc(4, 0, 4, -0.8, 0.8);
      ctx.fill();

      // Headlight beam
      ctx.fillStyle = 'rgba(255, 248, 200, 0.25)';
      ctx.beginPath();
      ctx.moveTo(18, -4);
      ctx.lineTo(68, -22);
      ctx.lineTo(68, 22);
      ctx.lineTo(18, 4);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  class TrafficUnit {
    constructor(type, nodeA, nodeB, MapRef) {
      this.type = type; // 'auto' | 'bus' | 'suv' | 'rival' | 'cow'
      this.fromNode = nodeA;
      this.toNode = nodeB;
      const na = MapRef.NODES[nodeA];
      const nb = MapRef.NODES[nodeB];
      const t = Math.random();
      this.x = na.x + (nb.x - na.x) * t;
      this.y = na.y + (nb.y - na.y) * t;
      this.angle = Math.atan2(nb.y - na.y, nb.x - na.x);
      this.stunTimer = 0;
      this.vx = 0;
      this.vy = 0;

      if (type === 'auto') {
        this.baseSpeed = 165 + Math.random() * 55;
        this.radius = 18;
        this.w = 34;
        this.h = 20;
      } else if (type === 'bus') {
        this.baseSpeed = 125 + Math.random() * 25;
        this.radius = 28;
        this.w = 58;
        this.h = 26;
      } else if (type === 'suv') {
        this.baseSpeed = 215 + Math.random() * 65;
        this.radius = 22;
        this.w = 44;
        this.h = 22;
      } else if (type === 'rival') {
        this.baseSpeed = 260 + Math.random() * 70;
        this.radius = 16;
        this.w = 32;
        this.h = 15;
        const colors = ['#f5c518', '#9d4edd', '#f77f00', '#e63946'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      } else {
        // Stray Cow in Pink City!
        this.baseSpeed = 26 + Math.random() * 20;
        this.radius = 16;
        this.w = 30;
        this.h = 16;
      }
      this.laneOffset = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 14);
    }

    update(dt, MapRef, player) {
      if (this.stunTimer > 0) {
        this.stunTimer = Math.max(0, this.stunTimer - dt);
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vx *= Math.pow(0.03, dt);
        this.vy *= Math.pow(0.03, dt);
        this.angle += 5 * dt;
        // Prevent flying into buildings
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
      const dx = target.x - this.x;
      const dy = target.y - this.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 42) {
        // Pick next connected road node (prefer not reversing)
        const neighbors = MapRef.EDGES.filter(([a, b]) => a === this.toNode || b === this.toNode)
          .map(([a, b]) => (a === this.toNode ? b : a));
        const forward = neighbors.filter((n) => n !== this.fromNode);
        const choices = forward.length > 0 ? forward : neighbors;
        this.fromNode = this.toNode;
        this.toNode = choices[Math.floor(Math.random() * choices.length)];
      }

      // Rival riders occasionally veer slightly toward player if close
      let desiredAngle = Math.atan2(dy, dx);
      let speedMult = 1.0;
      const pd = Math.hypot(player.x - this.x, player.y - this.y);
      if (this.type === 'rival') {
        if (pd < 240 && player.invulnTimer <= 0) {
          desiredAngle = Math.atan2(player.y - this.y, player.x - this.x);
        }
      } else if (pd < 110 && Math.abs(player.speed) < 35) {
        // Non-rival traffic slows down / honks instead of repeatedly ramming a parked rider
        speedMult = 0.25;
      }

      this.angle = desiredAngle;
      this.x += Math.cos(this.angle) * this.baseSpeed * speedMult * dt;
      this.y += Math.sin(this.angle) * this.baseSpeed * speedMult * dt;
    }

    knockback(fx, fy, duration) {
      this.stunTimer = duration;
      this.vx = fx;
      this.vy = fy;
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);

      if (this.type === 'auto') {
        // Classic Indian Auto-Rickshaw (Green & Yellow)
        ctx.fillStyle = '#2a9d8f';
        ctx.beginPath();
        ctx.roundRect(-17, -10, 34, 20, 6);
        ctx.fill();
        ctx.fillStyle = '#f5c518';
        ctx.fillRect(-15, -8, 22, 16);
        ctx.fillStyle = '#161210';
        ctx.fillRect(8, -7, 6, 14);
      } else if (this.type === 'bus') {
        // JCTSL Jaipur City Bus
        ctx.fillStyle = '#e63946';
        ctx.beginPath();
        ctx.roundRect(-29, -13, 58, 26, 5);
        ctx.fill();
        ctx.fillStyle = '#f6e3c5';
        ctx.fillRect(-24, -10, 46, 20);
        ctx.fillStyle = '#1d3557';
        ctx.fillRect(16, -9, 10, 18);
      } else if (this.type === 'suv') {
        ctx.fillStyle = '#2b2d42';
        ctx.beginPath();
        ctx.roundRect(-22, -11, 44, 22, 5);
        ctx.fill();
        ctx.fillStyle = '#8d99ae';
        ctx.fillRect(-12, -8, 24, 16);
      } else if (this.type === 'rival') {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.roundRect(-16, -7, 32, 14, 5);
        ctx.fill();
        ctx.fillStyle = '#161210';
        ctx.beginPath();
        ctx.arc(2, 0, 6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Stray Cow
        ctx.fillStyle = '#f8f9fa';
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#343a40';
        ctx.beginPath();
        ctx.arc(-4, 2, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e9c46a';
        ctx.fillRect(11, -5, 4, 2);
        ctx.fillRect(11, 3, 4, 2);
      }

      ctx.restore();
    }
  }

  global.GameEntities = {
    RIDERS,
    Player,
    TrafficUnit
  };
})(window);
