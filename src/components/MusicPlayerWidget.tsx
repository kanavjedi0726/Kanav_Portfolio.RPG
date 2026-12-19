import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Disc3 } from 'lucide-react';
import { musicManager } from '../utils/music';

interface MusicPlayerWidgetProps {
  compact?: boolean;
}

export const MusicPlayerWidget: React.FC<MusicPlayerWidgetProps> = () => {
  const [isPlaying, setIsPlaying] = useState(musicManager.isPlaying());
  const [isMuted, setIsMuted] = useState(musicManager.getIsMuted());
  const [volume, setVolume] = useState(musicManager.getVolume());
  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsubscribe = musicManager.subscribe(() => {
      setIsPlaying(musicManager.isPlaying());
      setIsMuted(musicManager.getIsMuted());
      setVolume(musicManager.getVolume());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!showVolumePopup) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowVolumePopup(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowVolumePopup(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [showVolumePopup]);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    musicManager.toggle();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    musicManager.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const val = parseFloat(e.target.value);
    setVolume(val);
    musicManager.setVolume(val);
  };

  return (
    <div ref={containerRef} className="relative pointer-events-auto">
      {/* Music Widget Container */}
      <div
        className={`bg-[#1e1e2cf5] backdrop-blur-md border-2 border-[#4a4458] hover:border-[#fbb938] rounded-xl px-1.5 sm:px-2.5 py-1 sm:py-1.5 shadow-pixel flex items-center gap-1.5 sm:gap-2 select-none transition-all ${
          isPlaying ? 'border-[#fbb938]/70 shadow-pixel-gold' : ''
        }`}
        title={`Background Music: ${musicManager.getTrackTitle()}`}
      >
        {/* Play / Pause Toggle Button */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold transition-all active:scale-95 ${
            isPlaying
              ? 'bg-[#fbb938] text-[#14141d] shadow-pixel-sm'
              : 'bg-[#2c2a3e] text-[#f7edd0] hover:bg-[#3d3a54] border border-[#5a556e]'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
        </button>

        {/* Track Title & Animated Equalizer */}
        <button
          type="button"
          onClick={() => setShowVolumePopup(prev => !prev)}
          aria-label="Adjust music volume"
          className="cursor-pointer flex items-center gap-1.5 pr-0.5 text-left"
        >
          <div className="hidden lg:block">
            <div className="flex items-center gap-1">
              <Disc3 className={`w-3.5 h-3.5 text-[#fbb938] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              <span className="font-mono text-[10px] font-bold text-[#f7edd0] tracking-wide whitespace-nowrap">
                {musicManager.isUsingFile() ? 'Town Theme' : 'Soundtrack'}
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#a5a0b8] block leading-tight">
              {isPlaying ? '♪ Playing' : 'Off'}
            </span>
          </div>

          {/* Animated 4-Bar Pixel Equalizer */}
          <div className="flex items-end gap-0.5 h-4 w-3.5 py-0.5" aria-hidden="true">
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-150 ${isPlaying && !isMuted ? 'h-3 animate-pulse' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-200 ${isPlaying && !isMuted ? 'h-4 animate-bounce' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-100 ${isPlaying && !isMuted ? 'h-2 animate-pulse' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-300 ${isPlaying && !isMuted ? 'h-3.5 animate-bounce' : 'h-1 opacity-40'}`} />
          </div>
        </button>

        {/* Volume Mute Toggle */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="hidden sm:inline-flex p-1 rounded text-[#a5a0b8] hover:text-[#fbb938] active:scale-90 transition-all"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#ef4444]" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Popout Volume Slider Panel */}
      {showVolumePopup && (
        <div
          className="absolute top-full right-0 mt-2 p-3 bg-[#1b1a27] border-2 border-[#fbb938] rounded-xl shadow-pixel-gold z-50 text-xs w-52 font-mono select-none animate-panel-pop"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#3c3749]">
            <span className="text-[10px] text-[#fbb938] font-bold">MUSIC VOLUME</span>
            <span className="text-[10px] text-[#a5a0b8]">{isMuted ? 'Muted' : `${Math.round(volume * 100)}%`}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            aria-label="Music volume slider"
            className="w-full accent-[#fbb938] cursor-pointer"
          />
          <button
            type="button"
            onClick={handleToggleMute}
            className="mt-2 sm:hidden w-full py-1.5 rounded-lg bg-[#2c2a3e] border border-[#4a4458] text-[10px] text-[#f7edd0] flex items-center justify-center gap-1.5"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#ef4444]" /> : <Volume2 className="w-3.5 h-3.5 text-[#4ade80]" />}
            <span>{isMuted ? 'Unmute Music' : 'Mute Music'}</span>
          </button>
          <p className="text-[9px] text-[#8e88a4] mt-2 leading-relaxed">
            {musicManager.isUsingFile()
              ? 'Playing the custom village soundtrack.'
              : 'Town soundtrack with synthesized Web Audio fallback.'}
          </p>
        </div>
      )}
    </div>
  );
};
