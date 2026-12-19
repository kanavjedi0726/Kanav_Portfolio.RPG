import { MAP_COLS, MAP_ROWS, SKY_ROWS, TILE_SIZE } from './constants';

/**
 * Sky, Mountains, Day/Night Weather, Birds, Butterflies,
 * Sakura Petals, Fireflies, Aurora, and Shooting Stars Renderer.
 *
 * Designed for crisp pixel-art style and lightweight performance on
 * both laptops and mobile devices.
 */

interface Star {
  x: number; // 0..1 normalized across horizon width
  y: number; // 0..1 normalized across sky height
  size: number;
  twinkleOffset: number;
  twinkleSpeed: number;
  tint: string;
}

interface Cloud {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

interface Bird {
  x: number;
  y: number;
  vx: number;
  flapOffset: number;
  scale: number;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  phase: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  swayPhase: number;
  color: string;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  pulseSpeed: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return `rgb(${r}, ${g}, ${bl})`;
}

export class WorldAtmosphere {
  private stars: Star[] = [];
  private clouds: Cloud[] = [];
  private birds: Bird[] = [];
  private butterflies: Butterfly[] = [];
  private petals: Petal[] = [];
  private fireflies: Firefly[] = [];
  private shootingStars: ShootingStar[] = [];
  private nextShootingStarTimer = 180; // ~3s after entering night so visitors see one fairly soon, then occasional

  private readonly worldW = MAP_COLS * TILE_SIZE;
  private readonly worldH = MAP_ROWS * TILE_SIZE;
  private readonly skyPxH = SKY_ROWS * TILE_SIZE;

  constructor() {
    // 1. Night Stars
    const starTints = ['#ffffff', '#fef08a', '#bae6fd', '#e9d5ff'];
    for (let i = 0; i < 95; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random() * 0.78,
        size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.03 + Math.random() * 0.05,
        tint: starTints[i % starTints.length],
      });
    }

    // 2. Daytime Clouds
    for (let i = 0; i < 8; i++) {
      this.clouds.push({
        x: (i / 8) * (this.worldW + 200) - 100,
        y: 16 + (i % 3) * 26 + Math.random() * 10,
        width: 58 + (i % 4) * 24,
        height: 16 + (i % 2) * 8,
        speed: 0.16 + (i % 3) * 0.08,
      });
    }

    // 3. Daytime Flying Birds
    for (let i = 0; i < 4; i++) {
      this.birds.push({
        x: Math.random() * this.worldW,
        y: 34 + i * 24 + Math.random() * 18,
        vx: 0.55 + Math.random() * 0.45,
        flapOffset: Math.random() * Math.PI * 2,
        scale: i % 2 === 0 ? 1 : 0.85,
      });
    }

