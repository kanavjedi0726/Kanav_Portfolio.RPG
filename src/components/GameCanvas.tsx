import React, { useRef, useEffect } from 'react';
import { Direction, InteractiveZone } from '../types';
import { TILE_SIZE, MAP_COLS, MAP_ROWS, SKY_ROWS, INTERACTIVE_ZONES } from '../game/constants';
import { TileMap } from '../game/mapData';
import { IDEALS_BY_ID } from '../game/ideals';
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
import {
  drawExtendedTile,
  drawWaterfall,
  drawCherryBlossomTree,
  drawBambooCluster,
  drawStoneLantern,
  drawToriiGate,
  drawMountainShrine,
  drawIdealTablet,
  drawMountainRock
} from '../game/worldSprites';
import { WorldAtmosphere } from '../game/atmosphere';
import { dayNightManager } from '../game/dayNight';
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
  const atmosphereRef = useRef<WorldAtmosphere | null>(null);

  if (!atmosphereRef.current) {
    atmosphereRef.current = new WorldAtmosphere();
  }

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

      const nightFactor = dayNightManager.step(dt);
      const atmosphere = atmosphereRef.current!;
      atmosphere.update(dt, nightFactor);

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

      // Camera coordinates centered on player (slightly nudged up near north sky so peaks shine)
      const targetCamX = curPos.x - width / 2;
      const targetCamY = curPos.y - height / 2 - 18;

      const worldW = MAP_COLS * TILE_SIZE;
      const worldH = MAP_ROWS * TILE_SIZE;
      const camX = width >= worldW
        ? (worldW - width) / 2
        : Math.max(0, Math.min(worldW - width, targetCamX));
      const camY = height >= worldH
        ? (worldH - height) / 2
        : Math.max(0, Math.min(worldH - height, targetCamY));

      // Clear background
      ctx.fillStyle = nightFactor > 0.5 ? '#0e1129' : '#1c2430';
      ctx.fillRect(0, 0, width, height);

      // 1. Render Ground Tiles (skipping sky vista rows 0..SKY_ROWS-1)
      const startCol = Math.max(0, Math.floor(camX / TILE_SIZE));
      const endCol = Math.min(MAP_COLS - 1, Math.ceil((camX + width) / TILE_SIZE));
      const startRow = Math.max(SKY_ROWS, Math.floor(camY / TILE_SIZE));
      const endRow = Math.min(MAP_ROWS - 1, Math.ceil((camY + height) / TILE_SIZE));

      for (let r = startRow; r <= endRow; r++) {
        for (let c = startCol; c <= endCol; c++) {
          const screenX = Math.round(c * TILE_SIZE - camX);
          const screenY = Math.round(r * TILE_SIZE - camY);
          const tileType = tileMap.ground[r][c];
          if (tileType >= 5) {
            drawExtendedTile(ctx, tileType, screenX, screenY, tick, c, r);
          } else {
            drawTile(ctx, tileType, screenX, screenY, tick, c, r);
          }
        }
      }

      // 2. Render Distant Sky, Stars, Moon/Sun, Aurora, Shooting Stars, Clouds, Birds & Mountains
      atmosphere.drawSkyAndMountains(ctx, camX, camY, width, tick, nightFactor);

      // 3. Render Waterfall cascading down cliff behind plunge pool (cols 26..29, rows 6..11)
      const wfX = Math.round(26 * TILE_SIZE - camX);
      const wfY = Math.round(6 * TILE_SIZE - camY);
      if (wfX + 140 > 0 && wfX - 20 < width && wfY + 210 > 0 && wfY < height) {
        drawWaterfall(ctx, wfX, wfY, tick, curNearby?.id === 'waterfall');
      }

      // 4. Collect all renderable entities for Y-sorting (depth / 2.5D sorting)
      interface RenderableEntity {
        y: number;
        draw: () => void;
      }

      const entities: RenderableEntity[] = [];

      // Existing Village Landmarks
      const cabin = INTERACTIVE_ZONES.find(z => z.id === 'about')!;
      const cabinScreenX = Math.round(cabin.x * TILE_SIZE - camX);
      const cabinScreenY = Math.round(cabin.y * TILE_SIZE - camY);
      entities.push({
        y: (cabin.y + cabin.height) * TILE_SIZE,
        draw: () => drawCabin(ctx, cabinScreenX, cabinScreenY, tick, curNearby?.id === 'about')
      });

      const workshop = INTERACTIVE_ZONES.find(z => z.id === 'projects')!;
      const workshopScreenX = Math.round(workshop.x * TILE_SIZE - camX);
      const workshopScreenY = Math.round(workshop.y * TILE_SIZE - camY);
      entities.push({
        y: (workshop.y + workshop.height) * TILE_SIZE,
        draw: () => drawWorkshop(ctx, workshopScreenX, workshopScreenY, tick, curNearby?.id === 'projects')
      });

      const monolith = INTERACTIVE_ZONES.find(z => z.id === 'skills')!;
      const monolithScreenX = Math.round(monolith.x * TILE_SIZE - camX);
      const monolithScreenY = Math.round(monolith.y * TILE_SIZE - camY);
      entities.push({
        y: (monolith.y + monolith.height) * TILE_SIZE,
        draw: () => drawSkillMonolith(ctx, monolithScreenX, monolithScreenY, tick, curNearby?.id === 'skills')
      });

      const trophyBoard = INTERACTIVE_ZONES.find(z => z.id === 'achievements')!;
      const trophyScreenX = Math.round(trophyBoard.x * TILE_SIZE - camX);
      const trophyScreenY = Math.round(trophyBoard.y * TILE_SIZE - camY);
      entities.push({
        y: (trophyBoard.y + trophyBoard.height) * TILE_SIZE,
        draw: () => drawTrophyBoard(ctx, trophyScreenX, trophyScreenY, tick, curNearby?.id === 'achievements')
      });

      const bookshelf = INTERACTIVE_ZONES.find(z => z.id === 'certificates')!;
      const bookshelfScreenX = Math.round(bookshelf.x * TILE_SIZE - camX);
      const bookshelfScreenY = Math.round(bookshelf.y * TILE_SIZE - camY);
      entities.push({
        y: (bookshelf.y + bookshelf.height) * TILE_SIZE,
        draw: () => drawBookshelf(ctx, bookshelfScreenX, bookshelfScreenY, tick, curNearby?.id === 'certificates')
      });

      const mailbox = INTERACTIVE_ZONES.find(z => z.id === 'contact')!;
      const mailboxScreenX = Math.round(mailbox.x * TILE_SIZE - camX);
      const mailboxScreenY = Math.round(mailbox.y * TILE_SIZE - camY);
      entities.push({
        y: (mailbox.y + mailbox.height) * TILE_SIZE,
        draw: () => drawMailbox(ctx, mailboxScreenX, mailboxScreenY, tick, curNearby?.id === 'contact')
      });

      const guidepost = INTERACTIVE_ZONES.find(z => z.id === 'signpost')!;
      const guideScreenX = Math.round(guidepost.x * TILE_SIZE - camX);
      const guideScreenY = Math.round(guidepost.y * TILE_SIZE - camY);
      entities.push({
        y: (guidepost.y + guidepost.height) * TILE_SIZE,
        draw: () => drawGuidepost(ctx, guideScreenX, guideScreenY, curNearby?.id === 'signpost')
      });

      // Hidden Hall of Ideals — Japanese Mountain Shrine
      const shrine = INTERACTIVE_ZONES.find(z => z.id === 'shrine')!;
      const shrineScreenX = Math.round(shrine.x * TILE_SIZE - camX);
      const shrineScreenY = Math.round(shrine.y * TILE_SIZE - camY);
      entities.push({
        y: (shrine.y + shrine.height) * TILE_SIZE - 10,
        draw: () => drawMountainShrine(ctx, shrineScreenX, shrineScreenY, tick, nightFactor, curNearby?.id === 'shrine')
      });

      // Traditional Red Torii Gate spanning staircase at cols 12..15, row 16
      const toriiScreenX = Math.round(12 * TILE_SIZE - camX);
      const toriiScreenY = Math.round(16 * TILE_SIZE - camY);
      entities.push({
        y: 17 * TILE_SIZE - 4,
        draw: () => drawToriiGate(ctx, toriiScreenX, toriiScreenY)
      });

      // 7 Glowing Ideal Inscription Tablets around the Shrine Courtyard
      INTERACTIVE_ZONES.forEach(zone => {
        if (!zone.idealId) return;
        const entry = IDEALS_BY_ID[zone.idealId];
        const tx = Math.round(zone.x * TILE_SIZE - camX);
        const ty = Math.round(zone.y * TILE_SIZE - camY);
        entities.push({
          y: (zone.y + 1) * TILE_SIZE - 2,
          draw: () =>
            drawIdealTablet(
              ctx,
              tx,
              ty,
              entry.accent,
              tick,
              nightFactor,
              curNearby?.id === zone.id,
              curDiscovered.has(zone.id)
            )
        });
      });

      // Map Decorations (Trees, Sakura, Bamboo, Lanterns, Stone Lanterns, Rocks, Sunflowers, Benches, Jukebox)
      tileMap.decorations.forEach(dec => {
        const decScreenX = Math.round(dec.x * TILE_SIZE - camX);
        const decScreenY = Math.round(dec.y * TILE_SIZE - camY);
        if (decScreenX < -96 || decScreenX > width + 96 || decScreenY < -96 || decScreenY > height + 96) {
          return;
        }

        switch (dec.type) {
          case 'tree':
            entities.push({
              y: (dec.y + 2) * TILE_SIZE,
              draw: () => drawTree(ctx, decScreenX, decScreenY)
            });
            break;
          case 'cherryBlossom':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE + 18,
              draw: () => drawCherryBlossomTree(ctx, decScreenX, decScreenY, tick, dec.x + dec.y)
            });
            break;
          case 'bamboo':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawBambooCluster(ctx, decScreenX, decScreenY, tick, dec.x * 3 + dec.y)
            });
            break;
          case 'stoneLantern':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawStoneLantern(ctx, decScreenX, decScreenY, tick, nightFactor)
            });
            break;
          case 'rock':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawMountainRock(ctx, decScreenX, decScreenY)
            });
            break;
          case 'lantern':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawLantern(ctx, decScreenX, decScreenY, tick)
            });
            break;
          case 'bench':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawBench(ctx, decScreenX, decScreenY)
            });
            break;
          case 'sunflower':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawSunflower(ctx, decScreenX, decScreenY, tick, dec.x + dec.y)
            });
            break;
          case 'jukebox':
            entities.push({
              y: (dec.y + 1) * TILE_SIZE,
              draw: () => drawJukebox(ctx, decScreenX, decScreenY, tick, musicManager.isPlaying(), curNearby?.id === 'jukebox')
            });
            break;
        }
      });

      // Player Avatar
      const playerScreenX = Math.round(curPos.x - camX);
      const playerScreenY = Math.round(curPos.y - camY);
      entities.push({
        y: curPos.y,
        draw: () => drawPlayerAvatar(ctx, playerScreenX, playerScreenY, curDir, curMoving, curWalkFrame)
      });

      // Sort entities by Y coordinate for authentic 2.5D depth
      entities.sort((a, b) => a.y - b.y);
      entities.forEach(ent => ent.draw());

      // 5. Smooth Day/Night Lighting Wash
      atmosphere.drawLightingOverlay(ctx, width, height, nightFactor);

      // 6. Extra warm glowing lantern halos layered ON TOP of night shade so lanterns feel magical
      if (nightFactor > 0.15) {
        tileMap.decorations.forEach(dec => {
          if (dec.type !== 'lantern' && dec.type !== 'stoneLantern') return;
          const lx = Math.round(dec.x * TILE_SIZE - camX) + 16;
          const ly = Math.round(dec.y * TILE_SIZE - camY) + 10;
          if (lx < -60 || lx > width + 60 || ly < -60 || ly > height + 60) return;
          const r = dec.type === 'stoneLantern' ? 42 : 46;
          const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, r);
          g.addColorStop(0, `rgba(254, 240, 138, ${0.38 * nightFactor})`);
          g.addColorStop(1, 'rgba(254, 240, 138, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 7. Ambient Foreground Particles (Sakura petals, Butterflies in Day, Fireflies in Night)
      atmosphere.drawForegroundParticles(ctx, camX, camY, width, height, tick, nightFactor);

      // 8. Subtle Quest-Marker Beacons above undiscovered CORE landmarks ONLY (hidden shrine stays secret!)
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

      // 9. Interaction Prompt Bubble if near any landmark or secret ideal tablet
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
