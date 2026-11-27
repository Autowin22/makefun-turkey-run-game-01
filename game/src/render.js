import { CONFIG } from './config.js';

export function drawTurkey(ctx, x, y, w, h, isHiding, invulnerableTimer, farmerDistanceGap) {
  if (invulnerableTimer > 0 && Math.floor(invulnerableTimer / 4) % 2 === 0) {
    return; // flash effect
  }

  ctx.save();
  ctx.translate(x, y);

  if (isHiding) {
    ctx.translate(0, 20);
    ctx.scale(1, 0.7);
  }

  // Body (Plump brown oval)
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2 + 10, w / 2 - 8, h / 2 - 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fanned tail feathers (6 arcs in autumn colors)
  const featherColors = ['#b45309', '#d97706', '#b91c1c', '#f59e0b', '#c2410c', '#f97316'];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = featherColors[i % featherColors.length];
    ctx.save();
    ctx.translate(12, h / 2);
    ctx.rotate(-0.6 + i * 0.24);
    ctx.beginPath();
    ctx.ellipse(-30, 0, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Head & Neck
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(w - 25, 22, 22, 0, Math.PI * 2);
  ctx.fill();

  // Beak (Orange)
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(w - 6, 20);
  ctx.lineTo(w + 18, 25);
  ctx.lineTo(w - 6, 30);
  ctx.closePath();
  ctx.fill();

  // Red Wattle
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.ellipse(w - 2, 36, 6, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye (worried)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(w - 18, 16, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(w - 17, 16, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Worried eyebrow
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(w - 24, 10);
  ctx.lineTo(w - 12, 13);
  ctx.stroke();

  // Legs (Thin, tucked or standing)
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 12, h);
  ctx.lineTo(w / 2 - 18, h + 18);
  ctx.moveTo(w / 2 + 12, h);
  ctx.lineTo(w / 2 + 18, h + 18);
  ctx.stroke();

  // Sweat drop when farmer is close (< 80)
  if (farmerDistanceGap < 80) {
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(w - 35, 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w - 35, -5);
    ctx.lineTo(w - 32, 2);
    ctx.lineTo(w - 38, 2);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export function drawFarmer(ctx, x, y, w, h, bubble, state) {
  ctx.save();
  ctx.translate(x, y);

  // Pitchfork
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(w + 15, -40);
  ctx.lineTo(w + 15, h + 20);
  ctx.stroke();
  // Fork tines
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(w + 10, -50, 10, 20);
  ctx.clearRect(w + 12, -45, 6, 15);

  // Overalls (Blue)
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(10, h / 2, w - 20, h / 2);

  // Shirt (Red)
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(12, 25, w - 24, h / 2);

  // Head
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(w / 2, 20, 18, 0, Math.PI * 2);
  ctx.fill();

  // Straw Hat
  ctx.fillStyle = '#d97706';
  ctx.fillRect(w / 2 - 25, 2, 50, 8);
  ctx.fillRect(w / 2 - 15, -10, 30, 15);

  // Angry brows
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 10, 15);
  ctx.lineTo(w / 2 - 2, 18);
  ctx.moveTo(w / 2 + 2, 18);
  ctx.lineTo(w / 2 + 10, 15);
  ctx.stroke();

  // Speech bubble (? / !)
  if (bubble) {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2 + 20, -25, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 22px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bubble, w / 2 + 20, -25);
  }

  ctx.restore();
}

export function render(ctx, world) {
  ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  // 1. Background sky & sun
  let skyGradient = ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT);
  if (world.stageName === 'FARMYARD') {
    skyGradient.addColorStop(0, '#f97316');
    skyGradient.addColorStop(0.5, '#fdba74');
    skyGradient.addColorStop(1, '#fed7aa');
  } else if (world.stageName === 'BARN') {
    skyGradient.addColorStop(0, '#c2410c');
    skyGradient.addColorStop(0.5, '#ea580c');
    skyGradient.addColorStop(1, '#fdba74');
  } else {
    skyGradient.addColorStop(0, '#7c2d12');
    skyGradient.addColorStop(0.5, '#9a3412');
    skyGradient.addColorStop(1, '#c2410c');
  }
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

  // Sun / Autumn Horizon
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(CONFIG.WIDTH - 200, 180, 70, 0, Math.PI * 2);
  ctx.fill();

  // Soft Clouds in sky
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath(); ctx.arc(250, 120, 40, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(300, 110, 50, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(350, 125, 35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(850, 90, 45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(900, 80, 55, 0, Math.PI * 2); ctx.fill();

  // Detailed Scenery (Barns, Trees, Fences, Kitchen Interior)
  if (world.stageName === 'KITCHEN') {
    // Kitchen wall background
    ctx.fillStyle = '#451a03';
    ctx.fillRect(0, CONFIG.GROUND_Y - 260, CONFIG.WIDTH, 260);

    // Warm window light
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(150, CONFIG.GROUND_Y - 200, 160, 120);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 6;
    ctx.strokeRect(150, CONFIG.GROUND_Y - 200, 160, 120);
    ctx.beginPath();
    ctx.moveTo(230, CONFIG.GROUND_Y - 200); ctx.lineTo(230, CONFIG.GROUND_Y - 80);
    ctx.moveTo(150, CONFIG.GROUND_Y - 140); ctx.lineTo(310, CONFIG.GROUND_Y - 140);
    ctx.stroke();

    // Hanging pots & pans
    ctx.fillStyle = '#71717a';
    ctx.fillRect(600, CONFIG.GROUND_Y - 230, 40, 15);
    ctx.beginPath(); ctx.arc(620, CONFIG.GROUND_Y - 200, 25, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(700, CONFIG.GROUND_Y - 240, 50, 15);
    ctx.beginPath(); ctx.arc(725, CONFIG.GROUND_Y - 205, 30, 0, Math.PI * 2); ctx.fill();

    // Thanksgiving table with a pie
    ctx.fillStyle = '#78350f';
    ctx.fillRect(950, CONFIG.GROUND_Y - 90, 180, 90);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(940, CONFIG.GROUND_Y - 100, 200, 15);
    // Pie on table
    ctx.fillStyle = '#9a3412';
    ctx.beginPath();
    ctx.arc(1040, CONFIG.GROUND_Y - 115, 30, 0, Math.PI);
    ctx.fill();
  } else {
    // Farmyard / Barn background hills & trees
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, CONFIG.GROUND_Y - 220, CONFIG.WIDTH, 220);

    // Red Barn with white trim in background
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(650, CONFIG.GROUND_Y - 240, 280, 240);
    // Barn Roof
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.moveTo(630, CONFIG.GROUND_Y - 240);
    ctx.lineTo(790, CONFIG.GROUND_Y - 330);
    ctx.lineTo(950, CONFIG.GROUND_Y - 240);
    ctx.closePath();
    ctx.fill();
    // White Trim & Door
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(765, CONFIG.GROUND_Y - 120, 50, 120);
    ctx.fillRect(650, CONFIG.GROUND_Y - 240, 15, 240);
    ctx.fillRect(915, CONFIG.GROUND_Y - 240, 15, 240);

    // Autumn Trees with orange leaves
    for (let tx of [120, 340, 1100]) {
      ctx.fillStyle = '#78350f'; // trunk
      ctx.fillRect(tx - 12, CONFIG.GROUND_Y - 160, 24, 160);
      ctx.fillStyle = '#d97706'; // foliage
      ctx.beginPath(); ctx.arc(tx, CONFIG.GROUND_Y - 180, 65, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ea580c';
      ctx.beginPath(); ctx.arc(tx - 25, CONFIG.GROUND_Y - 160, 45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(tx + 25, CONFIG.GROUND_Y - 160, 45, 0, Math.PI * 2); ctx.fill();
    }

    // Wooden Fences & Hay Bales in background
    ctx.fillStyle = '#9a3412';
    for (let fx = 50; fx < CONFIG.WIDTH; fx += 180) {
      ctx.fillRect(fx, CONFIG.GROUND_Y - 50, 12, 50);
      ctx.fillRect(fx - 15, CONFIG.GROUND_Y - 40, 150, 8);
      ctx.fillRect(fx - 15, CONFIG.GROUND_Y - 20, 150, 8);
    }
  }

  // Ground (Never one flat color band!)
  ctx.fillStyle = world.stageName === 'KITCHEN' ? '#292524' : '#14532d';
  ctx.fillRect(0, CONFIG.GROUND_Y, CONFIG.WIDTH, CONFIG.HEIGHT - CONFIG.GROUND_Y);

  if (world.stageName === 'KITCHEN') {
    // Checkered floor tiles
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 3;
    for (let x = 0; x < CONFIG.WIDTH; x += 80) {
      ctx.strokeRect(x, CONFIG.GROUND_Y, 80, CONFIG.HEIGHT - CONFIG.GROUND_Y);
    }
  } else {
    // Dirt patches and grass tufts on ground
    ctx.fillStyle = '#78350f';
    for (let dx = 80; dx < CONFIG.WIDTH; dx += 220) {
      ctx.beginPath();
      ctx.ellipse(dx, CONFIG.GROUND_Y + 40, 70, 20, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Grass tufts
    ctx.fillStyle = '#166534';
    for (let gx = 30; gx < CONFIG.WIDTH; gx += 95) {
      ctx.fillRect(gx, CONFIG.GROUND_Y - 8, 8, 12);
      ctx.fillRect(gx + 6, CONFIG.GROUND_Y - 14, 6, 18);
      ctx.fillRect(gx + 13, CONFIG.GROUND_Y - 6, 8, 10);
    }
  }

  // 2. Hazards
  for (let h of world.hazards.hazards) {
    ctx.save();
    if (h.type === 'FENCE') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(h.x, h.y, h.width, h.height);
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3;
      ctx.strokeRect(h.x, h.y, h.width, h.height);
    } else if (h.type === 'PUDDLE') {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(h.x + h.width / 2, h.y + h.height / 2, h.width / 2, h.height / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (h.type === 'PUMPKIN') {
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(h.x + h.width / 2, h.y + h.height / 2, h.width / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#14532d';
      ctx.fillRect(h.x + h.width / 2 - 4, h.y, 8, 10);
    } else if (h.type === 'HAYBALE') {
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(h.x, h.y, h.width, h.height);
      ctx.strokeStyle = '#854d0e';
      ctx.lineWidth = 4;
      ctx.strokeRect(h.x, h.y, h.width, h.height);
    } else if (h.type === 'OVEN') {
      // Detailed Oven: dark body, glowing orange door window, handle bar, short legs, chimney with heat shimmer, embers at base
      let ox = h.x, oy = h.y, ow = h.width, oh = h.height;
      // Short legs
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(ox + 8, oy + oh, 12, 12);
      ctx.fillRect(ox + ow - 20, oy + oh, 12, 12);
      // Dark body
      ctx.fillStyle = '#292524';
      ctx.fillRect(ox, oy, ow, oh);
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 3;
      ctx.strokeRect(ox, oy, ow, oh);
      // Glowing orange door window
      ctx.fillStyle = '#f97316';
      ctx.fillRect(ox + 12, oy + 18, ow - 24, oh - 36);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(ox + 20, oy + 26, ow - 40, oh - 52);
      // Handle bar on top
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(ox + 15, oy + 8, ow - 30, 6);
      // Chimney & heat shimmer
      ctx.fillStyle = '#44403c';
      ctx.fillRect(ox + ow - 25, oy - 25, 18, 25);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.6)';
      ctx.beginPath();
      ctx.arc(ox + ow - 16, oy - 35, 12, 0, Math.PI * 2);
      ctx.fill();
      // Embers/glow at base
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(ox + 5, oy + oh - 6, ow - 10, 8);
    } else if (h.type === 'KNIFE') {
      // Larger carving knife with dark handle, silver blade, slightly tilted (no long motion trail)
      ctx.save();
      ctx.translate(h.x + h.width / 2, h.y + h.height / 2);
      ctx.rotate(0.35);
      // Blade (Silver)
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(-h.width / 2, -h.height / 2);
      ctx.lineTo(h.width / 2, 0);
      ctx.lineTo(-h.width / 2, h.height / 2);
      ctx.closePath();
      ctx.fill();
      // Handle (Dark wood)
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-h.width / 2 - 18, -h.height / 3, 18, (h.height / 3) * 2);
      ctx.restore();
    }
    ctx.restore();
  }

  // 3. Pickups
  for (let p of world.pickups.pickups) {
    if (p.collected) continue;
    ctx.save();
    if (p.type === 'CORN') {
      // Detailed corn cob: yellow kernels in rows with green husk at one end, soft glow ring
      let cx = p.x + 20, cy = p.y + 20;
      ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
      // Cob body
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 14, 22, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Kernel texture dots
      ctx.fillStyle = '#eab308';
      for (let ky = -14; ky <= 14; ky += 7) {
        ctx.fillRect(cx - 5, cy + ky, 10, 4);
      }
      // Green husk at bottom
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy + 12);
      ctx.lineTo(cx, cy + 28);
      ctx.lineTo(cx + 12, cy + 12);
      ctx.closePath();
      ctx.fill();
    } else if (p.type === 'PIE') {
      ctx.fillStyle = '#9a3412';
      ctx.beginPath();
      ctx.arc(p.x + 20, p.y + 20, 18, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === 'FEATHER') {
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.ellipse(p.x + 20, p.y + 20, 10, 20, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 4. Particles
  for (let pt of world.particles.particles) {
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x, pt.y, 6, 6);
  }

  // 5. Turkey
  drawTurkey(ctx, world.turkey.x, world.turkey.y, world.turkey.width, world.turkey.height, world.turkey.isHiding, world.turkey.invulnerableTimer, world.farmer.distanceGap);

  // 6. Farmer
  let farmerScreenX = world.turkey.x - world.farmer.distanceGap;
  drawFarmer(ctx, farmerScreenX, CONFIG.GROUND_Y - CONFIG.FARMER.HEIGHT, CONFIG.FARMER.WIDTH, CONFIG.FARMER.HEIGHT, world.farmer.bubble, world.farmer.state);

  // 7. HUD (Hidden entirely on TITLE, CAUGHT, ESCAPED screens)
  if (world.phase === 'PLAY' || world.phase === 'PAUSED') {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, 70);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`SCORE: ${world.score}`, 30, 42);
    ctx.fillText(`CORN: ${world.cornCollected}`, 240, 42);
    ctx.fillText(`STAGE: ${world.stageName}`, 420, 42);

    // Distance progress bar
    ctx.fillStyle = '#44403c';
    ctx.fillRect(680, 25, 300, 20);
    let prog = Math.min(1, world.distance / CONFIG.MAX_DISTANCE);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(680, 25, 300 * prog, 20);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(680, 25, 300, 20);

    ctx.fillStyle = '#ffffff';
    ctx.font = '14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.floor(world.distance)}m / ${CONFIG.MAX_DISTANCE}m`, 830, 40);

    // Lives (Hearts)
    ctx.fillStyle = '#ef4444';
    ctx.font = '24px system-ui';
    ctx.textAlign = 'right';
    let hearts = '❤️'.repeat(Math.max(0, world.lives));
    ctx.fillText(`LIVES: ${hearts}`, CONFIG.WIDTH - 30, 42);

    // Farmer Proximity Bar indicator
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(30, 720, 300, 30);
    ctx.fillStyle = '#dc2626';
    let prox = Math.max(0, Math.min(1, (200 - world.farmer.distanceGap) / 160));
    ctx.fillRect(30, 720, 300 * prox, 30);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(30, 720, 300, 30);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`⚠️ FARMER CHASE PRESSURE`, 45, 742);

    ctx.restore();
  }

  // 8. Overlays (Title, Pause, Caught, Escaped) with lighter overlay so scene is clearly visible
  if (world.phase === 'TITLE') {
    ctx.fillStyle = 'rgba(20, 15, 10, 0.45)'; // Translucent dark fill so farm scene is clearly visible
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 72px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('GOBBLE RUN', CONFIG.WIDTH / 2, 220);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 36px system-ui';
    ctx.fillText('Great Turkey Escape', CONFIG.WIDTH / 2, 290);

    ctx.fillStyle = '#ffffff';
    ctx.font = '22px system-ui';
    ctx.fillText('Thanksgiving morning. The farmer is coming. RUN!', CONFIG.WIDTH / 2, 380);
    ctx.font = '18px system-ui';
    ctx.fillText('Controls: SPACE/UP to Jump (Double Jump), DOWN/S to Hide behind Hay Bales', CONFIG.WIDTH / 2, 440);
    ctx.font = 'bold 24px system-ui';
    ctx.fillStyle = '#fef08a';
    ctx.fillText('Press SPACE or Click to Start', CONFIG.WIDTH / 2, 540);
  } else if (world.phase === 'PAUSED') {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2);
    ctx.font = '24px system-ui';
    ctx.fillText('Press P to Resume', CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2 + 60);
  } else if (world.phase === 'CAUGHT') {
    ctx.fillStyle = 'rgba(127, 29, 29, 0.55)'; // Lighter overlay
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 84px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('CAUGHT!', CONFIG.WIDTH / 2, 260);

    ctx.fillStyle = '#ffffff';
    ctx.font = '32px system-ui';
    ctx.fillText('Thanksgiving dinner is served...', CONFIG.WIDTH / 2, 350);
    ctx.font = '24px system-ui';
    ctx.fillText(`Final Score: ${world.score} | Distance: ${Math.floor(world.distance)}m`, CONFIG.WIDTH / 2, 430);
    ctx.fillText('Press R to run again', CONFIG.WIDTH / 2, 520);
  } else if (world.phase === 'ESCAPED') {
    ctx.fillStyle = 'rgba(20, 83, 45, 0.55)'; // Lighter overlay
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 84px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('ESCAPED!', CONFIG.WIDTH / 2, 240);

    ctx.fillStyle = '#ffffff';
    ctx.font = '32px system-ui';
    ctx.fillText('You reached the forest gate! You are safe!', CONFIG.WIDTH / 2, 330);
    ctx.font = '24px system-ui';
    ctx.fillText(`Final Score: ${world.score} | Corn Collected: ${world.cornCollected}`, CONFIG.WIDTH / 2, 410);
    ctx.fillText(`Distance: ${Math.floor(world.distance)}m / ${CONFIG.MAX_DISTANCE}m`, CONFIG.WIDTH / 2, 470);
    ctx.fillText('Press R to run again', CONFIG.WIDTH / 2, 560);
  }
}
