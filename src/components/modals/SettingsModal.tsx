import React, { useState, useEffect } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { Volume2, VolumeX, RotateCcw, Briefcase, Keyboard, Music, Play, Pause, Sun, Moon } from 'lucide-react';
import { soundManager } from '../../utils/sound';
import { musicManager } from '../../utils/music';
import { dayNightManager } from '../../game/dayNight';

interface SettingsModalProps {
  onClose: () => void;
  onReturnToIntro: () => void;
  onToggleRecruiterMode: () => void;
  isRecruiterMode: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  onClose,
  onReturnToIntro,
  onToggleRecruiterMode,
  isRecruiterMode
}) => {
  const [isSfxMuted, setIsSfxMuted] = useState(soundManager.getMuted());
  const [isMusicPlaying, setIsMusicPlaying] = useState(musicManager.isPlaying());
  const [isMusicMuted, setIsMusicMuted] = useState(musicManager.getIsMuted());
  const [musicVol, setMusicVol] = useState(musicManager.getVolume());
  const [isNight, setIsNight] = useState(dayNightManager.isNight());
  const [autoCycle, setAutoCycle] = useState(dayNightManager.getAutoCycle());

  useEffect(() => {
    const unsubMusic = musicManager.subscribe(() => {
      setIsMusicPlaying(musicManager.isPlaying());
      setIsMusicMuted(musicManager.getIsMuted());
      setMusicVol(musicManager.getVolume());
    });
    const unsubTime = dayNightManager.subscribe(() => {
      setIsNight(dayNightManager.isNight());
      setAutoCycle(dayNightManager.getAutoCycle());
    });
    return () => {
      unsubMusic();
      unsubTime();
    };
  }, []);

  const toggleSfx = () => {
    const newMuted = soundManager.toggleMute();
    setIsSfxMuted(newMuted);
  };

  return (
    <DialoguePanel
      title="Settings & Controls Reference"
      badgeText="Preferences"
      subtitle="Customize Experience & View Keybindings"
      onClose={onClose}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">

        {/* Original Background Music */}
        <div className="bg-[#201e30] border-2 border-[#3c3749] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#161522] border border-[#fbb938]/40 flex items-center justify-center text-[#fbb938]">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#f7edd0]">Background Music ({musicManager.getTrackTitle()})</h4>
                <p className="text-xs text-[#a5a0b8]">
                  {musicManager.isUsingFile()
                    ? 'Playing the custom village soundtrack'
                    : 'Cozy town soundtrack with Web Audio fallback'}
                </p>
              </div>
            </div>
            <button
              onClick={() => musicManager.toggle()}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border flex items-center gap-1.5 ${
                isMusicPlaying
                  ? 'bg-[#fbb938] text-[#14141d] border-[#ffe17d]'
                  : 'bg-[#2c2a3e] text-[#a5a0b8] border-[#4a4458]'
              }`}
            >
              {isMusicPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
              <span>{isMusicPlaying ? 'PAUSE' : 'PLAY'}</span>
            </button>
          </div>

          {/* Volume Slider */}
          <div className="pt-2 border-t border-[#312e44] flex items-center gap-3">
            <button
              onClick={() => musicManager.toggleMute()}
              className="text-[#a5a0b8] hover:text-[#fbb938]"
              title={isMusicMuted ? "Unmute" : "Mute"}
            >
              {isMusicMuted ? <VolumeX className="w-4 h-4 text-[#ef4444]" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={musicVol}
              onChange={(e) => musicManager.setVolume(parseFloat(e.target.value))}
              className="w-full accent-[#fbb938] cursor-pointer"
            />
            <span className="text-[11px] font-mono text-[#a5a0b8] w-10 text-right">
              {Math.round(musicVol * 100)}%
            </span>
          </div>
        </div>

        {/* Day / Night Cycle Controls */}
        <div className="bg-[#201e30] border-2 border-[#3c3749] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#161522] border border-[#818cf8]/40 flex items-center justify-center">
                {isNight ? <Moon className="w-5 h-5 text-[#c7d2fe]" /> : <Sun className="w-5 h-5 text-[#fde047]" />}
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#f7edd0]">World Lighting ({isNight ? 'Night' : 'Day'})</h4>
                <p className="text-xs text-[#a5a0b8]">Toggle stars, aurora, shooting stars & daylight clouds</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playBlip();
                dayNightManager.toggleMode();
              }}
              className="px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border bg-[#2c2a3e] hover:border-[#fbb938] text-[#f7edd0] border-[#4a4458]"
            >
              {isNight ? 'DAY' : 'NIGHT'}
            </button>
          </div>
          <div className="pt-2 border-t border-[#312e44] flex items-center justify-between text-xs font-mono">
            <span className="text-[#a5a0b8]">Automatic Day/Night Cycle</span>
            <button
              type="button"
              onClick={() => {
                soundManager.playBlip();
                dayNightManager.toggleAutoCycle();
              }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all ${
                autoCycle
                  ? 'bg-[#22c55e] text-[#14141d] border-[#4ade80]'
                  : 'bg-[#2c2a3e] text-[#a5a0b8] border-[#4a4458]'
              }`}
            >
              {autoCycle ? 'AUTO ON' : 'MANUAL'}
            </button>
          </div>
        </div>

        {/* Audio SFX Toggle */}
        <div className="bg-[#201e30] border-2 border-[#3c3749] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#161522] border border-[#4a4458] flex items-center justify-center text-[#fbb938]">
              {isSfxMuted ? <VolumeX className="w-5 h-5 text-[#a5a0b8]" /> : <Volume2 className="w-5 h-5 text-[#4ade80]" />}
            </div>
            <div>
              <h4 className="font-semibold text-sm text-[#f7edd0]">8-Bit Audio Effects</h4>
              <p className="text-xs text-[#a5a0b8]">Footsteps, interaction chimes, and UI blips</p>
            </div>
          </div>
          <button
            onClick={toggleSfx}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
              !isSfxMuted 
                ? 'bg-[#22c55e] text-[#14141d] border-[#4ade80]' 
                : 'bg-[#2c2a3e] text-[#a5a0b8] border-[#4a4458]'
            }`}
          >
            {!isSfxMuted ? 'ENABLED' : 'MUTED'}
          </button>
        </div>

        {/* Controls Quick Reference */}
        <div className="bg-[#201e30] border-2 border-[#3c3749] rounded-xl p-4">
          <h4 className="font-semibold text-sm text-[#fbb938] font-mono mb-3 flex items-center gap-2">
            <Keyboard className="w-4 h-4" />
            <span>Controls Guide</span>
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="bg-[#161522] p-2.5 rounded-lg border border-[#312e44]">
              <span className="text-[#a5a0b8] block mb-1">Movement</span>
              <span className="text-[#f7edd0] font-bold">W, A, S, D or Arrow Keys</span>
            </div>
            <div className="bg-[#161522] p-2.5 rounded-lg border border-[#312e44]">
              <span className="text-[#a5a0b8] block mb-1">Interact</span>
              <span className="text-[#fbb938] font-bold">E, Space, or Enter</span>
            </div>
            <div className="bg-[#161522] p-2.5 rounded-lg border border-[#312e44]">
              <span className="text-[#a5a0b8] block mb-1">Close Dialogue</span>
              <span className="text-[#f7edd0] font-bold">Escape Key (ESC)</span>
            </div>
            <div className="bg-[#161522] p-2.5 rounded-lg border border-[#312e44]">
              <span className="text-[#a5a0b8] block mb-1">Mobile Touch</span>
              <span className="text-[#38bdf8] font-bold">On-screen D-Pad & Button</span>
            </div>
          </div>
        </div>

        {/* Navigation & Mode Switches */}
        <div className="space-y-2 pt-2 border-t border-[#312e44]">
          <button
            onClick={() => {
              onClose();
              onToggleRecruiterMode();
            }}
            className="w-full p-3 rounded-xl bg-[#282638] hover:bg-[#34324a] border border-[#4a4458] hover:border-[#fbb938] text-xs font-mono flex items-center justify-between text-[#f7edd0] transition-all"
          >
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-4 h-4 text-[#fbb938]" />
              <span>Switch to {isRecruiterMode ? 'RPG World Mode' : 'Recruiter Portfolio Overview'}</span>
            </div>
            <span className="text-[11px] text-[#fbb938]">Toggle →</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onReturnToIntro();
            }}
            className="w-full p-3 rounded-xl bg-[#282638] hover:bg-[#34324a] border border-[#4a4458] text-xs font-mono flex items-center justify-between text-[#f7edd0] transition-all"
          >
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-[#a5a0b8]" />
              <span>Return to Title / Introduction Screen</span>
            </div>
            <span className="text-[11px] text-[#a5a0b8]">Return →</span>
          </button>
        </div>

      </div>
    </DialoguePanel>
  );
};
