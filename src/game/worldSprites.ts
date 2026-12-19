import { TILE_SIZE } from './constants';
import { drawEntityShadow } from './sprites';

/**
 * Extended Pixel-Art Tile & Landmark Renderers for the Expanded World:
 * - Stone shrine flagstones, mountain cliff walls, flowing stream, wooden bridges, mossy path
 * - Animated mountain waterfall & plunge pool mist
 * - Japanese shrine, red Torii gate, cherry blossom trees, bamboo, stone lanterns
 * - Glowing Hall of Ideals stone tablets
 */

export function drawExtendedTile(
  ctx: CanvasRenderingContext2D,
  tileType: number,
  screenX: number,
  screenY: number,
  tick: number,
  col: number,
  row: number
) {
  switch (tileType) {
    case 5: {
      // Shrine Flagstone / Stone Staircase
      const isStair = row >= 14 && row <= 17 && (col === 13 || col === 14);
      ctx.fillStyle = '#9aa0a6';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      if (isStair) {
        // Horizontal stone steps with front shadow edge
        for (let sy = 0; sy < TILE_SIZE; sy += 8) {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(screenX, screenY + sy, TILE_SIZE, 2);
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(screenX, screenY + sy + 2, TILE_SIZE, 4);
          ctx.fillStyle = '#475569';
          ctx.fillRect(screenX, screenY + sy + 6, TILE_SIZE, 2);
        }
        // Subtle moss along stair edges
        if (col === 13) {
          ctx.fillStyle = '#4d7c0f';
          ctx.fillRect(screenX, screenY + 4, 3, 5);
          ctx.fillRect(screenX, screenY + 20, 2, 6);
        } else {
          ctx.fillStyle = '#4d7c0f';
          ctx.fillRect(screenX + 29, screenY + 12, 3, 5);
        }
      } else {
        // Flat carved stone courtyard slabs
        ctx.fillStyle = (col + row) % 2 === 0 ? '#aeb4bc' : '#a1a7b0';
        ctx.fillRect(screenX + 1, screenY + 1, TILE_SIZE - 2, TILE_SIZE - 2);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(screenX + 2, screenY + 2, TILE_SIZE - 4, 2);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(screenX, screenY + TILE_SIZE - 1, TILE_SIZE, 1);
        ctx.fillRect(screenX + TILE_SIZE - 1, screenY, 1, TILE_SIZE);
        // Occasional warm moss tuft between slabs
        if ((col * 5 + row * 11) % 9 === 0) {
          ctx.fillStyle = '#65a30d';
          ctx.fillRect(screenX + 1, screenY + 28, 5, 3);
        }
      }
      break;
    }

    case 6: {
      // Mountain Cliff / Layered Rock Wall
      ctx.fillStyle = '#475569';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = '#334155';
      ctx.fillRect(screenX, screenY + 16, TILE_SIZE, 16);

      // Stepped rock face facets
      ctx.fillStyle = '#64748b';
      ctx.fillRect(screenX + 2, screenY + 2, 12, 12);
      ctx.fillRect(screenX + 18, screenY + 6, 12, 10);
      ctx.fillStyle = '#475569';
      ctx.fillRect(screenX + 4, screenY + 18, 14, 10);
      ctx.fillRect(screenX + 20, screenY + 20, 10, 10);

      // Grassy cliff cap along top ridge tiles
      if ((col * 3 + row) % 2 === 0) {
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(screenX, screenY, TILE_SIZE, 4);
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(screenX + 3, screenY, 10, 3);
      }
      // Subtle rock highlight
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(screenX + 4, screenY + 5, 6, 2);
      break;
    }

    case 7: {
      // Flowing Mountain Stream & Plunge Pool Water
      ctx.fillStyle = '#25638f';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      const flow = (tick * 0.9 + row * 12) % TILE_SIZE;
      ctx.fillStyle = '#3890bf';
      ctx.fillRect(screenX + 4, (screenY + flow) % (screenY + TILE_SIZE) < screenY ? screenY : screenY + ((flow) % 24), 7, 8);
      ctx.fillRect(screenX + 18, screenY + ((flow + 12) % 24), 8, 7);

      // Bright foam ripples near plunge pool (rows 12..14)
      if (row >= 12 && row <= 14) {
        const foam = Math.sin(tick * 0.14 + col * 1.3 + row) * 2;
        ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
        ctx.fillRect(screenX + 4 + foam, screenY + 6, 10, 3);
        ctx.fillRect(screenX + 16 - foam, screenY + 20, 12, 3);
      } else {
        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect(screenX + 6, screenY + ((flow + 2) % 26), 2, 5);
        ctx.fillRect(screenX + 22, screenY + ((flow + 15) % 26), 2, 4);
      }
      break;
    }

    case 8: {
      // Cozy Wooden Bridge Planks over Stream
      ctx.fillStyle = '#25638f';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Side support beams
      ctx.fillStyle = '#4a2c16';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Warm oak planks
      for (let px = 1; px < TILE_SIZE; px += 8) {
        ctx.fillStyle = px % 16 === 1 ? '#925d36' : '#804f2c';
        ctx.fillRect(screenX + px, screenY + 2, 6, TILE_SIZE - 4);
        ctx.fillStyle = '#b0784a';
        ctx.fillRect(screenX + px, screenY + 2, 6, 2);
      }
      // Subtle top/bottom rail shadow
      ctx.fillStyle = '#3b2110';
      ctx.fillRect(screenX, screenY, TILE_SIZE, 3);
      ctx.fillRect(screenX, screenY + TILE_SIZE - 3, TILE_SIZE, 3);
      // Rail posts on outer bridge edges (left col 25/26, right col 29/30)
      if (col === 25 || col === 26 || col === 29 || col === 30) {
        ctx.fillStyle = '#5c3820';
        ctx.fillRect(screenX + (col <= 26 ? 2 : 24), screenY + 1, 6, 6);
        ctx.fillStyle = '#a06a3f';
        ctx.fillRect(screenX + (col <= 26 ? 3 : 25), screenY + 1, 4, 2);
      }
      break;
    }

    case 9: {
      // Mossy Secret Forest Stepping Path (leading up toward the Shrine)
      ctx.fillStyle = (col + row) % 2 === 0 ? '#417837' : '#3d7033';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Irregular mossy stepping stones
      const ox = ((col * 7 + row * 13) % 5);
      const oy = ((col * 11 + row * 3) % 4);
      ctx.fillStyle = '#8b959e';
      ctx.fillRect(screenX + 5 + ox, screenY + 4 + oy, 18, 12);
      ctx.fillRect(screenX + 8 - (ox % 3), screenY + 19, 14, 9);
      ctx.fillStyle = '#b4bdc7';
      ctx.fillRect(screenX + 7 + ox, screenY + 5 + oy, 12, 3);
      // Tiny moss dots
      ctx.fillStyle = '#65a30d';
      ctx.fillRect(screenX + 4, screenY + 16, 3, 2);
      ctx.fillRect(screenX + 24, screenY + 10, 3, 2);
      break;
    }
  }
}

