import { CONFIG } from './config.js';

export class HazardManager {
  constructor() {
    this.hazards = [];
    this.spawnTimer = 0;
  }

  reset() {
    this.hazards = [];
    this.spawnTimer = 0;
  }

  spawnHazard(stageName, rng) {
    let types = ['FENCE', 'PUDDLE', 'PUMPKIN'];
    if (stageName === 'BARN') {
      types = ['FENCE', 'PUDDLE', 'PUMPKIN', 'HAYBALE', 'OVEN'];
    } else if (stageName === 'KITCHEN') {
      types = ['OVEN', 'FENCE', 'PUDDLE'];
    }

    let type = rng.pick(types);
    let h = {
      type: type,
      x: CONFIG.WIDTH + 100,
      y: CONFIG.GROUND_Y - 50,
      width: 60,
      height: 50,
      active: true
    };

    if (type === 'FENCE') {
      h.height = 65;
      h.width = 45;
      h.y = CONFIG.GROUND_Y - h.height;
    } else if (type === 'PUDDLE') {
      h.height = 20;
      h.width = 90;
      h.y = CONFIG.GROUND_Y - 15;
    } else if (type === 'PUMPKIN' || type === 'ROLLING_PUMPKIN') {
      h.type = 'PUMPKIN';
      h.height = 45;
      h.width = 45;
      h.y = CONFIG.GROUND_Y - h.height;
    } else if (type === 'HAYBALE') {
      h.height = 70;
      h.width = 80;
      h.y = CONFIG.GROUND_Y - h.height;
    } else if (type === 'OVEN') {
      h.height = 90;
      h.width = 75;
      h.y = CONFIG.GROUND_Y - h.height;
    }

    this.hazards.push(h);
  }

  spawnKnife() {
    return {
      type: 'KNIFE',
      x: CONFIG.WIDTH + 50,
      y: CONFIG.GROUND_Y - 180,
      width: 40,
      height: 20,
      vx: -8.0,
      vy: -4.0,
      active: true
    };
  }

  update(dt, worldSpeed, stageName, rng) {
    this.spawnTimer += dt;
    let spawnInterval = stageName === 'FARMYARD' ? 120 : stageName === 'BARN' ? 90 : 70;
    if (this.spawnTimer >= spawnInterval) {
      this.spawnTimer = 0;
      this.spawnHazard(stageName, rng);
    }

    for (let h of this.hazards) {
      h.x -= worldSpeed;
      if (h.type === 'KNIFE') {
        h.x += h.vx;
        h.y += h.vy;
        h.vy += 0.3; // gravity on knife
      }
    }

    // Remove off-screen hazards
    this.hazards = this.hazards.filter(h => h.x > -150);
  }
}
