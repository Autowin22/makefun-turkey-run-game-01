import { CONFIG } from './config.js';

export class PickupManager {
  constructor() {
    this.pickups = [];
    this.spawnTimer = 0;
  }

  reset() {
    this.pickups = [];
    this.spawnTimer = 0;
  }

  spawnPickup(rng) {
    let types = ['CORN', 'CORN', 'CORN', 'PIE', 'FEATHER'];
    let type = rng.pick(types);
    let p = {
      type: type, // CORN, PIE, FEATHER
      x: CONFIG.WIDTH + 100,
      y: CONFIG.GROUND_Y - rng.int(80, 180),
      width: 40,
      height: 40,
      collected: false
    };
    this.pickups.push(p);
  }

  update(dt, worldSpeed, rng) {
    this.spawnTimer += dt;
    if (this.spawnTimer >= 110) {
      this.spawnTimer = 0;
      this.spawnPickup(rng);
    }

    for (let p of this.pickups) {
      p.x -= worldSpeed;
    }

    this.pickups = this.pickups.filter(p => p.x > -100 && !p.collected);
  }
}
