import React, { useEffect, useRef, useState } from 'react';
import { dayNightManager } from '../game/dayNight';

interface PixelPortraitProps {
  size?: number; // rendered display size in CSS px
  className?: string;
}

/**
 * High-detail 48x48 retro RPG pixel-art character portrait for Kanav Lodha.
 * Consistent with the in-game player avatar:
 * - Black, slightly curly textured hair with natural volume
 * - Warm natural skin tone with gentle shading & realistic proportions
 * - Friendly, calm expression
 * - Cozy golden-yellow hoodie with hood rim & drawstrings
 * - Syncs subtle mountain sky backdrop with the world's Day/Night mode
 *
 * NOTE: Ready to be likeness-refined once personal reference photographs are provided.
 */
export const PixelPortrait: React.FC<PixelPortraitProps> = ({ size = 128, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isNight, setIsNight] = useState(dayNightManager.isNight());

  useEffect(() => {
    return dayNightManager.subscribe(() => {
      setIsNight(dayNightManager.isNight());
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;

    const p = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // --- 1. Background Sky & Distant Mountain Silhouette (48x48 grid) ---
    if (isNight) {
      p(0, 0, 48, 16, '#141738');
      p(0, 16, 48, 14, '#232250');
      p(0, 30, 48, 18, '#2d2b5c');
      // Subtle stars
      p(6, 5, 1, 1, '#fef08a');
      p(14, 9, 1, 1, '#e2e8f0');
      p(36, 4, 1, 1, '#bae6fd');
      p(42, 11, 1, 1, '#fef08a');
      // Small pixel moon
      p(39, 5, 4, 4, '#f1f5f9');
      p(40, 6, 1, 1, '#cbd5e1');
      // Distant mountains
      p(0, 29, 14, 6, '#1a2342');
      p(3, 26, 8, 3, '#1a2342');
      p(33, 27, 15, 8, '#1a2342');
      p(37, 24, 9, 3, '#1a2342');
    } else {
      p(0, 0, 48, 16, '#4b90c8');
      p(0, 16, 48, 14, '#7bb7e3');
      p(0, 30, 48, 18, '#b6dcf2');
      // Soft pixel cloud
      p(3, 8, 9, 3, '#f8fafc');
      p(5, 6, 5, 2, '#f8fafc');
      p(35, 6, 9, 3, '#f8fafc');
      p(38, 4, 4, 2, '#f8fafc');
      // Distant mountains
      p(0, 29, 14, 6, '#5b828e');
      p(3, 26, 8, 3, '#5b828e');
      p(33, 27, 15, 8, '#5b828e');
      p(37, 24, 9, 3, '#5b828e');
    }

    // Subtle warm sunlit/moonlit portrait rim behind shoulders
    p(0, 34, 48, 14, isNight ? '#1b2038' : '#3a6b48');

    // --- 2. Palette ---
    const outline = '#18141c';
    const hairDark = '#141418';
    const hairMid = '#222129';
    const hairHi = '#363440';

    const skinLight = '#f6cfa9';
    const skinMid = '#e9b88b';
    const skinShadow = '#cf9467';
    const skinDeep = '#a96e46';

    const hoodieLight = '#fbbf24';
    const hoodieMid = '#f59e0b';
    const hoodieShade = '#d97706';
    const hoodieDark = '#92400e';
    const stringCol = '#fef3c7';
    const collarInner = '#3b2416';

    // --- 3. Shoulders & Cozy Yellow Hoodie ---
    // Base outline silhouette
    p(7, 36, 34, 12, outline);
    p(9, 34, 30, 14, outline);
    p(12, 33, 24, 15, outline);

    // Main hoodie torso & shoulders
    p(8, 37, 32, 11, hoodieShade);
    p(10, 35, 28, 13, hoodieMid);
    p(12, 34, 24, 14, hoodieMid);

    // Shoulder light highlights
    p(10, 35, 6, 3, hoodieLight);
    p(32, 35, 5, 3, hoodieLight);
    p(15, 38, 18, 10, hoodieMid);
    // Subtle center fold shadow
    p(11, 41, 2, 7, hoodieShade);
    p(35, 41, 2, 7, hoodieShade);
    p(19, 43, 10, 5, hoodieShade);
    p(21, 45, 6, 3, hoodieDark);

    // Hoodie hood rim around neck
    p(14, 32, 20, 4, outline);
    p(15, 33, 18, 4, hoodieLight);
    p(16, 35, 16, 2, hoodieMid);
    p(18, 33, 12, 3, collarInner);

    // White drawstrings
    p(19, 36, 2, 9, stringCol);
    p(27, 36, 2, 8, stringCol);
    p(19, 45, 2, 1, hoodieDark);
    p(27, 44, 2, 1, hoodieDark);

    // Neck with natural chin shadow
    p(20, 29, 8, 6, skinShadow);
    p(21, 31, 6, 4, skinMid);
    p(20, 29, 8, 2, skinDeep);

    // --- 4. Head, Face Shape & Natural Features ---
    // Head outline
    p(15, 12, 18, 18, outline);
    p(14, 15, 20, 12, outline);
    p(17, 29, 14, 2, outline);

    // Ears
    p(13, 19, 2, 5, outline);
    p(14, 20, 2, 3, skinShadow);
    p(33, 19, 2, 5, outline);
    p(32, 20, 2, 3, skinShadow);

    // Base face fill
    p(15, 14, 18, 14, skinMid);
    p(16, 13, 16, 16, skinMid);
    p(18, 28, 12, 2, skinShadow);

    // Soft forehead, cheek & nose bridge lighting
    p(17, 15, 14, 7, skinLight);
    p(17, 22, 4, 4, skinLight);
    p(27, 22, 4, 4, skinLight);
    p(22, 20, 4, 5, skinLight);

    // Subtle jawline & temple shading
    p(15, 23, 2, 4, skinShadow);
    p(31, 23, 2, 4, skinShadow);
    p(17, 26, 2, 2, skinShadow);
    p(29, 26, 2, 2, skinShadow);

    // Slight warm cheek tint (very natural)
    p(17, 23, 2, 1, '#df9e82');
    p(29, 23, 2, 1, '#df9e82');

    // Relaxed natural eyebrows
    p(17, 17, 4, 1, hairDark);
    p(27, 17, 4, 1, hairDark);
    p(17, 18, 1, 1, hairMid);
    p(30, 18, 1, 1, hairMid);

    // Expressive eyes with warm crisp highlights
    // Left eye
    p(18, 19, 3, 3, '#f8fafc');
    p(19, 19, 2, 3, '#1e1b2e');
    p(19, 19, 1, 1, '#ffffff');
    // Right eye
    p(27, 19, 3, 3, '#f8fafc');
    p(27, 19, 2, 3, '#1e1b2e');
    p(27, 19, 1, 1, '#ffffff');
    // Subtle lower lash line
    p(18, 22, 3, 1, skinShadow);
    p(27, 22, 3, 1, skinShadow);

    // Subtle natural nose
    p(23, 22, 2, 2, skinShadow);
    p(24, 21, 1, 1, skinLight);

    // Friendly calm smile
    p(21, 25, 6, 1, skinDeep);
    p(20, 24, 1, 1, skinShadow);
    p(27, 24, 1, 1, skinShadow);
    p(22, 26, 4, 1, skinShadow);

    // --- 5. Black Slightly Curly Hair with Natural Textured Volume ---
    // Crown volume
    p(14, 7, 20, 7, hairDark);
    p(16, 5, 16, 3, hairDark);
    p(19, 4, 10, 2, hairDark);

    // Outer curl texture puffs
    p(13, 9, 3, 5, hairDark);
    p(32, 9, 3, 5, hairDark);
    p(12, 12, 3, 7, hairDark);
    p(33, 12, 3, 7, hairDark);
    p(13, 16, 2, 3, hairDark);
    p(33, 16, 2, 3, hairDark);

    // Side locks framing temples naturally
    p(14, 14, 2, 5, hairDark);
    p(32, 14, 2, 5, hairDark);

    // Curly fringe across forehead (natural wavy edge)
    p(15, 12, 5, 3, hairDark);
    p(20, 12, 5, 2, hairDark);
    p(25, 12, 4, 3, hairDark);
    p(29, 12, 4, 3, hairDark);
    p(16, 14, 2, 2, hairDark);
    p(22, 13, 2, 2, hairDark);
    p(27, 14, 2, 2, hairDark);
    p(19, 14, 2, 1, hairMid);

    // Textured midtone & highlight curls for retro RPG depth
    p(16, 7, 4, 2, hairMid);
    p(22, 6, 5, 2, hairMid);
    p(28, 8, 4, 2, hairMid);
    p(14, 10, 3, 2, hairMid);
    p(19, 9, 4, 2, hairMid);
    p(25, 10, 4, 2, hairMid);
    p(17, 6, 2, 1, hairHi);
    p(23, 5, 3, 1, hairHi);
    p(29, 7, 2, 1, hairHi);
    p(19, 8, 2, 1, hairHi);
    p(26, 9, 2, 1, hairHi);

    // Clean inner frame vignette pixel shadow at corners
    p(0, 0, 1, 1, 'rgba(0,0,0,0.25)');
    p(47, 0, 1, 1, 'rgba(0,0,0,0.25)');
    p(0, 47, 1, 1, 'rgba(0,0,0,0.25)');
    p(47, 47, 1, 1, 'rgba(0,0,0,0.25)');
  }, [isNight]);

  return (
    <canvas
      ref={canvasRef}
      width={48}
      height={48}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        imageRendering: 'pixelated',
      }}
      className={`block rounded-xl border-2 border-[#fbb938] shadow-pixel bg-[#1b1a27] ${className}`}
      aria-label="Pixel-art portrait of Kanav Lodha"
    />
  );
};
