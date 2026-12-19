import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { InteractiveZone } from '../types';

interface GameControlsProps {
  onVirtualMove: (dx: number, dy: number) => void;
  onInteract: () => void;
  nearbyZone: InteractiveZone | null;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onVirtualMove,
  onInteract,
  nearbyZone
}) => {
  const stopMove = () => onVirtualMove(0, 0);

  const dpadBtnProps = (dx: number, dy: number, label: string) => ({
    type: 'button' as const,
    'aria-label': label,
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      onVirtualMove(dx, dy);
    },
    onPointerUp: stopMove,
    onPointerCancel: stopMove,
    onPointerLeave: stopMove,
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    className:
      'touch-none bg-[#2c2a3e] active:bg-[#fbb938] active:text-[#14141d] text-[#f7edd0] rounded-xl flex items-center justify-center border border-[#5a556e] active:scale-95 transition-transform select-none'
  });

  return (
    <>
      {/* Desktop Quick Hint Overlay (Bottom Left) */}
      <div className="hidden md:flex fixed bottom-5 left-5 z-20 items-center gap-3 bg-[#1e1e2cf0] backdrop-blur-sm border-2 border-[#4a4458] px-4 py-2.5 rounded-xl shadow-pixel text-xs text-[#f7edd0] select-none pointer-events-none">
        <div className="flex items-center gap-1 font-mono">
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] font-bold text-[#fbb938]">W</span>
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] font-bold text-[#fbb938]">A</span>
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] font-bold text-[#fbb938]">S</span>
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] font-bold text-[#fbb938]">D</span>
          <span className="text-[#a5a0b8] ml-1">/ Arrows</span>
        </div>
        <span className="text-[#5a556e]">|</span>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="px-2 py-0.5 bg-[#fbb938] text-[#14141d] font-bold rounded text-[11px]">E</span>
          <span className="text-[#a5a0b8]">/ Space</span>
          <span className="text-[#f7edd0]">Interact</span>
        </div>
        <span className="text-[#5a556e]">|</span>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] text-[#a5a0b8]">ESC</span>
          <span className="text-[#a5a0b8]">Close</span>
        </div>
      </div>

      {/* Desktop Contextual Prompt Pill (Bottom Right when near a landmark) */}
      {nearbyZone && (
        <button
          type="button"
          onClick={onInteract}
          className="hidden md:flex fixed bottom-5 right-5 z-20 items-center gap-2.5 bg-[#1e1e2cf5] hover:bg-[#2a273f] border-2 border-[#fbb938] px-4 py-2.5 rounded-xl shadow-pixel-gold text-xs font-mono text-[#f7edd0] active:scale-95 transition-all"
        >
          <span className="px-2 py-0.5 bg-[#fbb938] text-[#14141d] font-bold rounded">E</span>
          <span className="text-[#fbb938] font-bold">{nearbyZone.name}</span>
          <span className="text-[#a5a0b8]">— Inspect</span>
        </button>
      )}

      {/* Mobile / Touch Virtual D-Pad & Action Buttons (Visible on screens < 768px) */}
      <div className="md:hidden fixed bottom-5 inset-x-4 z-30 flex items-end justify-between pointer-events-none select-none pb-[env(safe-area-inset-bottom)]">
        {/* Virtual 4-Way D-Pad */}
        <div className="pointer-events-auto touch-none bg-[#1b1a26d9] backdrop-blur-md p-2 rounded-2xl border-2 border-[#4a4458] shadow-pixel">
          <div className="grid grid-cols-3 gap-1.5 w-32 h-32 sm:w-36 sm:h-36">
            <div />
            <button {...dpadBtnProps(0, -1, 'Move Up')}>
              <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div />

            <button {...dpadBtnProps(-1, 0, 'Move Left')}>
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="bg-[#181724] rounded-lg border border-[#3b3749] flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#fbb938] opacity-60" />
            </div>

            <button {...dpadBtnProps(1, 0, 'Move Right')}>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div />
            <button {...dpadBtnProps(0, 1, 'Move Down')}>
              <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div />
          </div>
        </div>

        {/* Mobile Action Button [E] */}
        <div className="pointer-events-auto flex flex-col items-center gap-2">
          {nearbyZone && (
            <div className="animate-bounce bg-[#fbb938] text-[#14141d] text-[10px] font-bold px-3 py-1 rounded-full shadow-pixel font-mono uppercase tracking-wider max-w-[140px] truncate">
              {nearbyZone.badgeText}
            </div>
          )}
          <button
            type="button"
            onClick={onInteract}
            aria-label={nearbyZone ? `Interact with ${nearbyZone.name}` : 'Interact'}
            className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-mono font-bold shadow-pixel border-2 active:scale-90 transition-all ${
              nearbyZone
                ? 'bg-[#fbb938] text-[#14141d] border-[#ffe17d] shadow-pixel-gold'
                : 'bg-[#2c2a3e]/90 text-[#a5a0b8] border-[#5a556e]'
            }`}
          >
            <Sparkles className="w-6 h-6 mb-0.5" />
            <span className="text-[11px]">INTERACT</span>
            <span className="text-[10px] opacity-75">{nearbyZone ? 'TAP' : '(E)'}</span>
          </button>
        </div>
      </div>
    </>
  );
};
