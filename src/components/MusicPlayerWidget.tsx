import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, Disc3, Sparkles } from 'lucide-react';
import { musicManager } from '../utils/music';

interface MusicPlayerWidgetProps {
  compact?: boolean;
}

export const MusicPlayerWidget: React.FC<MusicPlayerWidgetProps> = ({ compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(musicManager.isPlaying());
  const [isMuted, setIsMuted] = useState(musicManager.getIsMuted());
  const [volume, setVolume] = useState(musicManager.getVolume());
  const [showVolumePopup, setShowVolumePopup] = useState(false);

  useEffect(() => {
    // Subscribe to music manager state changes
    const unsubscribe = musicManager.subscribe(() => {
      setIsPlaying(musicManager.isPlaying());
      setIsMuted(musicManager.getIsMuted());
      setVolume(musicManager.getVolume());
    });
    return unsubscribe;
  }, []);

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
    <div className="relative pointer-events-auto">
      {/* Music Widget Container */}
      <div 
        className={`bg-[#1e1e2cf5] backdrop-blur-md border-2 border-[#4a4458] hover:border-[#fbb938] rounded-xl px-2.5 py-1.5 shadow-pixel flex items-center gap-2 select-none transition-all ${
          isPlaying ? 'border-[#fbb938]/70 shadow-pixel-gold' : ''
        }`}
        title="Original Background Music: 'Littleroot Breeze' (Synthesized Handheld Chiptune)"
      >
        {/* Play / Pause Toggle Button */}
        <button
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause background music" : "Play original background music"}
          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold transition-all active:scale-95 ${
            isPlaying 
              ? 'bg-[#fbb938] text-[#14141d] shadow-pixel-sm' 
              : 'bg-[#2c2a3e] text-[#f7edd0] hover:bg-[#3d3a54] border border-[#5a556e]'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
        </button>

        {/* Track Title & Animated Equalizer */}
        <div 
          onClick={() => setShowVolumePopup(!showVolumePopup)} 
          className="cursor-pointer flex items-center gap-2 pr-1"
        >
          <div className="hidden sm:block text-left">
            <div className="flex items-center gap-1.5">
              <Disc3 className={`w-3.5 h-3.5 text-[#fbb938] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              <span className="font-mono text-[11px] font-bold text-[#f7edd0] tracking-wide">
                {musicManager.isUsingFile() ? 'Town Theme (MP3)' : 'Littleroot Breeze'}
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#a5a0b8] block">
              {isPlaying 
                ? (musicManager.isUsingFile() ? '♪ Playing soundtrack.mp3' : '♪ Original Town Theme') 
                : 'Off (Click Play)'}
            </span>
          </div>

          {/* Animated 4-Bar Pixel Equalizer */}
          <div className="flex items-end gap-0.5 h-4 w-4 px-0.5 py-0.5">
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-150 ${isPlaying ? 'h-3 animate-pulse' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-200 ${isPlaying ? 'h-4 animate-bounce' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-100 ${isPlaying ? 'h-2 animate-pulse' : 'h-1 opacity-40'}`} />
            <span className={`w-0.5 bg-[#fbb938] rounded-t-sm transition-all duration-300 ${isPlaying ? 'h-3.5 animate-bounce' : 'h-1 opacity-40'}`} />
          </div>
        </div>

        {/* Volume Mute Toggle */}
        <button
          onClick={handleToggleMute}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="p-1 rounded text-[#a5a0b8] hover:text-[#fbb938] active:scale-90 transition-all"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#ef4444]" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Popout Volume Slider Panel */}
      {showVolumePopup && (
        <div 
          className="absolute top-full right-0 mt-2 p-3 bg-[#1b1a27] border-2 border-[#fbb938] rounded-xl shadow-pixel-gold z-50 text-xs w-48 font-mono select-none"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#3c3749]">
            <span className="text-[10px] text-[#fbb938] font-bold">MUSIC VOLUME</span>
            <span className="text-[10px] text-[#a5a0b8]">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full accent-[#fbb938] cursor-pointer"
          />
          <p className="text-[9px] text-[#8e88a4] mt-2 leading-relaxed">
            Original nostalgic chiptune composition, procedural Web Audio.
          </p>
        </div>
      )}
    </div>
  );
};
