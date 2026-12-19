import { TILE_SIZE, WORLD_OFFSET_X, WORLD_OFFSET_Y } from './constants';
import { Direction } from '../types';

/**
 * Procedural Pixel-Art Renderer.
 * Draws crisp, authentic 2D pixel-art tiles and characters directly to HTML Canvas
 * without relying on external image asset loading, ensuring 100% uptime, zero 404s,
 * and instant responsive crisp rendering.
 */

// Draw an authentic drop shadow under entities
export function drawEntityShadow(ctx: CanvasRenderingContext2D, x: number, y: number, radiusX = 10, radiusY = 5) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 10, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw base ground tiles
 */
export function drawTile(
  ctx: CanvasRenderingContext2D,
  tileType: number,
  screenX: number,
  screenY: number,
  tick: number,
  col: number,
  row: number
) {
  switch (tileType) {
    case 0: // Grass
      ctx.fillStyle = (col + row) % 2 === 0 ? '#437c38' : '#3f7534';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Subtle grass blades on pseudo-random tiles
      if ((col * 7 + row * 13) % 5 === 0) {
        ctx.fillStyle = '#4f8f43';
        ctx.fillRect(screenX + 6, screenY + 12, 2, 4);
        ctx.fillRect(screenX + 8, screenY + 10, 2, 6);
        ctx.fillRect(screenX + 20, screenY + 18, 2, 5);
      } else if ((col * 11 + row * 3) % 7 === 0) {
        ctx.fillStyle = '#36662c';
        ctx.fillRect(screenX + 14, screenY + 8, 2, 4);
      }
      break;

    case 1: // Cobblestone / Dirt Path
      ctx.fillStyle = '#8f7652';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Stone pavers
      ctx.fillStyle = '#a18761';
      ctx.fillRect(screenX + 2, screenY + 2, 12, 12);
      ctx.fillRect(screenX + 16, screenY + 4, 14, 10);
      ctx.fillRect(screenX + 4, screenY + 16, 12, 13);
      ctx.fillRect(screenX + 18, screenY + 16, 11, 12);

      // Dark grout / cracks
      ctx.fillStyle = '#6e583c';
      ctx.fillRect(screenX + 14, screenY, 2, TILE_SIZE);
      ctx.fillRect(screenX, screenY + 14, TILE_SIZE, 2);

      // Highlight flecks
      ctx.fillStyle = '#baa076';
      ctx.fillRect(screenX + 3, screenY + 3, 3, 2);
      ctx.fillRect(screenX + 17, screenY + 5, 3, 2);
      break;

    case 2: // Whispering Lotus Pond Water
      ctx.fillStyle = '#2d5e7d';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Gentle animated wave shimmers
      const waveOffset = Math.sin(tick * 0.04 + col + row) * 3;
      ctx.fillStyle = '#3a759c';
      ctx.fillRect(screenX + 2, screenY + 8 + waveOffset, 12, 3);
      ctx.fillRect(screenX + 16, screenY + 20 - waveOffset, 14, 3);

      ctx.fillStyle = '#5ba5ce';
      ctx.fillRect(screenX + 4, screenY + 9 + waveOffset, 6, 1);
      ctx.fillRect(screenX + 18, screenY + 21 - waveOffset, 7, 1);

      // Detailed Multi-Layered Lotus Blossom on Select Lilypads
      if (
        (col === 20 + WORLD_OFFSET_X && row === 15 + WORLD_OFFSET_Y) ||
        (col === 23 + WORLD_OFFSET_X && row === 17 + WORLD_OFFSET_Y) ||
        (col === 21 + WORLD_OFFSET_X && row === 17 + WORLD_OFFSET_Y)
      ) {
        const lx = screenX + 16;
        const ly = screenY + 16 + Math.sin(tick * 0.03 + col) * 1.5;

        // 1. Soft expanding water ripple ring
        const rippleR = 12 + ((tick * 0.25) % 10);
        const rippleAlpha = Math.max(0, 0.4 - (rippleR - 12) / 25);
        ctx.strokeStyle = `rgba(91, 165, 206, ${rippleAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 2, rippleR, rippleR * 0.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        // 2. Broad green lily pad with characteristic cleft notch
        ctx.fillStyle = '#166534';
        ctx.beginPath();
        ctx.ellipse(lx, ly + 1, 11, 7, 0, 0.2, Math.PI * 1.85);
        ctx.fill();

        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(lx, ly, 10, 6, 0, 0.2, Math.PI * 1.85);
        ctx.fill();

        // Lilypad radial leaf vein
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx - 6, ly - 2);
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 6, ly - 2);
        ctx.stroke();

        // 3. Multi-Tiered Layered Lotus Flower
        // Outer rose petals
        ctx.fillStyle = '#be185d';
        ctx.beginPath();
        ctx.arc(lx - 4, ly - 2, 3.5, 0, Math.PI * 2);
        ctx.arc(lx + 4, ly - 2, 3.5, 0, Math.PI * 2);
        ctx.arc(lx, ly - 5, 4, 0, Math.PI * 2);
        ctx.fill();

        // Mid soft pink petals
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(lx - 2.5, ly - 3, 3, 0, Math.PI * 2);
        ctx.arc(lx + 2.5, ly - 3, 3, 0, Math.PI * 2);
        ctx.arc(lx, ly - 4, 3, 0, Math.PI * 2);
        ctx.fill();

        // Cream white petal highlights
        ctx.fillStyle = '#fdf2f8';
        ctx.fillRect(lx - 1, ly - 6, 2, 2);
        ctx.fillRect(lx - 3, ly - 4, 1, 2);
        ctx.fillRect(lx + 2, ly - 4, 1, 2);

        // Center golden stamen / pollen
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(lx, ly - 1, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#b45309';
        ctx.fillRect(lx - 0.5, ly - 1.5, 1, 1);
      }
      break;

    case 3: // Wooden Decking
      ctx.fillStyle = '#6f482d';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Wood plank lines
      ctx.fillStyle = '#875938';
      ctx.fillRect(screenX, screenY + 1, TILE_SIZE, 6);
      ctx.fillRect(screenX, screenY + 9, TILE_SIZE, 6);
      ctx.fillRect(screenX, screenY + 17, TILE_SIZE, 6);
      ctx.fillRect(screenX, screenY + 25, TILE_SIZE, 6);

      // Nail dots
      ctx.fillStyle = '#4a301e';
      ctx.fillRect(screenX + 3, screenY + 3, 2, 2);
      ctx.fillRect(screenX + 27, screenY + 11, 2, 2);
      ctx.fillRect(screenX + 5, screenY + 19, 2, 2);
      break;

    case 4: // Flower Meadow Tile
      ctx.fillStyle = '#437c38';
      ctx.fillRect(screenX, screenY, TILE_SIZE, TILE_SIZE);

      // Blossom clusters
      ctx.fillStyle = '#fbb938'; // yellow
      ctx.fillRect(screenX + 6, screenY + 8, 3, 3);
      ctx.fillStyle = '#f43f5e'; // red
      ctx.fillRect(screenX + 22, screenY + 14, 3, 3);
      ctx.fillStyle = '#e0e7ff'; // white
      ctx.fillRect(screenX + 14, screenY + 24, 3, 3);

      // Flower stems
      ctx.fillStyle = '#2d5e28';
      ctx.fillRect(screenX + 7, screenY + 11, 1, 3);
      ctx.fillRect(screenX + 23, screenY + 17, 1, 3);
      ctx.fillRect(screenX + 15, screenY + 27, 1, 3);
      break;
  }
}

/**
 * Draw Pine / Deciduous Trees
 */
export function drawTree(ctx: CanvasRenderingContext2D, screenX: number, screenY: number) {
  // Tree shadow
  drawEntityShadow(ctx, screenX + 32, screenY + 54, 26, 12);

  // Trunk
  ctx.fillStyle = '#5c3922';
  ctx.fillRect(screenX + 24, screenY + 36, 16, 22);
  ctx.fillStyle = '#422817';
  ctx.fillRect(screenX + 24, screenY + 36, 4, 22);

  // Foliage layers (pine/oak hybrid)
  // Bottom tier
  ctx.fillStyle = '#1e4822';
  ctx.beginPath();
  ctx.arc(screenX + 32, screenY + 30, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#28632f';
  ctx.beginPath();
  ctx.arc(screenX + 32, screenY + 28, 24, 0, Math.PI * 2);
  ctx.fill();

  // Mid tier
  ctx.fillStyle = '#347c3d';
  ctx.beginPath();
  ctx.arc(screenX + 32, screenY + 16, 20, 0, Math.PI * 2);
  ctx.fill();

  // Top highlight tier
  ctx.fillStyle = '#43994f';
  ctx.beginPath();
  ctx.arc(screenX + 30, screenY + 12, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#62bf70';
  ctx.fillRect(screenX + 24, screenY + 8, 8, 4);
}

/**
 * Draw Kanav's Cabin (Location A: About Me)
 */
export function drawCabin(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 6 * TILE_SIZE; // 192px
  const h = 5 * TILE_SIZE; // 160px

  // Shadow
  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 6, w / 2 + 6, 16);

  // Cabin walls (Log cabin wood)
  ctx.fillStyle = '#7a4f31';
  ctx.fillRect(screenX + 16, screenY + 60, w - 32, h - 64);

  // Horizontal log lines
  ctx.fillStyle = '#5c3b24';
  for (let y = screenY + 68; y < screenY + h - 10; y += 12) {
    ctx.fillRect(screenX + 16, y, w - 32, 2);
  }

  // Stone foundation
  ctx.fillStyle = '#595d66';
  ctx.fillRect(screenX + 14, screenY + h - 12, w - 28, 12);
  ctx.fillStyle = '#3c3f47';
  ctx.fillRect(screenX + 14, screenY + h - 12, w - 28, 2);

  // Roof (Sloped terra-cotta/wood shingles)
  ctx.fillStyle = '#a6442e';
  ctx.beginPath();
  ctx.moveTo(screenX, screenY + 64);
  ctx.lineTo(screenX + w / 2, screenY + 10);
  ctx.lineTo(screenX + w, screenY + 64);
  ctx.closePath();
  ctx.fill();

  // Roof border / eaves
  ctx.fillStyle = '#752d1d';
  ctx.fillRect(screenX - 4, screenY + 62, w + 8, 6);

  // Roof ridge tiles
  ctx.fillStyle = '#c4573f';
  ctx.beginPath();
  ctx.moveTo(screenX + 16, screenY + 60);
  ctx.lineTo(screenX + w / 2, screenY + 14);
  ctx.lineTo(screenX + w - 16, screenY + 60);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#c4573f';
  ctx.stroke();

  // Chimney & Animated Smoke
  ctx.fillStyle = '#646873';
  ctx.fillRect(screenX + w - 46, screenY + 14, 16, 26);
  ctx.fillStyle = '#454850';
  ctx.fillRect(screenX + w - 48, screenY + 12, 20, 5);

  // Smoke puffs
  const smokePuff1 = (tick * 0.8) % 60;
  const smokePuff2 = (tick * 0.8 + 30) % 60;
  ctx.fillStyle = 'rgba(235, 235, 245, 0.45)';
  ctx.beginPath();
  ctx.arc(screenX + w - 38 + Math.sin(tick * 0.05) * 4, screenY + 10 - smokePuff1 * 0.6, 5 + smokePuff1 * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(screenX + w - 38 + Math.cos(tick * 0.05) * 5, screenY + 10 - smokePuff2 * 0.6, 5 + smokePuff2 * 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Glowing Windows with warm light
  const windowGlow = 0.8 + Math.sin(tick * 0.06) * 0.2;
  ctx.fillStyle = `rgba(255, 225, 125, ${windowGlow})`;
  ctx.fillRect(screenX + 32, screenY + 76, 28, 26);
  ctx.fillRect(screenX + w - 60, screenY + 76, 28, 26);

  // Window frames
  ctx.fillStyle = '#422817';
  ctx.fillRect(screenX + 45, screenY + 76, 2, 26);
  ctx.fillRect(screenX + 32, screenY + 88, 28, 2);
  ctx.fillRect(screenX + w - 47, screenY + 76, 2, 26);
  ctx.fillRect(screenX + w - 60, screenY + 88, 28, 2);

  // Flower boxes under windows
  ctx.fillStyle = '#5c3922';
  ctx.fillRect(screenX + 30, screenY + 102, 32, 6);
  ctx.fillRect(screenX + w - 62, screenY + 102, 32, 6);
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(screenX + 34, screenY + 100, 4, 3);
  ctx.fillRect(screenX + 44, screenY + 99, 4, 4);
  ctx.fillStyle = '#fbb938';
  ctx.fillRect(screenX + w - 58, screenY + 100, 4, 3);
  ctx.fillRect(screenX + w - 48, screenY + 99, 4, 4);

  // Front Door
  ctx.fillStyle = '#4a2c16';
  ctx.fillRect(screenX + w / 2 - 16, screenY + 86, 32, h - 90);
  ctx.fillStyle = '#693e20';
  ctx.fillRect(screenX + w / 2 - 13, screenY + 89, 26, h - 94);
  // Brass doorknob
  ctx.fillStyle = '#fbb938';
  ctx.fillRect(screenX + w / 2 + 6, screenY + 114, 4, 4);

  // Welcome mat
  ctx.fillStyle = '#2d5e28';
  ctx.fillRect(screenX + w / 2 - 18, screenY + h - 4, 36, 6);

  // Cabin sign
  ctx.fillStyle = '#3a2211';
  ctx.fillRect(screenX + w / 2 - 38, screenY + 48, 76, 16);
  ctx.fillStyle = '#f7edd0';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText("KANAV'S CABIN", screenX + w / 2, screenY + 60);

  // Nearby interaction pulse
  if (isNearby) {
    ctx.strokeStyle = '#fbb938';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + w / 2 - 18, screenY + 84, 36, h - 86);
  }
}

/**
 * Draw Developer Workshop & Lab (Location B: Projects)
 */
export function drawWorkshop(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 7 * TILE_SIZE; // 224px
  const h = 5 * TILE_SIZE; // 160px

  // Shadow
  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 6, w / 2 + 8, 16);

  // Modern workshop walls (slate stone & tech metal trims)
  ctx.fillStyle = '#3d4454';
  ctx.fillRect(screenX + 16, screenY + 54, w - 32, h - 58);

  // Stone block pattern
  ctx.fillStyle = '#2c3240';
  for (let y = screenY + 62; y < screenY + h - 10; y += 16) {
    ctx.fillRect(screenX + 16, y, w - 32, 2);
  }

  // Metallic High-Tech Roof with Solar Panels
  ctx.fillStyle = '#242a38';
  ctx.beginPath();
  ctx.moveTo(screenX + 4, screenY + 54);
  ctx.lineTo(screenX + 32, screenY + 16);
  ctx.lineTo(screenX + w - 32, screenY + 16);
  ctx.lineTo(screenX + w - 4, screenY + 54);
  ctx.closePath();
  ctx.fill();

  // Blue Solar Cells on roof
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(screenX + 44, screenY + 22, w - 88, 26);
  ctx.fillStyle = '#2d5b94';
  for (let x = screenX + 56; x < screenX + w - 50; x += 18) {
    ctx.fillRect(x, screenY + 22, 2, 26);
  }

  // Antenna on roof with blinking cyan beacon
  ctx.fillStyle = '#8f9baa';
  ctx.fillRect(screenX + 36, screenY - 4, 3, 20);
  const blink = (tick % 40) < 20;
  ctx.fillStyle = blink ? '#38bdf8' : '#0369a1';
  ctx.beginPath();
  ctx.arc(screenX + 37, screenY - 5, 4, 0, Math.PI * 2);
  ctx.fill();

  // Glass Panorama Window displaying glowing multi-monitors inside
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(screenX + 30, screenY + 70, 64, 36);

  // Glowing PC monitors inside the window
  const monitorGlow = (tick * 0.1) % (Math.PI * 2);
  ctx.fillStyle = '#38bdf8'; // Monitor 1
  ctx.fillRect(screenX + 36, screenY + 76, 22, 16);
  ctx.fillStyle = '#22c55e'; // Monitor 2 (code running)
  ctx.fillRect(screenX + 64, screenY + 78, 24, 15);

  // Blinking terminal cursor inside
  if (Math.sin(monitorGlow) > 0) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(screenX + 68, screenY + 84, 4, 2);
  }

  // Server rack on side with pulsing LEDs
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(screenX + w - 74, screenY + 70, 24, 40);
  ctx.fillStyle = (tick % 30 < 15) ? '#22c55e' : '#15803d';
  ctx.fillRect(screenX + w - 70, screenY + 76, 4, 2);
  ctx.fillStyle = (tick % 45 < 20) ? '#f59e0b' : '#b45309';
  ctx.fillRect(screenX + w - 70, screenY + 82, 4, 2);
  ctx.fillStyle = (tick % 25 < 12) ? '#38bdf8' : '#0284c7';
  ctx.fillRect(screenX + w - 70, screenY + 88, 4, 2);

  // Workshop Door
  ctx.fillStyle = '#1a1e28';
  ctx.fillRect(screenX + w / 2 - 14, screenY + 80, 28, h - 84);
  ctx.fillStyle = '#334155';
  ctx.fillRect(screenX + w / 2 - 11, screenY + 83, 22, h - 87);
  // Keypad scanner
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(screenX + w / 2 + 6, screenY + 104, 3, 5);

  // Workshop sign
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(screenX + w / 2 - 44, screenY + 44, 88, 16);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText("DEV WORKSHOP", screenX + w / 2, screenY + 56);

  if (isNearby) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + w / 2 - 16, screenY + 78, 32, h - 80);
  }
}

/**
 * Draw Skill Tree Monolith & Shrine (Location C: Skills)
 */
export function drawSkillMonolith(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 4 * TILE_SIZE; // 128px
  const h = 4 * TILE_SIZE; // 128px

  // Stone base shadow
  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 8, w / 2 + 4, 14);

  // Tiered ancient stone pedestal
  ctx.fillStyle = '#475569';
  ctx.fillRect(screenX + 16, screenY + h - 24, w - 32, 20);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(screenX + 24, screenY + h - 40, w - 48, 18);
  ctx.fillStyle = '#334155';
  ctx.fillRect(screenX + 36, screenY + h - 68, w - 72, 30);

  // Carved runic glowing lines on the pedestal
  const runeGlow = 0.5 + Math.sin(tick * 0.08) * 0.4;
  ctx.fillStyle = `rgba(168, 85, 247, ${runeGlow})`;
  ctx.fillRect(screenX + 44, screenY + h - 62, 4, 18);
  ctx.fillRect(screenX + 54, screenY + h - 54, 8, 4);
  ctx.fillRect(screenX + w - 48, screenY + h - 62, 4, 18);

  // Floating pulsating Tech Crystal / Skill Core
  const floatOffset = Math.sin(tick * 0.06) * 5;
  const crystalX = screenX + w / 2;
  const crystalY = screenY + 36 + floatOffset;

  // Crystal Glow aura
  const grad = ctx.createRadialGradient(crystalX, crystalY, 4, crystalX, crystalY, 28);
  grad.addColorStop(0, 'rgba(168, 85, 247, 0.6)');
  grad.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(crystalX, crystalY, 28, 0, Math.PI * 2);
  ctx.fill();

  // Octagonal crystal gem
  ctx.fillStyle = '#c084fc';
  ctx.beginPath();
  ctx.moveTo(crystalX, crystalY - 18);
  ctx.lineTo(crystalX + 14, crystalY - 4);
  ctx.lineTo(crystalX + 14, crystalY + 12);
  ctx.lineTo(crystalX, crystalY + 22);
  ctx.lineTo(crystalX - 14, crystalY + 12);
  ctx.lineTo(crystalX - 14, crystalY - 4);
  ctx.closePath();
  ctx.fill();

  // Crystal facets
  ctx.fillStyle = '#f3e8ff';
  ctx.beginPath();
  ctx.moveTo(crystalX, crystalY - 18);
  ctx.lineTo(crystalX + 4, crystalY);
  ctx.lineTo(crystalX, crystalY + 22);
  ctx.lineTo(crystalX - 8, crystalY + 4);
  ctx.closePath();
  ctx.fill();

  // Floating orbit particles
  const orbitAngle = tick * 0.05;
  for (let i = 0; i < 3; i++) {
    const angle = orbitAngle + (i * Math.PI * 2) / 3;
    const px = crystalX + Math.cos(angle) * 22;
    const py = crystalY + Math.sin(angle) * 9;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(px - 2, py - 2, 4, 4);
  }

  // Monolith Banner
  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(screenX + w / 2 - 38, screenY + h - 6, 76, 14);
  ctx.fillStyle = '#c084fc';
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText("SKILL MONOLITH", screenX + w / 2, screenY + h + 4);

  if (isNearby) {
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 20, screenY + 16, w - 40, h - 20);
  }
}

/**
 * Draw Trophy & Hackathon Noticeboard (Location D: Achievements)
 */
export function drawTrophyBoard(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 4 * TILE_SIZE; // 128px
  const h = 3 * TILE_SIZE; // 96px

  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 4, w / 2 + 2, 10);

  // Wooden posts
  ctx.fillStyle = '#452b19';
  ctx.fillRect(screenX + 16, screenY + 20, 8, h - 22);
  ctx.fillRect(screenX + w - 24, screenY + 20, 8, h - 22);

  // Cork noticeboard panel
  ctx.fillStyle = '#b48a58';
  ctx.fillRect(screenX + 12, screenY + 12, w - 24, h - 34);

  // Board frame
  ctx.strokeStyle = '#5a3821';
  ctx.lineWidth = 4;
  ctx.strokeRect(screenX + 12, screenY + 12, w - 24, h - 34);

  // Board canopy rooflet
  ctx.fillStyle = '#3f6212';
  ctx.fillRect(screenX + 8, screenY + 8, w - 16, 6);

  // Pinned Parchments & Badges
  // SIH Badge
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(screenX + 20, screenY + 20, 22, 16);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(screenX + 28, screenY + 19, 3, 3); // red pushpin

  // HackWarts Badge
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(screenX + 48, screenY + 24, 20, 18);
  ctx.fillStyle = '#3b82f6';
  ctx.fillRect(screenX + 56, screenY + 23, 3, 3);

  // Innovathon / Datathon
  ctx.fillStyle = '#fce7f3';
  ctx.fillRect(screenX + 74, screenY + 18, 24, 18);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(screenX + 84, screenY + 17, 3, 3);

  // Golden Trophy on side stand
  ctx.fillStyle = '#854d0e';
  ctx.fillRect(screenX + w - 20, screenY + 36, 16, 26);
  // Trophy cup
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.moveTo(screenX + w - 17, screenY + 26);
  ctx.lineTo(screenX + w - 7, screenY + 26);
  ctx.lineTo(screenX + w - 10, screenY + 34);
  ctx.lineTo(screenX + w - 14, screenY + 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#eab308';
  ctx.fillRect(screenX + w - 13, screenY + 34, 2, 4);
  ctx.fillRect(screenX + w - 16, screenY + 37, 8, 2);

  // Sign label
  ctx.fillStyle = '#26170d';
  ctx.fillRect(screenX + w / 2 - 34, screenY + h - 16, 68, 14);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText("HACKATHONS", screenX + w / 2, screenY + h - 6);

  if (isNearby) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 10, screenY + 10, w - 20, h - 30);
  }
}

/**
 * Draw Open-Air Bookshelf & Library (Location E: Certificates)
 */
export function drawBookshelf(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  const w = 4 * TILE_SIZE; // 128px
  const h = 3 * TILE_SIZE; // 96px

  drawEntityShadow(ctx, screenX + w / 2, screenY + h - 4, w / 2 + 2, 10);

  // Wooden bookcase structure
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(screenX + 14, screenY + 14, w - 28, h - 22);

  // Shelves
  ctx.fillStyle = '#422817';
  ctx.fillRect(screenX + 16, screenY + 36, w - 32, 4);
  ctx.fillRect(screenX + 16, screenY + 58, w - 32, 4);

  // Colorful book spines & scrolls on Shelf 1
  const shelf1Colors = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#9333ea', '#0d9488'];
  let curX = screenX + 20;
  shelf1Colors.forEach((color, i) => {
    ctx.fillStyle = color;
    const bHeight = 12 + (i % 3) * 2;
    ctx.fillRect(curX, screenY + 36 - bHeight, 7, bHeight);
    curX += 9;
  });

  // Certificate scrolls & thick tomes on Shelf 2
  ctx.fillStyle = '#fef3c7'; // Rolled parchment certificate
  ctx.fillRect(screenX + 22, screenY + 48, 14, 8);
  ctx.fillStyle = '#dc2626'; // Ribbon seal
  ctx.fillRect(screenX + 28, screenY + 47, 3, 10);

  const shelf2Colors = ['#0284c7', '#ea580c', '#4f46e5', '#059669'];
  curX = screenX + 44;
  shelf2Colors.forEach((color, i) => {
    ctx.fillStyle = color;
    const bHeight = 13 + (i % 2) * 3;
    ctx.fillRect(curX, screenY + 58 - bHeight, 8, bHeight);
    curX += 10;
  });

  // Hanging Ivy vines over top
  ctx.fillStyle = '#2d6a36';
  ctx.fillRect(screenX + 18, screenY + 12, 14, 5);
  ctx.fillRect(screenX + 24, screenY + 17, 4, 6);
  ctx.fillRect(screenX + w - 36, screenY + 12, 18, 5);
  ctx.fillRect(screenX + w - 30, screenY + 17, 5, 8);

  // Reading Lantern on side
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(screenX + w - 18, screenY + 28, 5, 0, Math.PI * 2);
  ctx.fill();

  // Bookshelf title label
  ctx.fillStyle = '#2b180d';
  ctx.fillRect(screenX + w / 2 - 36, screenY + h - 14, 72, 14);
  ctx.fillStyle = '#93c5fd';
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText("CERTIFICATES", screenX + w / 2, screenY + h - 4);

  if (isNearby) {
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 12, screenY + 12, w - 24, h - 20);
  }
}

/**
 * Draw Postbox / Mailbox (Location F: Contact Me)
 */
export function drawMailbox(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isNearby: boolean
) {
  drawEntityShadow(ctx, screenX + 16, screenY + 36, 12, 6);

  // Post wooden pole
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(screenX + 13, screenY + 18, 6, 20);

  // Red postbox body
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(screenX + 6, screenY + 4, 20, 16);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(screenX + 4, screenY + 2, 24, 4);

  // Mail mail slot
  ctx.fillStyle = '#1e1e1e';
  ctx.fillRect(screenX + 9, screenY + 9, 14, 2);

  // Golden flag up
  ctx.fillStyle = '#facc15';
  ctx.fillRect(screenX + 24, screenY - 2, 2, 10);
  ctx.fillRect(screenX + 26, screenY - 2, 6, 5);

  if (isNearby) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX + 3, screenY + 1, 26, 22);
  }
}

/**
 * Draw World Guidepost
 */
export function drawGuidepost(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  isNearby: boolean
) {
  drawEntityShadow(ctx, screenX + 16, screenY + 38, 10, 5);

  // Wooden pole
  ctx.fillStyle = '#5c3a21';
  ctx.fillRect(screenX + 14, screenY + 8, 5, 30);

  // Left arrow sign
  ctx.fillStyle = '#85512b';
  ctx.fillRect(screenX + 2, screenY + 10, 20, 8);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(screenX + 4, screenY + 13, 3, 2);

  // Right arrow sign
  ctx.fillStyle = '#784623';
  ctx.fillRect(screenX + 12, screenY + 20, 20, 8);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(screenX + 26, screenY + 23, 3, 2);

  if (isNearby) {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX, screenY + 6, 32, 26);
  }
}

/**
 * Draw Street Lantern
 */
export function drawLantern(ctx: CanvasRenderingContext2D, screenX: number, screenY: number, tick: number) {
  drawEntityShadow(ctx, screenX + 16, screenY + 30, 8, 4);

  // Dark iron post
  ctx.fillStyle = '#262626';
  ctx.fillRect(screenX + 14, screenY + 6, 4, 24);
  ctx.fillRect(screenX + 10, screenY + 28, 12, 3);

  // Lantern head
  ctx.fillStyle = '#171717';
  ctx.fillRect(screenX + 11, screenY + 2, 10, 4);

  // Soft warm glow halo
  const flicker = 0.8 + Math.sin(tick * 0.1) * 0.2;
  const grad = ctx.createRadialGradient(screenX + 16, screenY + 10, 2, screenX + 16, screenY + 10, 22);
  grad.addColorStop(0, `rgba(254, 240, 138, ${0.7 * flicker})`);
  grad.addColorStop(1, 'rgba(254, 240, 138, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(screenX + 16, screenY + 10, 22, 0, Math.PI * 2);
  ctx.fill();

  // Glass bulb
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(screenX + 13, screenY + 6, 6, 7);
}

/**
 * Draw Wooden Bench
 */
export function drawBench(ctx: CanvasRenderingContext2D, screenX: number, screenY: number) {
  drawEntityShadow(ctx, screenX + 16, screenY + 22, 14, 5);

  ctx.fillStyle = '#6e4425';
  ctx.fillRect(screenX + 4, screenY + 10, 24, 6);
  ctx.fillStyle = '#523118';
  ctx.fillRect(screenX + 6, screenY + 16, 4, 8);
  ctx.fillRect(screenX + 22, screenY + 16, 4, 8);
}

/**
 * Draw Sunflower Patch (Near Kanav's Cabin)
 * Authentic Stardew-inspired pixel sunflowers with radiating yellow petals,
 * dark chocolate seed centers, green foliage, and gentle breeze sway.
 */
export function drawSunflower(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  index: number
) {
  // Swaying motion from gentle breeze
  const sway = Math.sin(tick * 0.04 + index * 1.5) * 2;
  const hVar = (index % 3) * 3; // slight height variation
  const baseGroundY = screenY + 30;

  // Shadow
  drawEntityShadow(ctx, screenX + 16, baseGroundY, 8, 4);

  // Sturdy green stem
  ctx.fillStyle = '#15803d';
  ctx.fillRect(screenX + 15 + sway * 0.5, screenY + 12 - hVar, 2, 18 + hVar);

  // Broad sunflower leaves
  ctx.fillStyle = '#16a34a';
  // Left leaf
  ctx.fillRect(screenX + 9 + sway * 0.3, screenY + 18 - hVar, 6, 3);
  ctx.fillRect(screenX + 11 + sway * 0.3, screenY + 21 - hVar, 4, 2);
  // Right leaf
  ctx.fillRect(screenX + 17 + sway * 0.7, screenY + 16 - hVar, 6, 3);
  ctx.fillRect(screenX + 17 + sway * 0.7, screenY + 19 - hVar, 4, 2);

  // Sunflower Flower Head (Sways with wind)
  const headX = screenX + 16 + sway;
  const headY = screenY + 10 - hVar;

  // Radiating golden-yellow petals
  ctx.fillStyle = '#facc15';
  // Cardinal petals
  ctx.fillRect(headX - 8, headY - 2, 4, 4); // Left
  ctx.fillRect(headX + 4, headY - 2, 4, 4); // Right
  ctx.fillRect(headX - 2, headY - 8, 4, 4); // Top
  ctx.fillRect(headX - 2, headY + 4, 4, 4); // Bottom
  // Diagonal petals (warm amber highlight)
  ctx.fillStyle = '#fde047';
  ctx.fillRect(headX - 6, headY - 6, 4, 4);
  ctx.fillRect(headX + 2, headY - 6, 4, 4);
  ctx.fillRect(headX - 6, headY + 2, 4, 4);
  ctx.fillRect(headX + 2, headY + 2, 4, 4);

  // Rich chocolate-brown seed center
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.arc(headX, headY, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Textured seed dots
  ctx.fillStyle = '#78350f';
  ctx.fillRect(headX - 1.5, headY - 1.5, 3, 3);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(headX, headY, 1.5, 1.5);
}

/**
 * Draw Vintage Cabin Jukebox / Phonograph
 * A cozy retro turntable playing original nostalgic chiptune music,
 * with floating animated musical notes when soundtrack is active.
 */
export function drawJukebox(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  tick: number,
  isPlaying: boolean,
  isNearby: boolean
) {
  // Shadow
  drawEntityShadow(ctx, screenX + 16, screenY + 30, 14, 6);

  // Wooden Table stand
  ctx.fillStyle = '#6f482d';
  ctx.fillRect(screenX + 4, screenY + 16, 24, 6); // Tabletop
  ctx.fillStyle = '#4a2c16';
  ctx.fillRect(screenX + 6, screenY + 22, 4, 9); // Left leg
  ctx.fillRect(screenX + 22, screenY + 22, 4, 9); // Right leg
  ctx.fillRect(screenX + 8, screenY + 24, 16, 2); // Crossbar

  // Turntable Cabinet
  ctx.fillStyle = '#262338';
  ctx.fillRect(screenX + 6, screenY + 8, 20, 8);
  ctx.fillStyle = '#3c3749';
  ctx.fillRect(screenX + 7, screenY + 9, 18, 6);

  // Spinning Vinyl Record
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.ellipse(screenX + 14, screenY + 12, 6, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Red center label
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(screenX + 14, screenY + 12, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Brass Phonograph Horn / Gramophone Speaker
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(screenX + 22, screenY + 10);
  ctx.lineTo(screenX + 26, screenY + 2);
  ctx.lineTo(screenX + 30, screenY + 5);
  ctx.lineTo(screenX + 24, screenY + 12);
  ctx.closePath();
  ctx.fill();
  // Golden horn flare
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.ellipse(screenX + 28, screenY + 3.5, 4, 2.5, Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  // Floating Animated Musical Notes when music is playing!
  if (isPlaying) {
    const notes = ['♪', '♫', '♬'];
    for (let i = 0; i < 3; i++) {
      const phase = (tick * 0.05 + i * 1.8) % (Math.PI * 2);
      const noteY = screenY + 6 - (phase / (Math.PI * 2)) * 26;
      const noteX = screenX + 24 + Math.sin(tick * 0.08 + i) * 8;
      const alpha = Math.max(0, 1 - (screenY + 6 - noteY) / 26);

      ctx.save();
      ctx.fillStyle = `rgba(251, 185, 56, ${alpha})`;
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(notes[i % notes.length], noteX, noteY);
      ctx.restore();
    }
  }

  // Interactive pulse
  if (isNearby) {
    ctx.strokeStyle = '#fbb938';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(screenX + 2, screenY + 4, 28, 27);
  }
}

/**
 * Draw Original Player Avatar (Kanav)
 * - Refined Young male college student
 * - Black, slightly curly hair with textured curl volume
 * - Casual cozy Yellow Hoodie with hood rim, drawstrings & kangaroo pocket
 * - Classic Blue Pants / denim
 * - Clean white sneakers
 * - Friendly, youthful silhouette across all 4 movement directions
 */
export function drawPlayerAvatar(
  ctx: CanvasRenderingContext2D,
  x: number, // screen pixel center x
  y: number, // screen pixel bottom y
  direction: Direction,
  isMoving: boolean,
  walkFrame: number
) {
  const bounce = isMoving && (walkFrame === 1 || walkFrame === 3) ? -2 : 0;
  const stepOffset = isMoving ? (walkFrame === 1 ? -3 : walkFrame === 3 ? 3 : 0) : 0;

  // Drop shadow under feet
  drawEntityShadow(ctx, x, y + 2, 11, 5);

  const px = x;
  const py = y + bounce;

  // Refined Color Palette
  const skin = '#fcd3ad';
  const skinShadow = '#f5b584';
  const hair = '#18181b';
  const hairHighlight = '#2d2d30';
  const hoodieYellow = '#f59e0b'; // warm golden yellow hoodie
  const hoodieShadow = '#d97706'; // amber shadow
  const hoodieLight = '#fbbf24';  // highlight hood rim
  const drawstrings = '#fef08a';
  const pants = '#2563eb';       // blue jeans
  const pantsShadow = '#1d4ed8';
  const shoes = '#f8fafc';       // white sneakers
  const backpack = '#78350f';    // brown satchel/pack

  ctx.save();

  switch (direction) {
    case 'down': // Facing forward (Towards player)
      // Legs / Blue Pants
      ctx.fillStyle = pants;
      ctx.fillRect(px - 7, py - 12, 5, 8);
      ctx.fillRect(px + 2, py - 12, 5, 8);
      ctx.fillStyle = pantsShadow;
      ctx.fillRect(px - 3, py - 12, 1, 8);
      ctx.fillRect(px + 6, py - 12, 1, 8);

      // White sneakers
      ctx.fillStyle = shoes;
      ctx.fillRect(px - 8 + (stepOffset < 0 ? -1 : 0), py - 4, 6, 4);
      ctx.fillRect(px + 2 + (stepOffset > 0 ? 1 : 0), py - 4, 6, 4);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(px - 8 + (stepOffset < 0 ? -1 : 0), py - 1, 6, 1);
      ctx.fillRect(px + 2 + (stepOffset > 0 ? 1 : 0), py - 1, 6, 1);

      // Yellow Hoodie Body
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 8, py - 26, 16, 15);

      // Kangaroo front pocket
      ctx.fillStyle = hoodieShadow;
      ctx.fillRect(px - 5, py - 17, 10, 5);

      // Hoodie hood neckline / rim
      ctx.fillStyle = hoodieLight;
      ctx.fillRect(px - 7, py - 27, 14, 3);

      // White Drawstrings
      ctx.fillStyle = drawstrings;
      ctx.fillRect(px - 3, py - 24, 1.5, 5);
      ctx.fillRect(px + 1.5, py - 24, 1.5, 5);

      // Backpack straps over shoulders
      ctx.fillStyle = backpack;
      ctx.fillRect(px - 7, py - 25, 2, 9);
      ctx.fillRect(px + 5, py - 25, 2, 9);

      // Arms in Yellow Hoodie Sleeves
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 10, py - 25 - stepOffset * 0.4, 3, 11);
      ctx.fillRect(px + 7, py - 25 + stepOffset * 0.4, 3, 11);
      // Hands
      ctx.fillStyle = skin;
      ctx.fillRect(px - 10, py - 14 - stepOffset * 0.4, 3, 3);
      ctx.fillRect(px + 7, py - 14 + stepOffset * 0.4, 3, 3);

      // Friendly Face
      ctx.fillStyle = skin;
      ctx.fillRect(px - 7, py - 38, 14, 12);
      ctx.fillStyle = skinShadow;
      ctx.fillRect(px - 7, py - 27, 14, 1); // chin shadow

      // Expressive eyes
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(px - 4, py - 33, 2, 3);
      ctx.fillRect(px + 2, py - 33, 2, 3);
      // Eye highlight
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px - 4, py - 33, 1, 1);
      ctx.fillRect(px + 2, py - 33, 1, 1);

      // Black, Slightly Curly Hair
      ctx.fillStyle = hair;
      // Crown curly volume
      ctx.fillRect(px - 9, py - 43, 18, 7);
      ctx.fillRect(px - 8, py - 45, 16, 3);
      // Bouncy curly locks / curls texture
      ctx.fillStyle = hairHighlight;
      ctx.fillRect(px - 6, py - 44, 3, 2);
      ctx.fillRect(px - 1, py - 45, 4, 2);
      ctx.fillRect(px + 4, py - 44, 3, 2);
      // Side curls around ears
      ctx.fillStyle = hair;
      ctx.fillRect(px - 9, py - 39, 3, 7);
      ctx.fillRect(px - 10, py - 37, 2, 3); // curl notch
      ctx.fillRect(px + 6, py - 39, 3, 7);
      ctx.fillRect(px + 8, py - 37, 2, 3); // curl notch
      // Curly bangs / fringe
      ctx.fillRect(px - 6, py - 38, 4, 4);
      ctx.fillRect(px - 1, py - 38, 4, 3);
      ctx.fillRect(px + 3, py - 38, 4, 4);
      break;

    case 'up': // Facing away
      // Legs / Pants
      ctx.fillStyle = pantsShadow;
      ctx.fillRect(px - 7, py - 12, 5, 8);
      ctx.fillRect(px + 2, py - 12, 5, 8);

      // Shoes
      ctx.fillStyle = shoes;
      ctx.fillRect(px - 8 + (stepOffset < 0 ? -1 : 0), py - 4, 6, 4);
      ctx.fillRect(px + 2 + (stepOffset > 0 ? 1 : 0), py - 4, 6, 4);

      // Yellow Hoodie Back
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 8, py - 26, 16, 15);

      // Hood resting on upper back
      ctx.fillStyle = hoodieLight;
      ctx.fillRect(px - 6, py - 27, 12, 5);
      ctx.fillStyle = hoodieShadow;
      ctx.fillRect(px - 4, py - 26, 8, 3);

      // Brown Backpack over hoodie
      ctx.fillStyle = backpack;
      ctx.fillRect(px - 5, py - 23, 10, 11);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(px - 3, py - 21, 6, 4); // pocket flap

      // Arms
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 10, py - 25 + stepOffset * 0.5, 3, 11);
      ctx.fillRect(px + 7, py - 25 - stepOffset * 0.5, 3, 11);

      // Back of Curly Hair
      ctx.fillStyle = hair;
      ctx.fillRect(px - 9, py - 43, 18, 15);
      ctx.fillRect(px - 7, py - 45, 14, 3);
      ctx.fillStyle = hairHighlight;
      ctx.fillRect(px - 5, py - 41, 3, 2);
      ctx.fillRect(px + 2, py - 41, 3, 2);
      ctx.fillStyle = hair;
      ctx.fillRect(px - 6, py - 28, 12, 3); // curly neckline
      break;

    case 'left': // Facing left
      // Legs / Walking stride
      ctx.fillStyle = pants;
      ctx.fillRect(px - 5 + stepOffset, py - 12, 5, 8);
      ctx.fillStyle = pantsShadow;
      ctx.fillRect(px - 1 - stepOffset, py - 12, 5, 8);

      // Shoes
      ctx.fillStyle = shoes;
      ctx.fillRect(px - 7 + stepOffset, py - 4, 6, 4);
      ctx.fillRect(px - 3 - stepOffset, py - 4, 6, 4);

      // Yellow Hoodie Body (Side profile)
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 6, py - 26, 12, 15);
      // Kangaroo pocket edge
      ctx.fillStyle = hoodieShadow;
      ctx.fillRect(px - 6, py - 17, 4, 5);
      // Hood side
      ctx.fillStyle = hoodieLight;
      ctx.fillRect(px + 1, py - 27, 5, 5);

      // Backpack on back
      ctx.fillStyle = backpack;
      ctx.fillRect(px + 4, py - 24, 4, 11);

      // Left arm swinging (Hoodie sleeve)
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 4 - stepOffset * 0.6, py - 24, 4, 10);
      ctx.fillStyle = skin;
      ctx.fillRect(px - 4 - stepOffset * 0.6, py - 14, 3, 3);

      // Head / Face Profile
      ctx.fillStyle = skin;
      ctx.fillRect(px - 7, py - 38, 12, 12);

      // Eye
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(px - 6, py - 33, 2, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px - 6, py - 33, 1, 1);

      // Curly Black Hair Profile
      ctx.fillStyle = hair;
      ctx.fillRect(px - 8, py - 43, 15, 7);
      ctx.fillRect(px - 7, py - 45, 12, 3);
      ctx.fillRect(px + 2, py - 39, 4, 10); // back curls
      ctx.fillRect(px + 4, py - 36, 2, 4);  // curl puff
      ctx.fillRect(px - 7, py - 37, 4, 5);  // curly fringe
      break;

    case 'right': // Facing right
      // Legs / Walking stride
      ctx.fillStyle = pants;
      ctx.fillRect(px - 1 + stepOffset, py - 12, 5, 8);
      ctx.fillStyle = pantsShadow;
      ctx.fillRect(px - 5 - stepOffset, py - 12, 5, 8);

      // Shoes
      ctx.fillStyle = shoes;
      ctx.fillRect(px + 1 + stepOffset, py - 4, 6, 4);
      ctx.fillRect(px - 3 - stepOffset, py - 4, 6, 4);

      // Yellow Hoodie Body (Side profile)
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px - 6, py - 26, 12, 15);
      // Kangaroo pocket edge
      ctx.fillStyle = hoodieShadow;
      ctx.fillRect(px + 2, py - 17, 4, 5);
      // Hood side
      ctx.fillStyle = hoodieLight;
      ctx.fillRect(px - 6, py - 27, 5, 5);

      // Backpack on back
      ctx.fillStyle = backpack;
      ctx.fillRect(px - 8, py - 24, 4, 11);

      // Right arm swinging (Hoodie sleeve)
      ctx.fillStyle = hoodieYellow;
      ctx.fillRect(px + stepOffset * 0.6, py - 24, 4, 10);
      ctx.fillStyle = skin;
      ctx.fillRect(px + stepOffset * 0.6 + 1, py - 14, 3, 3);

      // Head / Face Profile
      ctx.fillStyle = skin;
      ctx.fillRect(px - 5, py - 38, 12, 12);

      // Eye
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(px + 4, py - 33, 2, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px + 4, py - 33, 1, 1);

      // Curly Black Hair Profile
      ctx.fillStyle = hair;
      ctx.fillRect(px - 7, py - 43, 15, 7);
      ctx.fillRect(px - 5, py - 45, 12, 3);
      ctx.fillRect(px - 6, py - 39, 4, 10); // back curls
      ctx.fillRect(px - 6, py - 36, 2, 4);  // curl puff
      ctx.fillRect(px + 3, py - 37, 4, 5);  // curly fringe
      break;
  }

  ctx.restore();
}

/**
 * Draw Floating Interaction Bubble above an object / player
 */
export function drawInteractionPrompt(
  ctx: CanvasRenderingContext2D,
  screenX: number,
  screenY: number,
  badgeText: string,
  tick: number
) {
  const floatY = screenY + Math.sin(tick * 0.1) * 3;

  ctx.save();
  // Pill background with golden pixel border
  const width = Math.max(90, badgeText.length * 8 + 36);
  const height = 24;
  const x = screenX - width / 2;
  const y = floatY - 36;

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.fillRect(x + 2, y + 2, width, height);

  // Background
  ctx.fillStyle = '#1f1e2c';
  ctx.fillRect(x, y, width, height);

  // Border
  ctx.strokeStyle = '#fbb938';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);

  // Key badge "[E]"
  ctx.fillStyle = '#fbb938';
  ctx.fillRect(x + 4, y + 4, 18, 16);
  ctx.fillStyle = '#14141d';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('E', x + 13, y + 13);

  // Label text
  ctx.fillStyle = '#f7edd0';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(badgeText, x + 26, y + 13);

  // Little bottom pointer triangle
  ctx.fillStyle = '#fbb938';
  ctx.beginPath();
  ctx.moveTo(screenX - 4, y + height);
  ctx.lineTo(screenX + 4, y + height);
  ctx.lineTo(screenX, y + height + 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
