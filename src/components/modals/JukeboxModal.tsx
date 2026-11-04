import React, { useState, useEffect } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { Play, Pause, Volume2, VolumeX, Music, Disc3, Sparkles, Sliders } from 'lucide-react';
import { musicManager } from '../../utils/music';

interface JukeboxModalProps {
  onClose: () => void;
}

export const JukeboxModal: React.FC<JukeboxModalProps> = ({ onClose }) => {
  const [isPlaying, setIsPlaying] = useState(musicManager.isPlaying());
  const [isMuted, setIsMuted] = useState(musicManager.getIsMuted());
  const [volume, setVolume] = useState(musicManager.getVolume());

  useEffect(() => {
    const unsub = musicManager.subscribe(() => {
      setIsPlaying(musicManager.isPlaying());
      setIsMuted(musicManager.getIsMuted());
      setVolume(musicManager.getVolume());
    });
    return unsub;
  }, []);

  return (
    <DialoguePanel
      title="Cabin Phonograph — Town Jukebox"
      badgeText="Original Soundtrack"
      subtitle="Cozy Nostalgic Chiptune Player"
      onClose={onClose}
      maxWidth="max-w-md"
    >
      <div className="space-y-5 text-center">
        
        {/* Animated Turntable Art */}
        <div className="relative mx-auto w-28 h-28 bg-[#181624] border-2 border-[#fbb938] rounded-2xl flex flex-col items-center justify-center p-3 shadow-pixel-gold overflow-hidden">
          {/* Spinning Vinyl Record */}
          <div className="relative flex items-center justify-center">
            <Disc3 
              className={`w-16 h-16 text-[#3b3749] ${isPlaying ? 'animate-spin text-[#fbb938]' : ''}`} 
              style={{ animationDuration: '3s' }} 
            />
            <div className="absolute w-4 h-4 rounded-full bg-[#ef4444] border-2 border-[#181624]" />
          </div>

          {isPlaying && (
            <div className="absolute top-2 right-2 text-xs text-[#fbb938] animate-bounce">
              ♪
            </div>
          )}
        </div>

        {/* Track Metadata */}
        <div>
          <h3 className="font-pixel text-sm text-[#fbb938] tracking-wider mb-1">
            {musicManager.isUsingFile() ? 'Town Soundtrack' : 'Littleroot Breeze'}
          </h3>
          <p className="text-xs text-[#dcd7eb] font-mono">
            {musicManager.isUsingFile() ? 'Connected: public/soundtrack.mp3' : 'Original Handheld RPG Town Soundtrack'}
          </p>
          <p className="text-[11px] text-[#a5a0b8] font-sans mt-2 max-w-xs mx-auto leading-relaxed">
            {musicManager.isUsingFile() 
              ? 'Currently playing your custom audio file (public/soundtrack.mp3). Fallback to procedural chiptune synthesizer is active if file is removed.' 
              : 'Inspired by the peaceful, warm nostalgia of classic handheld adventures. A 16-bar looping composition in G Major synthesized entirely with the Web Audio API.'}
          </p>
        </div>

        {/* Interactive Controls */}
        <div className="bg-[#211f32] border border-[#3c3749] rounded-xl p-4 space-y-4">
          {/* Main Play / Pause Button */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => musicManager.toggle()}
              className={`px-6 py-2.5 rounded-xl font-mono text-xs font-bold shadow-pixel flex items-center gap-2 border-2 active:scale-95 transition-all ${
                isPlaying
                  ? 'bg-[#fbb938] text-[#14141d] border-[#ffe17d]'
                  : 'bg-[#2c2a3e] text-[#f7edd0] border-[#4a4458] hover:border-[#fbb938]'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              <span>{isPlaying ? 'PAUSE SOUNDTRACK' : 'PLAY SOUNDTRACK'}</span>
            </button>

            <button
              onClick={() => musicManager.toggleMute()}
              className="p-2.5 rounded-xl bg-[#28263a] border border-[#4a4458] hover:border-[#fbb938] text-[#f7edd0] active:scale-95 transition-all"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#ef4444]" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Volume Slider */}
          <div className="space-y-1 pt-2 border-t border-[#312e44]">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#a5a0b8]">
              <span>Volume Level</span>
              <span className="text-[#fbb938] font-bold">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => musicManager.setVolume(parseFloat(e.target.value))}
              className="w-full accent-[#fbb938] cursor-pointer"
            />
          </div>
        </div>

        <div className="text-[10px] text-[#7d7794] font-mono">
          <span>* Soundtrack continues smoothly as you explore the world or view projects.</span>
        </div>

      </div>
    </DialoguePanel>
  );
};
