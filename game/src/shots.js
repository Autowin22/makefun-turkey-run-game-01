import { CONFIG } from './config.js';

export const SHOT_NAMES = ['start', 'play', 'kitchen', 'escaped'];

export function applyShot(world, name, seed) {
  world.reset();
  if (name === 'start') {
    world.phase = 'TITLE';
    world.distance = 0;
    world.score = 0;
    world.lives = 3;
    world.stageName = 'FARMYARD';
  } else if (name === 'play') {
    world.phase = 'PLAY';
    world.distance = 380;
    world.score = 420;
    world.lives = 3;
    world.cornCollected = 8;
    world.stageName = 'FARMYARD';
    world.turkey.y = CONFIG.GROUND_Y - CONFIG.TURKEY.HEIGHT - 80; // airborne over oven (80px above ground y)
    world.turkey.vy = -5.0;
    world.turkey.isGrounded = false;
    world.farmer.distanceGap = 110; // further left so turkey's fanned tail is fully visible
    world.farmer.bubble = '!';
    world.farmer.bubbleTimer = 100;
    // Add an oven directly under turkey (turkey x=320, oven x=300 width=80 -> range [300, 380]), knife, corn on ground away from barn
    world.hazards.hazards.push({
      type: 'OVEN',
      x: 300,
      y: CONFIG.GROUND_Y - 95,
      width: 80,
      height: 95,
      active: true
    });
    world.hazards.hazards.push({
      type: 'KNIFE',
      x: 450,
      y: 380,
      width: 50,
      height: 25,
      vx: -4,
      vy: -2,
      active: true
    });
    world.pickups.pickups.push({
      type: 'CORN',
      x: 200,
      y: CONFIG.GROUND_Y - 40,
      width: 40,
      height: 40,
      collected: false
    });
  } else if (name === 'kitchen') {
    world.phase = 'PLAY';
    world.distance = 1120;
    world.score = 1150;
    world.lives = 1;
    world.cornCollected = 14;
    world.stageName = 'KITCHEN';
    world.turkey.y = CONFIG.GROUND_Y - CONFIG.TURKEY.HEIGHT - 80; // airborne over oven
    world.turkey.vy = -5.0;
    world.turkey.isGrounded = false;
    world.farmer.distanceGap = 55;
    world.farmer.bubble = '?';
    world.farmer.state = 'SEARCH';
    world.farmer.bubbleTimer = 90;
    // Two ovens (first under turkey at x=300, second ahead at x=750), knife in air
    world.hazards.hazards.push({
      type: 'OVEN',
      x: 300,
      y: CONFIG.GROUND_Y - 95,
      width: 80,
      height: 95,
      active: true
    });
    world.hazards.hazards.push({
      type: 'OVEN',
      x: 750,
      y: CONFIG.GROUND_Y - 95,
      width: 80,
      height: 95,
      active: true
    });
    world.hazards.hazards.push({
      type: 'KNIFE',
      x: 550,
      y: 360,
      width: 50,
      height: 25,
      vx: -5,
      vy: -1,
      active: true
    });
  } else if (name === 'escaped') {
    world.phase = 'ESCAPED';
    world.distance = 1500;
    world.score = 2630;
    world.cornCollected = 23;
    world.lives = 2;
    world.stageName = 'KITCHEN';
  }
}
