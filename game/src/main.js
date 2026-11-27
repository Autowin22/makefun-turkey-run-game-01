import { CONFIG } from './config.js';
import { World } from './world.js';
import { InputManager } from './input.js';
import { render } from './render.js';
import { applyShot, SHOT_NAMES } from './shots.js';
import { audio } from './audio.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const input = new InputManager();
const world = new World(12345);

// Check URL search parameters for screenshot rendering support (?shot=name&seed=n)
const urlParams = new URLSearchParams(window.location.search);
const shotName = urlParams.get('shot');
const seedParam = urlParams.get('seed');

if (seedParam) {
  world.seed = parseInt(seedParam, 10) || 12345;
  world.rng = new (world.rng.constructor)(world.seed);
}

let isShotMode = false;
if (shotName && SHOT_NAMES.includes(shotName)) {
  isShotMode = true;
  applyShot(world, shotName, world.seed);
}

// Mute toggle listener
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyM') {
    audio.toggleMute();
  }
});

let lastTime = performance.now();

function gameLoop(time) {
  let dt = (time - lastTime) / 16.666; // normalize to ~60fps ticks
  if (dt > 3) dt = 3;
  lastTime = time;

  if (!isShotMode) {
    input.update();
    world.step(dt, input);
  }

  render(ctx, world);

  if (!isShotMode) {
    requestAnimationFrame(gameLoop);
  }
}

requestAnimationFrame(gameLoop);
