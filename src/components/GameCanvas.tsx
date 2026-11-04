import React, { useRef, useEffect } from 'react';
import { Direction, InteractiveZone } from '../types';
import { TILE_SIZE, MAP_COLS, MAP_ROWS, INTERACTIVE_ZONES } from '../game/constants';
import { TileMap } from '../game/mapData';
import {
  drawTile,
  drawTree,
  drawCabin,
  drawWorkshop,
  drawSkillMonolith,
  drawTrophyBoard,
  drawBookshelf,
  drawMailbox,
  drawGuidepost,
  drawLantern,
  drawBench,
  drawSunflower,
  drawJukebox,
  drawPlayerAvatar,
  drawInteractionPrompt
} from '../game/sprites';
import { musicManager } from '../utils/music';

interface GameCanvasProps {
  tileMap: TileMap;
  playerPos: { x: number; y: number };
  direction: Direction;
  isMoving: boolean;
  walkFrame: number;
  nearbyZone: InteractiveZone | null;
  onTriggerInteraction: () => void;
}

// Ambient floating particles
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  pulseSpeed: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  tileMap,
  playerPos,
  direction,
  isMoving,
  walkFrame,
  nearbyZone,
  onTriggerInteraction
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tickRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);

  // Initialize ambient fireflies / pollen
  useEffect(() => {
    const p: Particle[] = [];
    for (let i = 0; i < 35; i++) {
      p.push({
        x: Math.random() * (MAP_COLS * TILE_SIZE),
        y: Math.random() * (MAP_ROWS * TILE_SIZE),
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.3,
        size: 2 + Math.random() * 2.5,
        alpha: 0.3 + Math.random() * 0.5,
        pulseSpeed: 0.03 + Math.random() * 0.05
      });
    }
    particlesRef.current = p;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      tickRef.current++;
      const tick = tickRef.current;

      const width = canvas.width;
      const height = canvas.height;

      // Disable image smoothing for sharp pixel art
      ctx.imageSmoothingEnabled = false;

      // Camera coordinates centered on player
      const targetCamX = playerPos.x - width / 2;
      const targetCamY = playerPos.y - height / 2;

      // Clamp camera to map boundaries
      const maxCamX = Math.max(0, MAP_COLS * TILE_SIZE - width);
      const maxCamY = Math.max(0, MAP_ROWS * TILE_SIZE - height);
      const camX = Math.max(0, Math.min(maxCamX, targetCamX));
      const camY = Math.max(0, Math.min(maxCamY, targetCamY));

      // Clear background
      ctx.fillStyle = '#1c1b26';
      ctx.fillRect(0, 0, width, height);

      // 1. Render Ground Tiles within camera frustum
      const startCol = Math.max(0, Math.floor(camX / TILE_SIZE));
      const endCol = Math.min(MAP_COLS - 1, Math.ceil((camX + width) / TILE_SIZE));
      const startRow = Math.max(0, Math.floor(camY / TILE_SIZE));
      const endRow = Math.min(MAP_ROWS - 1, Math.ceil((camY + height) / TILE_SIZE));

      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          const screenX = Math.round(c * TILE_SIZE - camX);
          const screenY = Math.round(r * TILE_SIZE - camY);
          const tileType = tileMap.ground[r][c];
          drawTile(ctx, tileType, screenX, screenY, tick, c, r);
        }
      }

      // 2. Collect all renderable entities for Y-sorting (depth / 2.5D sorting)
      interface RenderableEntity {
        y: number; // sort key
        draw: () => void;
      }

      const entities: RenderableEntity[] = [];

      // Add Cabin (About Me)
      const cabin = INTERACTIVE_ZONES.find(z => z.id === 'about')!;
      const cabinScreenX = Math.round(cabin.x * TILE_SIZE - camX);
      const cabinScreenY = Math.round(cabin.y * TILE_SIZE - camY);
      entities.push({
        y: (cabin.y + cabin.height) * TILE_SIZE,
        draw: () => drawCabin(ctx, cabinScreenX, cabinScreenY, tick, nearbyZone?.id === 'about')
      });

      // Add Workshop (Projects)
      const workshop = INTERACTIVE_ZONES.find(z => z.id === 'projects')!;
      const workshopScreenX = Math.round(workshop.x * TILE_SIZE - camX);
      const workshopScreenY = Math.round(workshop.y * TILE_SIZE - camY);
      entities.push({
        y: (workshop.y + workshop.height) * TILE_SIZE,
        draw: () => drawWorkshop(ctx, workshopScreenX, workshopScreenY, tick, nearbyZone?.id === 'projects')
      });

      // Add Skill Monolith (Skills)
      const monolith = INTERACTIVE_ZONES.find(z => z.id === 'skills')!;
      const monolithScreenX = Math.round(monolith.x * TILE_SIZE - camX);
      const monolithScreenY = Math.round(monolith.y * TILE_SIZE - camY);
      entities.push({
        y: (monolith.y + monolith.height) * TILE_SIZE,
        draw: () => drawSkillMonolith(ctx, monolithScreenX, monolithScreenY, tick, nearbyZone?.id === 'skills')
      });

      // Add Trophy Board (Achievements)
      const trophyBoard = INTERACTIVE_ZONES.find(z => z.id === 'achievements')!;
      const trophyScreenX = Math.round(trophyBoard.x * TILE_SIZE - camX);
      const trophyScreenY = Math.round(trophyBoard.y * TILE_SIZE - camY);
      entities.push({
        y: (trophyBoard.y + trophyBoard.height) * TILE_SIZE,
        draw: () => drawTrophyBoard(ctx, trophyScreenX, trophyScreenY, tick, nearbyZone?.id === 'achievements')
      });

      // Add Bookshelf (Certificates)
      const bookshelf = INTERACTIVE_ZONES.find(z => z.id === 'certificates')!;
      const bookshelfScreenX = Math.round(bookshelf.x * TILE_SIZE - camX);
      const bookshelfScreenY = Math.round(bookshelf.y * TILE_SIZE - camY);
      entities.push({
        y: (bookshelf.y + bookshelf.height) * TILE_SIZE,
        draw: () => drawBookshelf(ctx, bookshelfScreenX, bookshelfScreenY, tick, nearbyZone?.id === 'certificates')
      });

      // Add Mailbox (Contact)
      const mailbox = INTERACTIVE_ZONES.find(z => z.id === 'contact')!;
      const mailboxScreenX = Math.round(mailbox.x * TILE_SIZE - camX);
      const mailboxScreenY = Math.round(mailbox.y * TILE_SIZE - camY);
      entities.push({
        y: (mailbox.y + mailbox.height) * TILE_SIZE,
        draw: () => drawMailbox(ctx, mailboxScreenX, mailboxScreenY, tick, nearbyZone?.id === 'contact')
      });

      // Add Guidepost
      const guidepost = INTERACTIVE_ZONES.find(z => z.id === 'signpost')!;
      const guideScreenX = Math.round(guidepost.x * TILE_SIZE - camX);
      const guideScreenY = Math.round(guidepost.y * TILE_SIZE - camY);
      entities.push({
        y: (guidepost.y + guidepost.height) * TILE_SIZE,
        draw: () => drawGuidepost(ctx, guideScreenX, guideScreenY, nearbyZone?.id === 'signpost')
      });

      // Add Trees & map decorations
      tileMap.decorations.forEach(dec => {
        const decScreenX = Math.round(dec.x * TILE_SIZE - camX);
        const decScreenY = Math.round(dec.y * TILE_SIZE - camY);

        if (dec.type === 'tree') {
          entities.push({
            y: (dec.y + 2) * TILE_SIZE,
            draw: () => drawTree(ctx, decScreenX, decScreenY)
          });
        } else if (dec.type === 'lantern') {
          entities.push({
            y: (dec.y + 1) * TILE_SIZE,
            draw: () => drawLantern(ctx, decScreenX, decScreenY, tick)
          });
        } else if (dec.type === 'bench') {
          entities.push({
            y: (dec.y + 1) * TILE_SIZE,
            draw: () => drawBench(ctx, decScreenX, decScreenY)
          });
        } else if (dec.type === 'sunflower') {
          entities.push({
            y: (dec.y + 1) * TILE_SIZE,
            draw: () => drawSunflower(ctx, decScreenX, decScreenY, tick, dec.x + dec.y)
          });
        } else if (dec.type === 'jukebox') {
          entities.push({
            y: (dec.y + 1) * TILE_SIZE,
            draw: () => drawJukebox(ctx, decScreenX, decScreenY, tick, musicManager.isPlaying(), nearbyZone?.id === 'jukebox')
          });
        }
      });

      // Add Player Avatar
      const playerScreenX = Math.round(playerPos.x - camX);
      const playerScreenY = Math.round(playerPos.y - camY);
      entities.push({
        y: playerPos.y,
        draw: () => drawPlayerAvatar(ctx, playerScreenX, playerScreenY, direction, isMoving, walkFrame)
      });

      // Sort entities by Y coordinate to achieve authentic 2.5D depth
      entities.sort((a, b) => a.y - b.y);

      // Render sorted entities
      entities.forEach(ent => ent.draw());

      // 3. Render Ambient Floating Fireflies / Golden Pollen
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = MAP_ROWS * TILE_SIZE;
        if (p.x < 0) p.x = MAP_COLS * TILE_SIZE;
        if (p.x > MAP_COLS * TILE_SIZE) p.x = 0;

        const px = p.x - camX;
        const py = p.y - camY;

        if (px >= -20 && px <= width + 20 && py >= -20 && py <= height + 20) {
          const pulse = 0.5 + Math.sin(tick * p.pulseSpeed) * 0.4;
          ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha * pulse})`;
          ctx.fillRect(px, py, p.size, p.size);
        }
      });

      // 4. Warm Cozy Dusk / Afternoon Ambient Tint (Stardew-inspired golden hour)
      ctx.save();
      const vignette = ctx.createRadialGradient(
        width / 2, height / 2, Math.min(width, height) * 0.3,
        width / 2, height / 2, Math.max(width, height) * 0.7
      );
      vignette.addColorStop(0, 'rgba(251, 191, 36, 0.04)'); // soft warm amber center
      vignette.addColorStop(1, 'rgba(30, 27, 75, 0.28)'); // muted dusk edges
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 5. Draw Interaction Prompt Bubble if near a landmark
      if (nearbyZone) {
        const triggerCenterPx = nearbyZone.triggerX * TILE_SIZE + 16;
        const triggerCenterPy = nearbyZone.triggerY * TILE_SIZE;
        const promptScreenX = Math.round(triggerCenterPx - camX);
        const promptScreenY = Math.round(triggerCenterPy - camY);

        drawInteractionPrompt(ctx, promptScreenX, promptScreenY, nearbyZone.badgeText, tick);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [tileMap, playerPos, direction, isMoving, walkFrame, nearbyZone]);

  // Handle Canvas resize
  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full overflow-hidden bg-[#181824] cursor-pointer"
      onClick={onTriggerInteraction}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
};
