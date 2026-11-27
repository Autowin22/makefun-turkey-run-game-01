import { CONFIG } from './config.js';

export class Farmer {
  constructor() {
    this.x = CONFIG.FARMER.BASE_X;
    this.distanceGap = 120; // distance behind turkey in meters or screen pixels
    this.state = 'CHASE'; // CHASE, SEARCH, CORNER, LUNGE
    this.searchTimer = 0;
    this.bubble = null; // null, '?', '!'
    this.bubbleTimer = 0;
    this.throwTimer = 0;
    this.speed = 5.8;
  }

  update(dt, turkey, stageName, isHiding) {
    // Farmer behavior based on turkey actions and stage
    if (stageName === 'KITCHEN') {
      this.state = 'CORNER';
      this.speed = 6.2;
    } else {
      this.state = 'CHASE';
      this.speed = 5.8;
    }

    if (isHiding) {
      if (this.state !== 'SEARCH') {
        this.state = 'SEARCH';
        this.searchTimer = 120; // ticks searching
        this.bubble = '?';
        this.bubbleTimer = 90;
      }
    }

    if (this.state === 'SEARCH') {
      this.searchTimer -= dt;
      if (isHiding && turkey.movingWhileHiding) {
        // spotted!
        this.state = 'LUNGE';
        this.bubble = '!';
        this.bubbleTimer = 120;
        this.distanceGap -= 30; // gains ground fast
      } else if (this.searchTimer <= 0) {
        this.state = 'CHASE';
        this.bubble = null;
      }
    } else {
      // Normal chase gap dynamics: naturally drifts closer if turkey is slow, falls back if turkey moves fast
      if (this.distanceGap < 40) {
        this.distanceGap = 40; // minimum gap before caught
      } else if (this.distanceGap > 200) {
        this.distanceGap = 200;
      }
    }

    if (this.bubbleTimer > 0) {
      this.bubbleTimer -= dt;
      if (this.bubbleTimer <= 0 && this.state !== 'SEARCH') {
        this.bubble = null;
      }
    }

    // Knife throw timer
    this.throwTimer += dt;
    let throwInterval = stageName === 'KITCHEN' ? 140 : 220;
    let throwing = false;
    if (this.throwTimer >= throwInterval) {
      this.throwTimer = 0;
      throwing = true;
    }

    return throwing;
  }

  gainGround(amount) {
    this.distanceGap = Math.max(20, this.distanceGap - amount);
  }

  loseGround(amount) {
    this.distanceGap = Math.min(220, this.distanceGap + amount);
  }
}
