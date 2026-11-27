import { CONFIG } from './config.js';
import { RNG } from './random.js';
import { Farmer } from './farmer.js';
import { HazardManager } from './hazards.js';
import { PickupManager } from './pickups.js';
import { ParticleSystem } from './particles.js';
import { audio } from './audio.js';

export class World {
  constructor(seed = 12345) {
    this.seed = seed;
    this.rng = new RNG(seed);
    this.reset();
  }

  reset() {
    this.phase = 'TITLE'; // TITLE, PLAY, PAUSED, CAUGHT, ESCAPED
    this.score = 0;
    this.distance = 0; // 0 to 1500 meters
    this.lives = 3;
    this.cornCollected = 0;
    this.bestScore = 0;
    
    this.turkey = {
      x: CONFIG.TURKEY.X_POS,
      y: CONFIG.GROUND_Y - CONFIG.TURKEY.HEIGHT,
      width: CONFIG.TURKEY.WIDTH,
      height: CONFIG.TURKEY.HEIGHT,
      vy: 0,
      isGrounded: true,
      jumpsLeft: 2,
      isHiding: false,
      movingWhileHiding: false,
      invulnerableTimer: 0,
      speedBonus: 0
    };

    this.farmer = new Farmer();
    this.hazards = new HazardManager();
    this.pickups = new PickupManager();
    this.particles = new ParticleSystem();
    this.worldSpeed = CONFIG.TURKEY.RUN_SPEED;
    this.stageName = 'FARMYARD';
  }

  getCurrentStage() {
    for (let st of CONFIG.STAGES) {
      if (this.distance >= st.minDistance && this.distance < st.maxDistance) {
        return st.name;
      }
    }
    return 'KITCHEN';
  }

  step(dt, input) {
    if (this.phase === 'TITLE') {
      if (input.jumpTriggered()) {
        audio.gobble();
        this.phase = 'PLAY';
      }
      return;
    }

    if (this.phase === 'CAUGHT' || this.phase === 'ESCAPED') {
      if (input.restartPressed()) {
        this.reset();
        this.phase = 'PLAY';
      }
      return;
    }

    if (input.pausePressed()) {
      this.phase = this.phase === 'PAUSED' ? 'PLAY' : 'PAUSED';
    }

    if (this.phase === 'PAUSED') {
      return;
    }

    // Update Stage
    this.stageName = this.getCurrentStage();

    // Turkey controls & physics
    let baseSpeed = CONFIG.TURKEY.RUN_SPEED + this.turkey.speedBonus;
    if (input.slowDown()) baseSpeed *= 0.7;
    if (input.speedUp()) baseSpeed *= 1.2;

    this.distance += (baseSpeed * 0.15); // advance distance
    this.score = Math.floor(this.distance + (this.cornCollected * 50));

    // Win condition
    if (this.distance >= CONFIG.CONFIG_MAX_DISTANCE || this.distance >= CONFIG.MAX_DISTANCE) {
      this.distance = CONFIG.MAX_DISTANCE;
      this.phase = 'ESCAPED';
      audio.fanfare();
      return;
    }

    // Hiding logic
    this.turkey.isHiding = input.duckDown();
    this.turkey.movingWhileHiding = this.turkey.isHiding && (input.slowDown() || input.speedUp());

    // Jump handling
    if (input.jumpTriggered() && this.turkey.jumpsLeft > 0) {
      this.turkey.vy = this.turkey.jumpsLeft === 2 ? CONFIG.TURKEY.JUMP_FORCE : CONFIG.TURKEY.DOUBLE_JUMP_FORCE;
      this.turkey.jumpsLeft--;
      this.turkey.isGrounded = false;
      this.turkey.isHiding = false;
      audio.gobble();
    }

    // Apply gravity
    this.turkey.vy += CONFIG.TURKEY.GRAVITY;
    this.turkey.y += this.turkey.vy;

    if (this.turkey.y >= CONFIG.GROUND_Y - this.turkey.height) {
      this.turkey.y = CONFIG.GROUND_Y - this.turkey.height;
      this.turkey.vy = 0;
      this.turkey.isGrounded = true;
      this.turkey.jumpsLeft = 2;
    }

    if (this.turkey.invulnerableTimer > 0) {
      this.turkey.invulnerableTimer -= dt;
    }

    // Farmer update
    let throwing = this.farmer.update(dt, this.turkey, this.stageName, this.turkey.isHiding);
    if (throwing) {
      let knife = this.hazards.spawnKnife();
      this.hazards.hazards.push(knife);
      audio.whoosh();
    }

    // Check if farmer caught turkey
    if (this.farmer.distanceGap <= 25) {
      this.lives = 0;
      this.phase = 'CAUGHT';
      audio.alarm();
      return;
    }

    // Hazards update
    this.hazards.update(dt, baseSpeed, this.stageName, this.rng);

    // Pickups update
    this.pickups.update(dt, baseSpeed, this.rng);

    // Particles update
    this.particles.update(dt);

    // Collision detection with hazards
    for (let h of this.hazards.hazards) {
      if (!h.active) continue;
      // Bounding box collision
      if (
        this.turkey.x < h.x + h.width &&
        this.turkey.x + this.turkey.width > h.x &&
        this.turkey.y < h.y + h.height &&
        this.turkey.y + this.turkey.height > h.y
      ) {
        if (h.type === 'HAYBALE' && this.turkey.isHiding) {
          // safe hiding behind hay bale
          continue;
        }

        if (this.turkey.invulnerableTimer <= 0) {
          this.lives--;
          this.turkey.invulnerableTimer = 60; // 60 frames invulnerable
          this.farmer.gainGround(25);
          this.particles.emit(this.turkey.x + 35, this.turkey.y + 40, 'FEATHER', 15, this.rng);
          audio.alarm();

          if (this.lives <= 0) {
            this.phase = 'CAUGHT';
            return;
          }
        }
        h.active = false;
      }
    }

    // Collision detection with pickups
    for (let p of this.pickups.pickups) {
      if (p.collected) continue;
      if (
        this.turkey.x < p.x + p.width &&
        this.turkey.x + this.turkey.width > p.x &&
        this.turkey.y < p.y + p.height &&
        this.turkey.y + this.turkey.height > p.y
      ) {
        p.collected = true;
        audio.pop();
        if (p.type === 'CORN' || p.type === 'PIE') {
          this.cornCollected++;
          this.farmer.loseGround(15);
          this.particles.emit(p.x, p.y, 'CORN', 10, this.rng);
        } else if (p.type === 'FEATHER') {
          if (this.lives < 3) this.lives++;
        }
      }
    }
  }
}
