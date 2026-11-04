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
  return (
    <>
      {/* Desktop Quick Hint Overlay (Bottom Left) */}
      <div className="hidden md:flex fixed bottom-6 left-6 z-20 items-center gap-3 bg-[#1e1e2cf0] backdrop-blur-sm border-2 border-[#4a4458] px-4 py-2.5 rounded-lg shadow-pixel text-xs text-[#f7edd0] select-none pointer-events-none">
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
          <span className="text-[#f7edd0]">Interact</span>
        </div>
        <span className="text-[#5a556e]">|</span>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="px-1.5 py-0.5 bg-[#2c2b3e] border border-[#5a556e] rounded text-[11px] text-[#a5a0b8]">ESC</span>
          <span className="text-[#a5a0b8]">Close</span>
        </div>
      </div>

      {/* Mobile Virtual D-Pad & Action Buttons (Visible on screens < 768px) */}
      <div className="md:hidden fixed bottom-6 inset-x-4 z-30 flex items-end justify-between pointer-events-none select-none">
        {/* Virtual 4-Way D-Pad */}
        <div className="pointer-events-auto bg-[#1b1a26d9] backdrop-blur-md p-2 rounded-2xl border-2 border-[#4a4458] shadow-pixel">
          <div className="grid grid-cols-3 gap-1.5 w-36 h-36">
            <div />
            <button
              aria-label="Move Up"
              onTouchStart={() => onVirtualMove(0, -1)}
              onTouchEnd={() => onVirtualMove(0, 0)}
              onMouseDown={() => onVirtualMove(0, -1)}
              onMouseUp={() => onVirtualMove(0, 0)}
              className="bg-[#2c2a3e] active:bg-[#fbb938] active:text-[#14141d] text-[#f7edd0] rounded-xl flex items-center justify-center border border-[#5a556e] active:scale-95 transition-transform"
            >
              <ArrowUp className="w-6 h-6" />
            </button>
            <div />

            <button
              aria-label="Move Left"
              onTouchStart={() => onVirtualMove(-1, 0)}
              onTouchEnd={() => onVirtualMove(0, 0)}
              onMouseDown={() => onVirtualMove(-1, 0)}
              onMouseUp={() => onVirtualMove(0, 0)}
              className="bg-[#2c2a3e] active:bg-[#fbb938] active:text-[#14141d] text-[#f7edd0] rounded-xl flex items-center justify-center border border-[#5a556e] active:scale-95 transition-transform"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            <div className="bg-[#181724] rounded-lg border border-[#3b3749] flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[#fbb938] opacity-60" />
            </div>

            <button
              aria-label="Move Right"
              onTouchStart={() => onVirtualMove(1, 0)}
              onTouchEnd={() => onVirtualMove(0, 0)}
              onMouseDown={() => onVirtualMove(1, 0)}
              onMouseUp={() => onVirtualMove(0, 0)}
              className="bg-[#2c2a3e] active:bg-[#fbb938] active:text-[#14141d] text-[#f7edd0] rounded-xl flex items-center justify-center border border-[#5a556e] active:scale-95 transition-transform"
            >
              <ArrowRight className="w-6 h-6" />
            </button>

            <div />
            <button
              aria-label="Move Down"
              onTouchStart={() => onVirtualMove(0, 1)}
              onTouchEnd={() => onVirtualMove(0, 0)}
              onMouseDown={() => onVirtualMove(0, 1)}
              onMouseUp={() => onVirtualMove(0, 0)}
              className="bg-[#2c2a3e] active:bg-[#fbb938] active:text-[#14141d] text-[#f7edd0] rounded-xl flex items-center justify-center border border-[#5a556e] active:scale-95 transition-transform"
            >
              <ArrowDown className="w-6 h-6" />
            </button>
            <div />
          </div>
        </div>

        {/* Mobile Action Button [E] */}
        <div className="pointer-events-auto flex flex-col items-center gap-2">
          {nearbyZone && (
            <div className="animate-bounce bg-[#fbb938] text-[#14141d] text-[11px] font-bold px-3 py-1 rounded-full shadow-pixel font-mono uppercase tracking-wider">
              {nearbyZone.badgeText}
            </div>
          )}
          <button
            onClick={onInteract}
            className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-mono font-bold shadow-pixel border-2 active:scale-90 transition-all ${
              nearbyZone 
                ? 'bg-[#fbb938] text-[#14141d] border-[#ffe17d] shadow-pixel-gold animate-pulse' 
                : 'bg-[#2c2a3e] text-[#a5a0b8] border-[#5a556e]'
            }`}
          >
            <Sparkles className="w-6 h-6 mb-0.5" />
            <span className="text-xs">INTERACT</span>
            <span className="text-[10px] opacity-75">(E)</span>
          </button>
        </div>
      </div>
    </>
  );
};