/**
 * Draw Animated Mountain Waterfall plunging from row 6..11 at cols 26..29
 */
export function drawWaterfall(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 4 * TILE_SIZE; // 128px
  const h = 6 * TILE_SIZE; // 192px

  // Rocky canyon edges framing waterfall
  ctx.fillStyle = '#334155';
  ctx.fillRect(screenX - 10, screenY, 14, h);
  ctx.fillRect(screenX + w - 4, screenY, 14, h);
  ctx.fillStyle = '#475569';
  ctx.fillRect(screenX - 8, screenY + 12, 10, 30);
  ctx.fillRect(screenX + w - 2, screenY + 24, 10, 36);

  // Main waterfall body gradient
  const grad = ctx.createLinearGradient(screenX, screenY, screenX + w, screenY);
  grad.addColorStop(0, '#1e6a9c');
  grad.addColorStop(0.2, '#38bdf8');
  grad.addColorStop(0.5, '#7dd3fc');
  grad.addColorStop(0.8, '#38bdf8');
  grad.addColorStop(1, '#1e6a9c');
  ctx.fillStyle = grad;
  ctx.fillRect(screenX, screenY, w, h);

  // Top crest curling foam
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(screenX + 2, screenY, w - 4, 8);
  ctx.fillStyle = '#ffffff';
  for (let fx = 6; fx < w - 10; fx += 18) {
    const bob = Math.sin(tick * 0.12 + fx) * 2;
    ctx.fillRect(screenX + fx, screenY + 2 + bob, 10, 4);
  }

  // Animated cascading vertical white streaks
  const speed = tick * 3.1;
  for (let i = 0; i < 12; i++) {
    const sx = screenX + 8 + i * 10;
    const len = 18 + (i % 4) * 10;
    const yPos = ((speed + i * 37) % (h - 8));
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(224, 242, 254, 0.55)';
    ctx.fillRect(sx, screenY + yPos, i % 2 === 0 ? 4 : 3, Math.min(len, h - yPos));
  }

  // Splash mist billows at the base (row 11..12)
  for (let i = 0; i < 7; i++) {
    const mx = screenX + 12 + i * 17 + Math.sin(tick * 0.06 + i * 1.4) * 5;
    const my = screenY + h - 4 - ((tick * 0.45 + i * 11) % 18);
    const radius = 8 + (i % 3) * 4;
    const alpha = Math.max(0.18, 0.65 - (screenY + h - my) / 28);
    ctx.fillStyle = `rgba(240, 249, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isNearby) {
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 2, screenY + h - 18, w - 4, 18);
  }
}

/**
 * Draw Cherry Blossom (Sakura) Tree
 */
export function drawCherryBlossomTree(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  seed: number
) {
  const sway = Math.sin(tick * 0.025 + seed) * 1.5;
  drawEntityShadow(ctx, screenX + 32, screenY + 46, 28, 11);

  // Dark curving trunk
  ctx.fillStyle = '#4a3228';
  ctx.fillRect(screenX + 25, screenY + 18, 14, 28);
  ctx.fillStyle = '#332018';
  ctx.fillRect(screenX + 25, screenY + 18, 4, 28);

  // Blossom canopy tiers
  const cx = screenX + 32 + sway;
  ctx.fillStyle = '#be185d';
  ctx.beginPath();
  ctx.arc(cx, screenY + 12, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f472b6';
  ctx.beginPath();
  ctx.arc(cx - 12, screenY + 10, 18, 0, Math.PI * 2);
  ctx.arc(cx + 12, screenY + 10, 18, 0, Math.PI * 2);
  ctx.arc(cx, screenY - 2, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fbcfe8';
  ctx.beginPath();
  ctx.arc(cx - 8, screenY + 2, 13, 0, Math.PI * 2);
  ctx.arc(cx + 10, screenY + 4, 11, 0, Math.PI * 2);
  ctx.arc(cx, screenY - 8, 12, 0, Math.PI * 2);
  ctx.fill();

  // Crisp sunlit blossom highlights
  ctx.fillStyle = '#fdf2f8';
  ctx.fillRect(cx - 12, screenY - 4, 6, 4);
  ctx.fillRect(cx + 4, screenY - 12, 6, 4);
  ctx.fillRect(cx + 14, screenY + 4, 5, 3);
}

/**
 * Draw Tall Segmented Bamboo Cluster
 */
export function drawBambooCluster(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  seed: number
) {
  drawEntityShadow(ctx, screenX + 16, screenY + 28, 12, 5);
  const sway = Math.sin(tick * 0.03 + seed) * 1.4;

  const stalks = [
    { ox: 8, h: 42, color: '#15803d', hi: '#4ade80' },
    { ox: 15, h: 52, color: '#166534', hi: '#22c55e' },
    { ox: 22, h: 38, color: '#15803d', hi: '#4ade80' },
  ];

  stalks.forEach((s, i) => {
    const x = screenX + s.ox + sway * (0.6 + i * 0.15);
    ctx.fillStyle = s.color;
    ctx.fillRect(x, screenY + 28 - s.h, 4, s.h);
    ctx.fillStyle = s.hi;
    ctx.fillRect(x, screenY + 28 - s.h, 1, s.h);
    // Bamboo nodes
    ctx.fillStyle = '#bbf7d0';
    for (let ny = 10; ny < s.h; ny += 10) {
      ctx.fillRect(x - 1, screenY + 28 - ny, 6, 1.5);
    }
    // Delicate leaf sprays
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x + 4, screenY + 28 - s.h + 4, 7, 2);
    ctx.fillRect(x - 6, screenY + 28 - s.h + 10, 7, 2);
  });
}

/**
 * Draw Traditional Japanese Stone Lantern (Tōrō)
 */
export function drawStoneLantern(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  nightFactor: number
) {
  drawEntityShadow(ctx, screenX + 16, screenY + 30, 10, 4);

  // Pedestal base
  ctx.fillStyle = '#64748b';
  ctx.fillRect(screenX + 10, screenY + 24, 12, 6);
  ctx.fillRect(screenX + 13, screenY + 14, 6, 10);
  // Light box
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(screenX + 9, screenY + 6, 14, 8);

  // Warm flame glow (brighter at night!)
  const flicker = 0.8 + Math.sin(tick * 0.11 + screenX) * 0.2;
  const glowRadius = 18 + nightFactor * 26;
  const glowAlpha = (0.28 + nightFactor * 0.52) * flicker;
  const grad = ctx.createRadialGradient(screenX + 16, screenY + 10, 2, screenX + 16, screenY + 10, glowRadius);
  grad.addColorStop(0, `rgba(253, 224, 71, ${glowAlpha})`);
  grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(screenX + 16, screenY + 10, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef08a';
  ctx.fillRect(screenX + 12, screenY + 8, 8, 5);

  // Wide stone cap roof
  ctx.fillStyle = '#475569';
  ctx.fillRect(screenX + 5, screenY + 3, 22, 4);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(screenX + 9, screenY, 14, 3);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(screenX + 14, screenY - 3, 4, 3);
}

/**
 * Draw Traditional Red Torii Gate spanning cols 12..15 at row 16
 */
export function drawToriiGate(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number
) {
  const w = 4 * TILE_SIZE; // 128px

  // Shadows under both pillars
  drawEntityShadow(ctx, screenX + 16, screenY + 30, 12, 5);
  drawEntityShadow(ctx, screenX + w - 16, screenY + 30, 12, 5);

  // Dark stone base collars
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(screenX + 10, screenY + 16, 14, 16);
  ctx.fillRect(screenX + w - 24, screenY + 16, 14, 16);

  // Vermilion red pillars
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(screenX + 12, screenY - 40, 10, 56);
  ctx.fillRect(screenX + w - 22, screenY - 40, 10, 56);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(screenX + 19, screenY - 40, 3, 56);
  ctx.fillRect(screenX + w - 15, screenY - 40, 3, 56);

  // Lower horizontal tie beam (nuki)
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(screenX, screenY - 28, w, 8);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(screenX + 2, screenY - 28, w - 4, 2);

  // Top lintel (kasagi) with dark curved cap
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(screenX - 10, screenY - 44, w + 20, 9);
  ctx.fillStyle = '#18181b';
  ctx.fillRect(screenX - 14, screenY - 50, w + 28, 7);
  // Upward-curving wing tips
  ctx.fillRect(screenX - 18, screenY - 54, 10, 6);
  ctx.fillRect(screenX + w + 8, screenY - 54, 10, 6);

  // Center golden name plaque (gakuzuka)
  ctx.fillStyle = '#18181b';
  ctx.fillRect(screenX + w / 2 - 11, screenY - 40, 22, 18);
  ctx.strokeStyle = '#fbb938';
  ctx.lineWidth = 2;
  ctx.strokeRect(screenX + w / 2 - 11, screenY - 40, 22, 18);
  ctx.fillStyle = '#fbb938';
  ctx.fillRect(screenX + w / 2 - 2, screenY - 35, 4, 8);
}

/**
 * Draw Japanese-Inspired Mountain Shrine ("Hall of Ideals")
 * Positioned at cols 12..16, rows 7..9
 */
export function drawMountainShrine(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  nightFactor: number,
  isNearby: boolean
) {
  const w = 5 * TILE_SIZE; // 160px
  const h = 3 * TILE_SIZE; // 96px

  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 4, w / 2 + 8, 12);

  // Stone foundation platform
  ctx.fillStyle = '#64748b';
  ctx.fillRect(screenX + 6, screenY + h - 18, w - 12, 16);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(screenX + 6, screenY + h - 18, w - 12, 3);

  // Wooden shrine walls & warm glowing interior shoji screens
  ctx.fillStyle = '#4a2c18';
  ctx.fillRect(screenX + 18, screenY + 34, w - 36, h - 50);

  const glow = 0.65 + nightFactor * 0.32 + Math.sin(tick * 0.04) * 0.06;
  ctx.fillStyle = `rgba(254, 240, 138, ${glow})`;
  ctx.fillRect(screenX + 32, screenY + 42, 22, 24);
  ctx.fillRect(screenX + w - 54, screenY + 42, 22, 24);

  // Vermilion shrine pillars
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(screenX + 16, screenY + 32, 8, h - 48);
  ctx.fillRect(screenX + w - 24, screenY + 32, 8, h - 48);
  ctx.fillRect(screenX + 58, screenY + 32, 6, h - 48);
  ctx.fillRect(screenX + w - 64, screenY + 32, 6, h - 48);

  // Center doorway & warm inner sanctuary light
  ctx.fillStyle = `rgba(253, 224, 71, ${0.42 + nightFactor * 0.48})`;
  ctx.fillRect(screenX + 64, screenY + 38, w - 128, h - 54);

  // Shimenawa sacred rope & white zigzag paper streamers (shide)
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(screenX + 58, screenY + 34, w - 116, 4);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(screenX + 68, screenY + 38, 3, 6);
  ctx.fillRect(screenX + w / 2 - 1, screenY + 38, 3, 7);
  ctx.fillRect(screenX + w - 71, screenY + 38, 3, 6);

  // Hanging brass bell (suzu)
  ctx.fillStyle = '#fbb938';
  ctx.beginPath();
  ctx.arc(screenX + w / 2, screenY + 48, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Traditional curved dark-slate tiled roof
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(screenX - 10, screenY + 36);
  ctx.lineTo(screenX + 22, screenY + 8);
  ctx.lineTo(screenX + w - 22, screenY + 8);
  ctx.lineTo(screenX + w + 10, screenY + 36);
  ctx.closePath();
  ctx.fill();

  // Roof highlight ridge & golden crest finial
  ctx.fillStyle = '#334155';
  ctx.fillRect(screenX + 18, screenY + 5, w - 36, 6);
  ctx.fillStyle = '#fbb938';
  ctx.fillRect(screenX + w / 2 - 10, screenY + 1, 20, 5);
  ctx.fillRect(screenX + w / 2 - 3, screenY - 5, 6, 6);

  // Subtle shrine eaves red trim
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(screenX - 6, screenY + 33, w + 12, 3);

  // Wooden offering box & front step
  ctx.fillStyle = '#78350f';
  ctx.fillRect(screenX + w / 2 - 18, screenY + h - 22, 36, 12);
  ctx.fillStyle = '#92400e';
  ctx.fillRect(screenX + w / 2 - 16, screenY + h - 21, 32, 3);

  // Mystical soft aura at night
  if (nightFactor > 0.2) {
    const aura = ctx.createRadialGradient(
      screenX + w / 2,
      screenY + 52,
      10,
      screenX + w / 2,
      screenY + 52,
      78
    );
    aura.addColorStop(0, `rgba(253, 224, 71, ${0.18 * nightFactor})`);
    aura.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(screenX + w / 2, screenY + 52, 78, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isNearby) {
    ctx.strokeStyle = '#fbb938';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 60, screenY + 34, w - 120, h - 48);
  }
}

/**
 * Draw Glowing Stone Ideal Inscription Tablet inside the Hall of Ideals
 */
export function drawIdealTablet(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  accent: string,
  tick: number,
  nightFactor: number,
  isNearby: boolean,
  isDiscovered: boolean
) {
  const cx = screenX + 16;
  const cy = screenY + 14;

  drawEntityShadow(ctx, cx, screenY + 29, 10, 4);

  // Soft glowing aura (richer at night or when hovered/discovered)
  const pulse = 0.72 + Math.sin(tick * 0.08 + screenX * 0.1) * 0.28;
  const auraR = (isNearby ? 28 : 20) + nightFactor * 8;
  ctx.save();
  ctx.globalAlpha = (isDiscovered ? 0.34 : 0.22 + nightFactor * 0.2) * pulse;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Carved stone stele
  ctx.fillStyle = '#334155';
  ctx.fillRect(screenX + 7, screenY + 6, 18, 22);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(screenX + 9, screenY + 3, 14, 22);
  ctx.fillStyle = '#475569';
  ctx.fillRect(screenX + 5, screenY + 25, 22, 5);

  // Glowing carved rune line
  ctx.save();
  ctx.globalAlpha = 0.65 + pulse * 0.35;
  ctx.fillStyle = accent;
  ctx.fillRect(cx - 1.5, screenY + 7, 3, 12);
  ctx.fillRect(cx - 4, screenY + 11, 8, 2);
  ctx.restore();

  if (isNearby) {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 4, screenY + 2, 24, 28);
  }
}

/**
 * Draw Mossy Mountain Boulder
 */
export function drawMountainRock(ctx: CanvasRenderingContext2D, screenX: number, screenY: number) {
  drawEntityShadow(ctx, screenX + 16, screenY + 26, 12, 5);

  ctx.fillStyle = '#475569';
  ctx.fillRect(screenX + 5, screenY + 12, 22, 14);
  ctx.fillRect(screenX + 9, screenY + 7, 14, 6);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(screenX + 8, screenY + 9, 12, 8);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(screenX + 10, screenY + 9, 6, 3);
  // Subtle moss cap
  ctx.fillStyle = '#4d7c0f';
  ctx.fillRect(screenX + 8, screenY + 8, 5, 2);
}
