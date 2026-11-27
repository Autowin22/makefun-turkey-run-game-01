export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  reset() {
    this.particles = [];
  }

  emit(x, y, type, count = 10, rng = null) {
    for (let i = 0; i < count; i++) {
      let angle = rng ? rng.range(0, Math.PI * 2) : (i * 0.628) % (Math.PI * 2);
      let speed = rng ? rng.range(1, 6) : 1 + (i % 5);
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        life: 40,
        maxLife: 40,
        type: type, // 'LEAF', 'FEATHER', 'CORN', 'DUST', 'EMBER'
        color: type === 'LEAF' ? '#d97706' : type === 'FEATHER' ? '#b45309' : type === 'CORN' ? '#fbbf24' : '#9ca3af'
      });
    }
  }

  update(dt) {
    for (let p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2; // gravity
      p.life -= dt;
    }
    this.particles = this.particles.filter(p => p.life > 0);
  }
}
