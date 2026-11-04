import { useState, useEffect, useRef, useCallback } from 'react';
import { Direction, InteractiveZone, ModalType } from '../types';
import { 
  TILE_SIZE, 
  MAP_COLS, 
  MAP_ROWS, 
  PLAYER_SPEED, 
  INTERACTION_RADIUS, 
  START_X, 
  START_Y, 
  INTERACTIVE_ZONES 
} from './constants';
import { TileMap, checkCollision } from './mapData';
import { soundManager } from '../utils/sound';

interface UseGameLoopProps {
  tileMap: TileMap;
  activeModal: ModalType;
  setActiveModal: (modal: ModalType) => void;
  onDiscoverZone: (zoneId: string) => void;
  isGameActive: boolean;
}

export function useGameLoop({
  tileMap,
  activeModal,
  setActiveModal,
  onDiscoverZone,
  isGameActive
}: UseGameLoopProps) {
  // Player state
  const [playerPos, setPlayerPos] = useState({ x: START_X, y: START_Y });
  const [direction, setDirection] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [nearbyZone, setNearbyZone] = useState<InteractiveZone | null>(null);

  // Refs for high-frequency game loop without re-rendering delays
  const playerRef = useRef({ x: START_X, y: START_Y });
  const directionRef = useRef<Direction>('down');
  const isMovingRef = useRef(false);
  const keysDownRef = useRef<Record<string, boolean>>({});
  const virtualInputRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const tickRef = useRef(0);
  const footstepCounterRef = useRef(0);

  // Keep playerRef synchronized
  useEffect(() => {
    playerRef.current = playerPos;
  }, [playerPos]);

  // Handle keyboard inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture keys if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      // If escape is pressed, close current modal
      if (e.key === 'Escape') {
        if (activeModal !== 'none') {
          soundManager.playClose();
          setActiveModal('none');
          e.preventDefault();
          return;
        }
      }

      // Prevent scrolling for navigation keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      // If a modal is open, ignore movement keys
      if (activeModal !== 'none' || !isGameActive) {
        return;
      }

      // Interaction key: E, Enter, Space
      if (e.key === 'e' || e.key === 'E' || e.key === 'Enter') {
        e.preventDefault();
        triggerInteraction();
        return;
      }

      keysDownRef.current[e.key.toLowerCase()] = true;
      keysDownRef.current[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysDownRef.current[e.key.toLowerCase()] = false;
      keysDownRef.current[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [activeModal, isGameActive, nearbyZone]);

  // Trigger interaction with nearby zone
  const triggerInteraction = useCallback(() => {
    if (nearbyZone) {
      soundManager.playInteract();
      onDiscoverZone(nearbyZone.id);
      setActiveModal(nearbyZone.id as ModalType);
    }
  }, [nearbyZone, onDiscoverZone, setActiveModal]);

  // Set virtual joystick / D-pad input for mobile
  const setVirtualInput = useCallback((dx: number, dy: number) => {
    virtualInputRef.current = { dx, dy };
  }, []);

  // Main 60fps Game Loop
  useEffect(() => {
    if (!isGameActive) return;

    let animationFrameId: number;

    const loop = () => {
      tickRef.current++;

      // Only move if no modal is open
      if (activeModal === 'none') {
        let dx = 0;
        let dy = 0;

        // Check keyboard
        const k = keysDownRef.current;
        if (k['w'] || k['arrowup']) dy -= 1;
        if (k['s'] || k['arrowdown']) dy += 1;
        if (k['a'] || k['arrowleft']) dx -= 1;
        if (k['d'] || k['arrowright']) dx += 1;

        // Combine with mobile virtual joystick input
        if (virtualInputRef.current.dx !== 0 || virtualInputRef.current.dy !== 0) {
          dx += virtualInputRef.current.dx;
          dy += virtualInputRef.current.dy;
        }

        // Normalize diagonal speed
        if (dx !== 0 && dy !== 0) {
          const mag = Math.sqrt(dx * dx + dy * dy);
          dx = (dx / mag);
          dy = (dy / mag);
        }

        const moving = dx !== 0 || dy !== 0;
        isMovingRef.current = moving;

        if (moving) {
          // Determine facing direction
          let newDir = directionRef.current;
          if (Math.abs(dy) > Math.abs(dx)) {
            newDir = dy < 0 ? 'up' : 'down';
          } else if (Math.abs(dx) > 0) {
            newDir = dx < 0 ? 'left' : 'right';
          }
          directionRef.current = newDir;
          setDirection(newDir);

          // Update walk cycle frame
          if (tickRef.current % 8 === 0) {
            setWalkFrame(prev => (prev + 1) % 4);
          }

          // Subtle footstep sound
          footstepCounterRef.current++;
          if (footstepCounterRef.current >= 18) {
            soundManager.playFootstep();
            footstepCounterRef.current = 0;
          }

          // Calculate proposed new position
          const moveDist = PLAYER_SPEED;
          const targetX = playerRef.current.x + dx * moveDist;
          const targetY = playerRef.current.y + dy * moveDist;

          // Collision bounding box around feet
          // (x - 8, y - 10, width: 16, height: 10)
          const boxW = 16;
          const boxH = 10;

          let finalX = playerRef.current.x;
          let finalY = playerRef.current.y;

          // Test X movement independently (wall sliding)
          if (!checkCollision(targetX - boxW / 2, playerRef.current.y - boxH, boxW, boxH, tileMap.collision)) {
            finalX = targetX;
          }

          // Test Y movement independently (wall sliding)
          if (!checkCollision(finalX - boxW / 2, targetY - boxH, boxW, boxH, tileMap.collision)) {
            finalY = targetY;
          }

          // Boundary clamp to world map
          finalX = Math.max(TILE_SIZE * 2, Math.min((MAP_COLS - 2) * TILE_SIZE, finalX));
          finalY = Math.max(TILE_SIZE * 3, Math.min((MAP_ROWS - 2) * TILE_SIZE, finalY));

          playerRef.current = { x: finalX, y: finalY };
          setPlayerPos({ x: finalX, y: finalY });
        } else {
          setWalkFrame(0);
          footstepCounterRef.current = 14;
        }

        setIsMoving(moving);

        // Check proximity to interactive landmarks
        let closest: InteractiveZone | null = null;
        let minDistance = INTERACTION_RADIUS;

        for (const zone of INTERACTIVE_ZONES) {
          const triggerCenterPx = zone.triggerX * TILE_SIZE + 16;
          const triggerCenterPy = zone.triggerY * TILE_SIZE + 16;
          const dist = Math.hypot(playerRef.current.x - triggerCenterPx, playerRef.current.y - triggerCenterPy);

          if (dist < minDistance) {
            minDistance = dist;
            closest = zone;
          }
        }

        setNearbyZone(closest);
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeModal, isGameActive, tileMap]);

  return {
    playerPos,
    direction,
    isMoving,
    walkFrame,
    nearbyZone,
    triggerInteraction,
    setVirtualInput,
    tick: tickRef.current
  };
}
