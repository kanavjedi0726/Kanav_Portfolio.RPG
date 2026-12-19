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
  discoveredZones: Set<string>;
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

const CORE_LANDMARK_IDS = ['about', 'projects', 'skills', 'achievements', 'certificates', 'contact'];

export const GameCanvas: React.FC<GameCanvasProps> = ({
  tileMap,
  playerPos,
  direction,
  isMoving,
  walkFrame,
  nearbyZone,
  discoveredZones,
  onTriggerInteraction
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tickRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Mirror rapidly changing props into refs so the RAF loop never tears down/restarts
  const playerPosRef = useRef(playerPos);
  const directionRef = useRef(direction);
  const isMovingRef = useRef(isMoving);
  const walkFrameRef = useRef(walkFrame);
  const nearbyZoneRef = useRef(nearbyZone);
  const discoveredZonesRef = useRef(discoveredZones);

  useEffect(() => { playerPosRef.current = playerPos; }, [playerPos]);
  useEffect(() => { directionRef.current = direction; }, [direction]);
  useEffect(() => { isMovingRef.current = isMoving; }, [isMoving]);
  useEffect(() => { walkFrameRef.current = walkFrame; }, [walkFrame]);
  useEffect(() => { nearbyZoneRef.current = nearbyZone; }, [nearbyZone]);
  useEffect(() => { discoveredZonesRef.current = discoveredZones; }, [discoveredZones]);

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

  // Single continuous render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    lastTimeRef.current = null;

    const render = (now: number) => {
      const dt =
        lastTimeRef.current === null
          ? 1
          : Math.min(2, Math.max(0.25, (now - lastTimeRef.current) / (1000 / 60)));
      lastTimeRef.current = now;

      tickRef.current += dt;
      const tick = tickRef.current;

      const curPos = playerPosRef.current;
      const curDir = directionRef.current;
      const curMoving = isMovingRef.current;
      const curWalkFrame = walkFrameRef.current;
      const curNearby = nearbyZoneRef.current;
      const curDiscovered = discoveredZonesRef.current;

      const width = canvas.width;
      const height = canvas.height;

      // Disable image smoothing for sharp pixel art
      ctx.imageSmoothingEnabled = false;

      // Camera coordinates centered on player
      const targetCamX = curPos.x - width / 2;
      const targetCamY = curPos.y - height / 2;

      // Clamp camera to map boundaries; if viewport is larger than map, center the map
      const worldW = MAP_COLS * TILE_SIZE;
      const worldH = MAP_ROWS * TILE_SIZE;
      const camX = width >= worldW
        ? (worldW - width) / 2
        : Math.max(0, Math.min(worldW - width, targetCamX));
      const camY = height >= worldH
        ? (worldH - height) / 2
        : Math.max(0, Math.min(worldH - height, targetCamY));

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
        draw: () => drawCabin(ctx, cabinScreenX, cabinScreenY, tick, curNearby?.id === 'about')
      });

      // Add Workshop (Projects)
      const workshop = INTERACTIVE_ZONES.find(z => z.id === 'projects')!;
      const workshopScreenX = Math.round(workshop.x * TILE_SIZE - camX);
      const workshopScreenY = Math.round(workshop.y * TILE_SIZE - camY);
      entities.push({
        y: (workshop.y + workshop.height) * TILE_SIZE,
        draw: () => drawWorkshop(ctx, workshopScreenX, workshopScreenY, tick, curNearby?.id === 'projects')
      });

      // Add Skill Monolith (Skills)
      const monolith = INTERACTIVE_ZONES.find(z => z.id === 'skills')!;
      const monolithScreenX = Math.round(monolith.x * TILE_SIZE - camX);
      const monolithScreenY = Math.round(monolith.y * TILE_SIZE - camY);
      entities.push({
        y: (monolith.y + monolith.height) * TILE_SIZE,
        draw: () => drawSkillMonolith(ctx, monolithScreenX, monolithScreenY, tick, curNearby?.id === 'skills')
      });

      // Add Trophy Board (Achievements)
      const trophyBoard = INTERACTIVE_ZONES.find(z => z.id === 'achievements')!;
      const trophyScreenX = Math.round(trophyBoard.x * TILE_SIZE - camX);
      const trophyScreenY = Math.round(trophyBoard.y * TILE_SIZE - camY);
      entities.push({
        y: (trophyBoard.y + trophyBoard.height) * TILE_SIZE,
        draw: () => drawTrophyBoard(ctx, trophyScreenX, trophyScreenY, tick, curNearby?.id === 'achievements')
      });

      // Add Bookshelf (Certificates)
      const bookshelf = INTERACTIVE_ZONES.find(z => z.id === 'certificates')!;
      const bookshelfScreenX = Math.round(bookshelf.x * TILE_SIZE - camX);
      const bookshelfScreenY = Math.round(bookshelf.y * TILE_SIZE - camY);
      entities.push({
        y: (bookshelf.y + bookshelf.height) * TILE_SIZE,
        draw: () => drawBookshelf(ctx, bookshelfScreenX, bookshelfScreenY, tick, curNearby?.id === 'certificates')
      });

      // Add Mailbox (Contact)
      const mailbox = INTERACTIVE_ZONES.find(z => z.id === 'contact')!;
      const mailboxScreenX = Math.round(mailbox.x * TILE_SIZE - camX);
      const mailboxScreenY = Math.round(mailbox.y * TILE_SIZE - camY);
      entities.push({
        y: (mailbox.y + mailbox.height) * TILE_SIZE,
        draw: () => drawMailbox(ctx, mailboxScreenX, mailboxScreenY, tick, curNearby?.id === 'contact')
      });

      // Add Guidepost
      const guidepost = INTERACTIVE_ZONES.find(z => z.id === 'signpost')!;
      const guideScreenX = Math.round(guidepost.x * TILE_SIZE - camX);
      const guideScreenY = Math.round(guidepost.y * TILE_SIZE - camY);
      entities.push({
        y: (guidepost.y + guidepost.height) * TILE_SIZE,
        draw: () => drawGuidepost(ctx, guideScreenX, guideScreenY, curNearby?.id === 'signpost')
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
            draw: () => drawJukebox(ctx, decScreenX, decScreenY, tick, musicManager.isPlaying(), curNearby?.id === 'jukebox')
          });
        }
      });

      // Add Player Avatar
      const playerScreenX = Math.round(curPos.x - camX);
      const playerScreenY = Math.round(curPos.y - camY);
      entities.push({
        y: curPos.y,
        draw: () => drawPlayerAvatar(ctx, playerScreenX, playerScreenY, curDir, curMoving, curWalkFrame)
      });

      // Sort entities by Y coordinate to achieve authentic 2.5D depth
      entities.sort((a, b) => a.y - b.y);

      // Render sorted entities
      entities.forEach(ent => ent.draw());

      // 3. Subtle Quest-Marker Beacons above undiscovered core landmarks
      CORE_LANDMARK_IDS.forEach(id => {
        if (curDiscovered.has(id) || curNearby?.id === id) return;
        const zone = INTERACTIVE_ZONES.find(z => z.id === id);
        if (!zone) return;
        const bx = Math.round((zone.x + zone.width / 2) * TILE_SIZE - camX);
        const by = Math.round(zone.y * TILE_SIZE - camY - 6 + Math.sin(tick * 0.08 + zone.x) * 3);
        if (bx < -20 || bx > width + 20 || by < -20 || by > height + 20) return;

        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fillRect(bx - 7, by - 7, 16, 16);
        ctx.fillStyle = '#fbb938';
        ctx.fillRect(bx - 8, by - 8, 16, 16);
        ctx.strokeStyle = '#14141d';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx - 8, by - 8, 16, 16);
        ctx.fillStyle = '#14141d';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', bx, by + 0.5);
        ctx.restore();
      });

      // 4. Render Ambient Floating Fireflies / Golden Pollen
      particlesRef.current.forEach(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < 0) p.y = worldH;
        if (p.x < 0) p.x = worldW;
        if (p.x > worldW) p.x = 0;

        const px = p.x - camX;
        const py = p.y - camY;

        if (px >= -20 && px <= width + 20 && py >= -20 && py <= height + 20) {
          const pulse = 0.5 + Math.sin(tick * p.pulseSpeed) * 0.4;
          ctx.fillStyle = `rgba(253, 224, 71, ${p.alpha * pulse})`;
          ctx.fillRect(px, py, p.size, p.size);
        }
      });

      // 5. Warm Cozy Dusk / Afternoon Ambient Tint (Stardew-inspired golden hour)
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

      // 6. Draw Interaction Prompt Bubble if near a landmark
      if (curNearby) {
        const triggerCenterPx = curNearby.triggerX * TILE_SIZE + 16;
        const triggerCenterPy = curNearby.triggerY * TILE_SIZE;
        const promptScreenX = Math.round(triggerCenterPx - camX);
        const promptScreenY = Math.round(triggerCenterPy - camY);

        drawInteractionPrompt(ctx, promptScreenX, promptScreenY, curNearby.badgeText, tick);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [tileMap]);

  // Handle Canvas resize
  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-[#181824] ${nearbyZone ? 'cursor-pointer' : 'cursor-default'}`}
      onClick={() => {
        if (nearbyZone) onTriggerInteraction();
      }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
};
