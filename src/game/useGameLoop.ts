import { useState, useEffect, useRef, useCallback } from 'react';
import { Direction, IdealId, InteractiveZone, ModalType } from '../types';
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
  onOpenIdeal: (idealId: IdealId) => void;
  isGameActive: boolean;
}

export function useGameLoop({
  tileMap,
  activeModal,
  setActiveModal,
  onDiscoverZone,
  onOpenIdeal,
  isGameActive
}: UseGameLoopProps) {
  // Player state (React state only updated when values actually change)
  const [playerPos, setPlayerPos] = useState({ x: START_X, y: START_Y });
  const [direction, setDirection] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [nearbyZone, setNearbyZone] = useState<InteractiveZone | null>(null);

  // Refs for high-frequency game loop without re-rendering delays
  const playerRef = useRef({ x: START_X, y: START_Y });
  const directionRef = useRef<Direction>('down');
  const isMovingRef = useRef(false);
  const walkFrameRef = useRef(0);
  const nearbyZoneRef = useRef<InteractiveZone | null>(null);
  const keysDownRef = useRef<Record<string, boolean>>({});
  const virtualInputRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const walkAnimAccumRef = useRef(0);
  const footstepAccumRef = useRef(14);
  const lastFrameTimeRef = useRef<number | null>(null);

  // Trigger interaction with nearby zone
  const triggerInteraction = useCallback(() => {
    const currentZone = nearbyZoneRef.current;
    if (currentZone) {
      soundManager.playInteract();
      onDiscoverZone(currentZone.id);
      if (currentZone.idealId) {
        onOpenIdeal(currentZone.idealId);
      } else {
        setActiveModal(currentZone.id as ModalType);
      }
    }
  }, [onDiscoverZone, onOpenIdeal, setActiveModal]);

  // Clear stuck inputs whenever modal opens, game becomes inactive, or window loses focus
  useEffect(() => {
    if (activeModal !== 'none' || !isGameActive) {
      keysDownRef.current = {};
      virtualInputRef.current = { dx: 0, dy: 0 };
      if (isMovingRef.current) {
        isMovingRef.current = false;
        setIsMoving(false);
      }
      if (walkFrameRef.current !== 0) {
        walkFrameRef.current = 0;
        setWalkFrame(0);
      }
      lastFrameTimeRef.current = null;
    }
  }, [activeModal, isGameActive]);

  // Handle keyboard inputs & window focus loss
  useEffect(() => {
    const clearInputs = () => {
      keysDownRef.current = {};
      virtualInputRef.current = { dx: 0, dy: 0 };
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture keys if user is typing in an input or textarea
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const lower = e.key.toLowerCase();

      // Close modal on Escape
      if (e.key === 'Escape') {
        if (activeModal !== 'none') {
          soundManager.playClose();
          setActiveModal('none');
          e.preventDefault();
        }
        return;
      }

      // If a modal is open or game is inactive, ignore movement/interact keys
      if (activeModal !== 'none' || !isGameActive) {
        return;
      }

      // Prevent browser scrolling for navigation & action keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      // Interaction keys: E, Enter, Space
      if (lower === 'e' || e.key === 'Enter' || e.key === ' ') {
        if (!e.repeat) {
          if (e.key === 'Enter' && target && target.tagName === 'BUTTON') {
            return; // Let focused buttons handle Enter naturally
          }
          e.preventDefault();
          triggerInteraction();
        }
        return;
      }

      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(lower)) {
        keysDownRef.current[lower] = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysDownRef.current[e.key.toLowerCase()] = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInputs();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeModal, isGameActive, setActiveModal, triggerInteraction]);

  // Set virtual D-pad input for mobile / touch
  const setVirtualInput = useCallback((dx: number, dy: number) => {
    virtualInputRef.current = { dx, dy };
  }, []);

  // Main frame-rate-independent game loop
  useEffect(() => {
    if (!isGameActive) return;

    let animationFrameId: number;
    lastFrameTimeRef.current = null;

    const loop = (now: number) => {
      // Normalize delta to 60fps frames, clamped to avoid big jumps after tab switches
      const dt =
        lastFrameTimeRef.current === null
          ? 1
          : Math.min(2, Math.max(0.25, (now - lastFrameTimeRef.current) / (1000 / 60)));
      lastFrameTimeRef.current = now;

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

        // Combine with mobile virtual D-pad input
        if (virtualInputRef.current.dx !== 0 || virtualInputRef.current.dy !== 0) {
          dx += virtualInputRef.current.dx;
          dy += virtualInputRef.current.dy;
        }

        // Normalize diagonal speed
        const mag = Math.hypot(dx, dy);
        if (mag > 1) {
          dx /= mag;
          dy /= mag;
        }

        const moving = mag > 0.01;
        if (moving !== isMovingRef.current) {
          isMovingRef.current = moving;
          setIsMoving(moving);
        }

        if (moving) {
          // Determine facing direction
          let newDir = directionRef.current;
          if (Math.abs(dy) > Math.abs(dx)) {
            newDir = dy < 0 ? 'up' : 'down';
          } else if (Math.abs(dx) > 0) {
            newDir = dx < 0 ? 'left' : 'right';
          }
          if (newDir !== directionRef.current) {
            directionRef.current = newDir;
            setDirection(newDir);
          }

          // Update walk cycle frame at a steady tempo
          walkAnimAccumRef.current += dt;
          if (walkAnimAccumRef.current >= 8) {
            walkAnimAccumRef.current -= 8;
            const nextFrame = (walkFrameRef.current + 1) % 4;
            walkFrameRef.current = nextFrame;
            setWalkFrame(nextFrame);
          }

          // Subtle footstep sound
          footstepAccumRef.current += dt;
          if (footstepAccumRef.current >= 18) {
            soundManager.playFootstep();
            footstepAccumRef.current -= 18;
          }

          // Calculate proposed new position (frame-rate independent)
          const moveDist = PLAYER_SPEED * dt;
          const targetX = playerRef.current.x + dx * moveDist;
          const targetY = playerRef.current.y + dy * moveDist;

          // Collision bounding box around feet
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

          if (finalX !== playerRef.current.x || finalY !== playerRef.current.y) {
            playerRef.current = { x: finalX, y: finalY };
            setPlayerPos({ x: finalX, y: finalY });
          }
        } else {
          if (walkFrameRef.current !== 0) {
            walkFrameRef.current = 0;
            setWalkFrame(0);
          }
          walkAnimAccumRef.current = 0;
          footstepAccumRef.current = 14;
        }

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

        if (closest?.id !== nearbyZoneRef.current?.id) {
          nearbyZoneRef.current = closest;
          setNearbyZone(closest);
        }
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
    setVirtualInput
  };
}