    // 4. Daytime Butterflies (near flowers & meadows)
    const butterflyColors = ['#fde047', '#f472b6', '#7dd3fc', '#fdba74'];
    for (let i = 0; i < 12; i++) {
      this.butterflies.push({
        x: 200 + Math.random() * (this.worldW - 400),
        y: 380 + Math.random() * (this.worldH - 520),
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.35,
        color: butterflyColors[i % butterflyColors.length],
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 5. Drifting Sakura Petals around the Japanese Shrine & Waterfall foothills
    const petalColors = ['#fbcfe8', '#f9a8d4', '#fdf2f8', '#f472b6'];
    for (let i = 0; i < 24; i++) {
      this.petals.push({
        x: (5 + Math.random() * 20) * TILE_SIZE,
        y: (6 + Math.random() * 14) * TILE_SIZE,
        vx: 0.25 + Math.random() * 0.32,
        vy: 0.18 + Math.random() * 0.22,
        size: i % 3 === 0 ? 4 : 3,
        swayPhase: Math.random() * Math.PI * 2,
        color: petalColors[i % petalColors.length],
      });
    }

    // 6. Night Fireflies (and subtle golden pollen)
    for (let i = 0; i < 36; i++) {
      this.fireflies.push({
        x: Math.random() * this.worldW,
        y: (SKY_ROWS + 2) * TILE_SIZE + Math.random() * (this.worldH - (SKY_ROWS + 4) * TILE_SIZE),
        vx: (Math.random() - 0.5) * 0.38,
        vy: -0.14 - Math.random() * 0.22,
        size: 2 + Math.random() * 2,
        alpha: 0.35 + Math.random() * 0.5,
        pulseSpeed: 0.035 + Math.random() * 0.045,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  public update(dt: number, nightFactor: number) {
    // Update clouds
    for (const c of this.clouds) {
      c.x += c.speed * dt;
      if (c.x - 40 > this.worldW) {
        c.x = -c.width - 40;
      }
    }

    // Update daytime birds
    for (const b of this.birds) {
      b.x += b.vx * dt;
      if (b.x > this.worldW + 60) {
        b.x = -60;
        b.y = 28 + Math.random() * 90;
      }
    }

    // Update daytime butterflies
    for (const bf of this.butterflies) {
      bf.phase += 0.08 * dt;
      bf.x += (bf.vx + Math.sin(bf.phase * 0.6) * 0.25) * dt;
      bf.y += (bf.vy + Math.cos(bf.phase * 0.8) * 0.2) * dt;
      if (bf.x < 120) bf.vx = Math.abs(bf.vx);
      if (bf.x > this.worldW - 120) bf.vx = -Math.abs(bf.vx);
      if (bf.y < (SKY_ROWS + 3) * TILE_SIZE) bf.vy = Math.abs(bf.vy);
      if (bf.y > this.worldH - 120) bf.vy = -Math.abs(bf.vy);
    }

    // Update cherry blossom petals around the shrine
    for (const p of this.petals) {
      p.swayPhase += 0.04 * dt;
      p.x += (p.vx + Math.sin(p.swayPhase) * 0.35) * dt;
      p.y += p.vy * dt;
      if (p.y > 21 * TILE_SIZE || p.x > 26 * TILE_SIZE) {
        p.x = (5 + Math.random() * 17) * TILE_SIZE;
        p.y = (6 + Math.random() * 4) * TILE_SIZE;
      }
    }

    // Update fireflies
    for (const f of this.fireflies) {
      f.phase += f.pulseSpeed * dt;
      f.x += (f.vx + Math.sin(f.phase * 0.5) * 0.15) * dt;
      f.y += f.vy * dt;
      if (f.y < (SKY_ROWS + 1) * TILE_SIZE) f.y = this.worldH - 96;
      if (f.x < 64) f.x = this.worldW - 64;
      if (f.x > this.worldW - 64) f.x = 64;
    }

    // Occasional shooting stars during Night mode
    if (nightFactor > 0.55) {
      this.nextShootingStarTimer -= dt;
      if (this.nextShootingStarTimer <= 0) {
        this.spawnShootingStar();
        // ~22% chance to spawn a paired shooting star slightly offset
        if (Math.random() < 0.22) {
          this.spawnShootingStar(true);
        }
        // Wait 6–14 seconds between appearances (occasional, never crowded)
        this.nextShootingStarTimer = 360 + Math.random() * 480;
      }
    }

    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.shootingStars.splice(i, 1);
      }
    }
  }

  private spawnShootingStar(isCompanion = false) {
    const startX = isCompanion && this.shootingStars.length > 0
      ? this.shootingStars[this.shootingStars.length - 1].x - 75 - Math.random() * 40
      : 120 + Math.random() * (this.worldW - 420);
    const startY = isCompanion && this.shootingStars.length > 0
      ? Math.max(8, this.shootingStars[this.shootingStars.length - 1].y + 18 + Math.random() * 14)
      : 10 + Math.random() * 68;

    const speed = 4.6 + Math.random() * 2.2;
    this.shootingStars.push({
      x: startX,
      y: startY,
      vx: speed,
      vy: speed * (0.32 + Math.random() * 0.12),
      life: 0,
      maxLife: 46 + Math.random() * 24,
      length: 48 + Math.random() * 34,
    });
  }

  /**
   * Draw the northern Sky Vista & Layered Pixel-Art Mountain Ranges
   * covering rows 0..SKY_ROWS (and seamless above y=0 if viewport is tall).
   */
  public drawSkyAndMountains(
    ctx: CanvasRenderingContext2D,
    camX: number,
    camY: number,
    viewW: number,
    tick: number,
    nightFactor: number
  ) {
    const horizonBottom = Math.round(this.skyPxH - camY);
    if (horizonBottom <= 0) return;

    const skyTop = Math.min(0, Math.round(-camY));
    const drawH = horizonBottom - skyTop;

    // 1. Sky Vertical Gradient (interpolates smoothly between Day and Night)
    const grad = ctx.createLinearGradient(0, skyTop, 0, horizonBottom);
    grad.addColorStop(0, lerpColor('#2d6da3', '#0d1026', nightFactor));
    grad.addColorStop(0.55, lerpColor('#63a4d6', '#1e1b44', nightFactor));
    grad.addColorStop(1, lerpColor('#b9dff5', '#342c5c', nightFactor));
    ctx.fillStyle = grad;
    ctx.fillRect(0, skyTop, viewW, drawH + 16);

    // 2. Subtle Night Aurora above the distant mountains
    if (nightFactor > 0.15) {
      const auroraAlpha = (nightFactor - 0.15) * 0.22;
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const yBase = horizonBottom - 115 - i * 16;
        ctx.fillStyle = i === 0
          ? `rgba(74, 222, 128, ${auroraAlpha * 0.9})`
          : i === 1
          ? `rgba(56, 189, 248, ${auroraAlpha * 0.85})`
          : `rgba(192, 132, 252, ${auroraAlpha * 0.7})`;
        for (let sx = 0; sx < viewW; sx += 16) {
          const wave = Math.sin((sx + camX * 0.15) * 0.012 + tick * 0.012 + i * 2) * 14;
          const h = 14 + Math.cos((sx + camX * 0.1) * 0.018 + tick * 0.01) * 6;
          ctx.fillRect(sx, Math.round(yBase + wave), 16, Math.round(h));
        }
      }
      ctx.restore();
    }

    // 3. Night Stars
    if (nightFactor > 0.08) {
      const baseStarAlpha = Math.min(1, nightFactor * 1.15);
      for (const s of this.stars) {
        const sx = Math.round(s.x * viewW);
        const sy = Math.round(skyTop + s.y * (horizonBottom - skyTop - 22));
        if (sy < 0 || sy > horizonBottom - 16) continue;
        const twinkle = 0.55 + Math.sin(tick * s.twinkleSpeed + s.twinkleOffset) * 0.45;
        ctx.globalAlpha = baseStarAlpha * twinkle;
        ctx.fillStyle = s.tint;
        ctx.fillRect(sx, sy, s.size, s.size);
      }
      ctx.globalAlpha = 1;
    }

    // 4. Sun (Day) & Crescent/Glowing Moon (Night)
    const celestialX = Math.round(viewW * 0.76);
    if (nightFactor < 0.95) {
      const sunY = Math.round(horizonBottom - 128 + nightFactor * 70);
      const sunAlpha = 1 - nightFactor;
      ctx.save();
      ctx.globalAlpha = sunAlpha;
      const sunGlow = ctx.createRadialGradient(celestialX, sunY, 8, celestialX, sunY, 54);
      sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
      sunGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(celestialX, sunY, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(celestialX - 12, sunY - 12, 24, 24);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(celestialX - 10, sunY - 10, 20, 20);
      ctx.restore();
    }

    if (nightFactor > 0.05) {
      const moonY = Math.round(horizonBottom - 126 + (1 - nightFactor) * 60);
      ctx.save();
      ctx.globalAlpha = nightFactor;
      const moonGlow = ctx.createRadialGradient(celestialX, moonY, 8, celestialX, moonY, 56);
      moonGlow.addColorStop(0, 'rgba(226, 232, 240, 0.5)');
      moonGlow.addColorStop(1, 'rgba(148, 163, 184, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(celestialX, moonY, 56, 0, Math.PI * 2);
      ctx.fill();
      // Pixel moon disc
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.arc(celestialX, moonY, 15, 0, Math.PI * 2);
      ctx.fill();
      // Subtle lunar craters
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(celestialX - 6, moonY - 5, 5, 4);
      ctx.fillRect(celestialX + 3, moonY + 3, 4, 4);
      ctx.fillRect(celestialX - 2, moonY + 6, 3, 2);
      ctx.restore();
    }

    // 5. Shooting Stars (Night sky above the mountain range)
    if (nightFactor > 0.45 && this.shootingStars.length > 0) {
      ctx.save();
      for (const s of this.shootingStars) {
        const sx = Math.round(s.x - camX * 0.35);
        const sy = Math.round(s.y - camY * 0.3);
        const progress = s.life / s.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const alpha = fade * nightFactor;

        const norm = Math.hypot(s.vx, s.vy) || 1;
        const tailX = sx - (s.vx / norm) * s.length;
        const tailY = sy - (s.vy / norm) * s.length;

        const streak = ctx.createLinearGradient(sx, sy, tailX, tailY);
        streak.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        streak.addColorStop(0.35, `rgba(186, 230, 253, ${alpha * 0.7})`);
        streak.addColorStop(1, 'rgba(186, 230, 253, 0)');

        ctx.strokeStyle = streak;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Crisp glowing pixel star head
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
      }
      ctx.restore();
    }

    // 6. Drifting Pixel Clouds
    const cloudColor = lerpColor('#f8fafc', '#475569', nightFactor);
    const cloudShade = lerpColor('#cbd5e1', '#334155', nightFactor);
    ctx.save();
    ctx.globalAlpha = lerp(0.88, 0.34, nightFactor);
    for (const c of this.clouds) {
      const cx = Math.round(c.x - camX * 0.28);
      const cy = Math.round(c.y - camY * 0.2);
      if (cx + c.width < -20 || cx > viewW + 20 || cy > horizonBottom) continue;
      ctx.fillStyle = cloudShade;
      ctx.fillRect(cx + 4, cy + 4, c.width - 8, c.height);
      ctx.fillStyle = cloudColor;
      ctx.fillRect(cx, cy + 2, c.width, c.height - 4);
      ctx.fillRect(cx + 12, cy - 5, c.width - 24, 9);
      ctx.fillRect(cx + 22, cy - 9, Math.max(12, c.width - 48), 6);
    }
    ctx.restore();

    // 7. Distant Flying Birds (Day mode only)
    if (nightFactor < 0.6) {
      const birdAlpha = Math.max(0, 1 - nightFactor * 1.6);
      ctx.save();
      ctx.globalAlpha = birdAlpha;
      ctx.fillStyle = '#1e293b';
      for (const b of this.birds) {
        const bx = Math.round(b.x - camX * 0.45);
        const by = Math.round(b.y - camY * 0.25);
        if (bx < -20 || bx > viewW + 20 || by > horizonBottom - 20) continue;
        const wingUp = Math.sin(tick * 0.14 + b.flapOffset) > 0;
        const s = b.scale;
        ctx.fillRect(bx, by, 3 * s, 2 * s);
        if (wingUp) {
          ctx.fillRect(bx - 4 * s, by - 2 * s, 4 * s, 2 * s);
          ctx.fillRect(bx + 3 * s, by - 2 * s, 4 * s, 2 * s);
        } else {
          ctx.fillRect(bx - 4 * s, by + 2 * s, 4 * s, 2 * s);
          ctx.fillRect(bx + 3 * s, by + 2 * s, 4 * s, 2 * s);
        }
      }
      ctx.restore();
    }

    // 8. Layered Pixel-Art Mountain Ranges (3 atmospheric depth planes)
    // Far muted peaks
    this.drawMountainLayer(ctx, horizonBottom, camX * 0.2, viewW, {
      color: lerpColor('#748cab', '#262b4f', nightFactor),
      snowColor: lerpColor('#e2e8f0', '#64748b', nightFactor),
      peaks: [
        { x: 140, w: 280, h: 122 },
        { x: 430, w: 320, h: 142 },
        { x: 780, w: 300, h: 130 },
        { x: 1120, w: 360, h: 148 },
        { x: 1490, w: 320, h: 128 },
      ],
      hasSnow: true,
    });

    // Mid atmospheric ridge
    this.drawMountainLayer(ctx, horizonBottom, camX * 0.35, viewW, {
      color: lerpColor('#4f736e', '#1f2d40', nightFactor),
      snowColor: lerpColor('#cbd5e1', '#475569', nightFactor),
      peaks: [
        { x: 40, w: 250, h: 92 },
        { x: 310, w: 290, h: 108 },
        { x: 640, w: 240, h: 86 },
        { x: 930, w: 300, h: 110 },
        { x: 1290, w: 280, h: 96 },
        { x: 1580, w: 260, h: 88 },
      ],
      hasSnow: false,
    });

    // Foreground pine-studded foothills
    this.drawMountainLayer(ctx, horizonBottom, camX * 0.52, viewW, {
      color: lerpColor('#355e3b', '#17282b', nightFactor),
      snowColor: '#000000',
      peaks: [
        { x: 100, w: 230, h: 58 },
        { x: 380, w: 260, h: 66 },
        { x: 690, w: 220, h: 52 },
        { x: 960, w: 280, h: 64 },
        { x: 1280, w: 250, h: 60 },
        { x: 1540, w: 240, h: 56 },
      ],
      hasSnow: false,
    });

    // Soft atmospheric valley mist at base of mountains
    const mistGrad = ctx.createLinearGradient(0, horizonBottom - 26, 0, horizonBottom + 12);
    mistGrad.addColorStop(0, 'rgba(255,255,255,0)');
    mistGrad.addColorStop(1, nightFactor > 0.5
      ? `rgba(71, 85, 105, ${0.18 + nightFactor * 0.12})`
      : 'rgba(226, 240, 250, 0.28)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, horizonBottom - 26, viewW, 38);
  }

  private drawMountainLayer(
    ctx: CanvasRenderingContext2D,
    baseY: number,
    scrollX: number,
    viewW: number,
    opts: {
      color: string;
      snowColor: string;
      peaks: { x: number; w: number; h: number }[];
      hasSnow: boolean;
    }
  ) {
    const step = 8; // crisp pixel-stepped mountain contour
    for (const p of opts.peaks) {
      const centerX = p.x - scrollX;
      if (centerX + p.w / 2 < -40 || centerX - p.w / 2 > viewW + 40) continue;

      ctx.fillStyle = opts.color;
      for (let ox = -p.w / 2; ox < p.w / 2; ox += step) {
        const ratio = 1 - Math.abs(ox) / (p.w / 2);
        const h = Math.max(0, Math.round((ratio * p.h) / step) * step);
        if (h <= 0) continue;
        const sx = Math.round(centerX + ox);
        ctx.fillRect(sx, baseY - h, step, h + 14);
      }

      if (opts.hasSnow) {
        ctx.fillStyle = opts.snowColor;
        const capH = Math.round(p.h * 0.34);
        for (let ox = -p.w * 0.22; ox < p.w * 0.22; ox += step) {
          const ratio = 1 - Math.abs(ox) / (p.w / 2);
          const peakTopY = baseY - Math.round((ratio * p.h) / step) * step;
          const capBottomY = baseY - (p.h - capH) + (Math.abs(ox) % 16 === 0 ? 4 : -2);
          if (capBottomY > peakTopY) {
            ctx.fillRect(Math.round(centerX + ox), peakTopY, step, capBottomY - peakTopY);
          }
        }
      }
    }
  }

  /**
   * Draw world-space ambient particles (butterflies, sakura petals, fireflies)
   */
  public drawForegroundParticles(
    ctx: CanvasRenderingContext2D,
    camX: number,
    camY: number,
    viewW: number,
    viewH: number,
    tick: number,
    nightFactor: number
  ) {
    // 1. Cherry blossom petals (visible Day & Night, softer at night)
    ctx.save();
    ctx.globalAlpha = lerp(0.92, 0.55, nightFactor);
    for (const p of this.petals) {
      const px = Math.round(p.x - camX);
      const py = Math.round(p.y - camY);
      if (px < -10 || px > viewW + 10 || py < -10 || py > viewH + 10) continue;
      ctx.fillStyle = p.color;
      ctx.fillRect(px, py, p.size, Math.max(2, p.size - 1));
    }
    ctx.restore();

    // 2. Butterflies (Day mode)
    if (nightFactor < 0.7) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - nightFactor * 1.4);
      for (const bf of this.butterflies) {
        const bx = Math.round(bf.x - camX);
        const by = Math.round(bf.y - camY);
        if (bx < -10 || bx > viewW + 10 || by < -10 || by > viewH + 10) continue;
        const wingOpen = Math.sin(bf.phase * 2.2) > 0;
        ctx.fillStyle = bf.color;
        if (wingOpen) {
          ctx.fillRect(bx - 3, by - 1, 2, 3);
          ctx.fillRect(bx + 1, by - 1, 2, 3);
        } else {
          ctx.fillRect(bx - 1, by - 2, 2, 3);
        }
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(bx, by, 1, 2);
      }
      ctx.restore();
    }

    // 3. Fireflies (Night mode) + very soft golden pollen (Day mode)
    for (const f of this.fireflies) {
      const fx = Math.round(f.x - camX);
      const fy = Math.round(f.y - camY);
      if (fx < -20 || fx > viewW + 20 || fy < -20 || fy > viewH + 20) continue;
      const pulse = 0.45 + Math.sin(f.phase) * 0.55;
      if (nightFactor > 0.2) {
        const glowAlpha = pulse * f.alpha * nightFactor;
        ctx.fillStyle = `rgba(253, 224, 71, ${glowAlpha * 0.28})`;
        ctx.fillRect(fx - 3, fy - 3, f.size + 6, f.size + 6);
        ctx.fillStyle = `rgba(254, 240, 138, ${Math.min(1, glowAlpha * 1.3)})`;
        ctx.fillRect(fx, fy, f.size, f.size);
      } else {
        ctx.fillStyle = `rgba(254, 249, 195, ${pulse * 0.35})`;
        ctx.fillRect(fx, fy, 2, 2);
      }
    }
  }

  /**
   * Draw smooth Day/Night ambient lighting wash over the world.
   */
  public drawLightingOverlay(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    viewH: number,
    nightFactor: number
  ) {
    ctx.save();

    // Subtle global night tint (keeps scenery crisp & readable, atmospheric indigo-purple)
    if (nightFactor > 0.01) {
      ctx.fillStyle = `rgba(18, 20, 56, ${nightFactor * 0.46})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    // Soft warm sunlight shafts (Day) vs cool moonlight vignette (Night)
    const vig = ctx.createRadialGradient(
      viewW / 2,
      viewH / 2,
      Math.min(viewW, viewH) * 0.3,
      viewW / 2,
      viewH / 2,
      Math.max(viewW, viewH) * 0.72
    );

    if (nightFactor < 0.5) {
      const dayAmt = 1 - nightFactor * 2;
      vig.addColorStop(0, `rgba(254, 243, 199, ${0.07 * dayAmt})`);
      vig.addColorStop(1, `rgba(30, 58, 95, ${0.1 * dayAmt})`);
    } else {
      const nightAmt = (nightFactor - 0.5) * 2;
      vig.addColorStop(0, `rgba(148, 163, 255, ${0.04 * nightAmt})`);
      vig.addColorStop(1, `rgba(10, 10, 32, ${0.32 * nightAmt})`);
    }

    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewW, viewH);
    ctx.restore();
  }
}
