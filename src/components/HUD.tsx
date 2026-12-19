import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Briefcase,
  Settings as SettingsIcon,
  Compass,
  MapPin,
  CheckCircle2,
  Circle,
  Home,
  Laptop,
  Sparkles,
  Award,
  BookOpen,
  Mail,
  Sun,
  Moon
} from 'lucide-react';
import { ModalType } from '../types';
import { INTERACTIVE_ZONES } from '../game/constants';
import { dayNightManager } from '../game/dayNight';
import { soundManager } from '../utils/sound';
import { MusicPlayerWidget } from './MusicPlayerWidget';

interface HUDProps {
  discoveredZones: Set<string>;
  onOpenModal: (modal: ModalType) => void;
  onToggleRecruiterMode: () => void;
  isRecruiterMode: boolean;
}

export const HUD: React.FC<HUDProps> = ({
  discoveredZones,
  onOpenModal,
  onToggleRecruiterMode,
  isRecruiterMode
}) => {
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());
  const [isNight, setIsNight] = useState(dayNightManager.isNight());
  const [showQuestDropdown, setShowQuestDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return dayNightManager.subscribe(() => {
      setIsNight(dayNightManager.isNight());
    });
  }, []);

  useEffect(() => {
    if (!showQuestDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowQuestDropdown(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowQuestDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [showQuestDropdown]);

  const toggleSound = () => {
    const newMuted = soundManager.toggleMute();
    setIsMuted(newMuted);
  };

  const coreLandmarks = INTERACTIVE_ZONES.filter(z =>
    ['about', 'projects', 'skills', 'achievements', 'certificates', 'contact'].includes(z.id)
  );

  const exploredCount = coreLandmarks.filter(z => discoveredZones.has(z.id)).length;

  const getIcon = (id: string) => {
    switch (id) {
      case 'about': return <Home className="w-3.5 h-3.5" />;
      case 'projects': return <Laptop className="w-3.5 h-3.5" />;
      case 'skills': return <Sparkles className="w-3.5 h-3.5" />;
      case 'achievements': return <Award className="w-3.5 h-3.5" />;
      case 'certificates': return <BookOpen className="w-3.5 h-3.5" />;
      case 'contact': return <Mail className="w-3.5 h-3.5" />;
      default: return <MapPin className="w-3.5 h-3.5" />;
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none select-none">
      <div className="max-w-[1440px] mx-auto px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2">

        {/* Left: Branding & Quest Discovery Tracker */}
        <div className="pointer-events-auto flex items-center gap-2 min-w-0">
          {/* Title Badge */}
          <div className="bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] rounded-xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 shadow-pixel flex items-center gap-2 min-w-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#fbb938] animate-pulse flex-shrink-0" />
            <div className="min-w-0">
              <h1 className="font-pixel text-[9px] sm:text-[11px] text-[#fbb938] tracking-wider uppercase truncate">
                <span className="sm:hidden">Kanav</span>
                <span className="hidden sm:inline">Kanav's World</span>
              </h1>
              <p className="hidden xl:block text-[10px] text-[#a5a0b8] font-mono leading-tight">
                B.Tech CSE • ADYPU, Pune
              </p>
            </div>
          </div>

          {/* Quest Log Discovery Button (Dropdown) */}
          <div ref={dropdownRef} className="relative flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                soundManager.playBlip();
                setShowQuestDropdown(prev => !prev);
              }}
              aria-expanded={showQuestDropdown}
              aria-label={`Explored ${exploredCount} of ${coreLandmarks.length} portfolio locations`}
              className="bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] hover:border-[#fbb938] rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 shadow-pixel text-xs font-mono flex items-center gap-1.5 text-[#f7edd0] active:scale-95 transition-all"
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#fbb938]" />
              <span className="hidden md:inline text-[#dcd7eb]">Quests:</span>
              <span className="font-bold text-[#fbb938]">{exploredCount}/{coreLandmarks.length}</span>
            </button>

            {/* Dropdown Quest Checklist */}
            {showQuestDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 sm:w-72 bg-[#1b1a27] border-2 border-[#fbb938] rounded-xl p-3 shadow-pixel-gold z-50 text-xs animate-panel-pop">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#3c3749]">
                  <span className="font-pixel text-[9px] text-[#fbb938]">PORTFOLIO QUESTS</span>
                  <span className="text-[10px] text-[#a5a0b8] font-mono">{exploredCount} of {coreLandmarks.length}</span>
                </div>
                <div className="space-y-1">
                  {coreLandmarks.map(landmark => {
                    const isDiscovered = discoveredZones.has(landmark.id);
                    return (
                      <button
                        type="button"
                        key={landmark.id}
                        onClick={() => {
                          setShowQuestDropdown(false);
                          soundManager.playInteract();
                          onOpenModal(landmark.id as ModalType);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between hover:bg-[#2c2a3e] transition-colors group"
                      >
                        <div className="flex items-center gap-2 text-[#f7edd0] min-w-0">
                          <span className="text-[#a5a0b8] group-hover:text-[#fbb938] flex-shrink-0">
                            {getIcon(landmark.id)}
                          </span>
                          <div className="min-w-0">
                            <span className="font-mono text-xs block truncate">{landmark.name}</span>
                            <span className="font-mono text-[10px] text-[#8f88a8] block truncate">{landmark.badgeText}</span>
                          </div>
                        </div>
                        {isDiscovered ? (
                          <CheckCircle2 className="w-4 h-4 text-[#4ade80] flex-shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#6b7280] flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick Actions, Music, Recruiter Mode, Sound & Settings */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 flex-shrink-0">

          {/* Quick Direct Navigation Bar (Large Desktop) */}
          <nav
            aria-label="Quick portfolio sections"
            className="hidden xl:flex items-center bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] rounded-xl px-1 py-1 shadow-pixel"
          >
            {coreLandmarks.map(landmark => {
              const isDiscovered = discoveredZones.has(landmark.id);
              return (
                <button
                  type="button"
                  key={landmark.id}
                  onClick={() => {
                    soundManager.playInteract();
                    onOpenModal(landmark.id as ModalType);
                  }}
                  className="relative px-2 py-1.5 rounded-lg text-[11px] font-mono text-[#dcd7eb] hover:text-[#fbb938] hover:bg-[#2c2a3e] transition-all flex items-center gap-1"
                  title={`Open ${landmark.name}`}
                >
                  {getIcon(landmark.id)}
                  <span>{landmark.badgeText}</span>
                  {isDiscovered && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] ml-0.5" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Background Music Player Widget */}
          <MusicPlayerWidget />

          {/* Day / Night Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              soundManager.playBlip();
              dayNightManager.toggleMode();
            }}
            aria-label={isNight ? 'Switch to Day mode' : 'Switch to Night mode'}
            title={isNight ? 'Night Mode — Click for Day' : 'Day Mode — Click for Night'}
            className={`border-2 p-1.5 sm:p-2 rounded-xl shadow-pixel active:scale-95 transition-all flex items-center gap-1 font-mono text-[10px] ${
              isNight
                ? 'bg-[#1c1b3a]/95 border-[#818cf8] text-[#fde047] hover:bg-[#272552]'
                : 'bg-[#1e1e2cf2] border-[#4a4458] text-[#fde047] hover:border-[#fbb938] hover:bg-[#2c2a3e]'
            }`}
          >
            {isNight ? <Moon className="w-4 h-4 text-[#c7d2fe]" /> : <Sun className="w-4 h-4 text-[#fde047]" />}
            <span className="hidden xl:inline font-bold text-[#f7edd0]">
              {isNight ? 'Night' : 'Day'}
            </span>
          </button>

          {/* Toggle Recruiter / Portfolio Overview Mode Button */}
          <button
            type="button"
            onClick={() => {
              soundManager.playBlip();
              onToggleRecruiterMode();
            }}
            className="bg-[#fbb938] hover:bg-[#ffe17d] active:scale-95 text-[#14141d] font-mono font-bold text-[11px] sm:text-xs px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl shadow-pixel flex items-center gap-1.5 transition-all border-2 border-[#ffe17d]"
            title="Switch to clean scrollable resume view"
          >
            <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline">
              {isRecruiterMode ? 'RPG Mode' : 'Recruiter'}
            </span>
            <span className="md:hidden sr-only">
              {isRecruiterMode ? 'RPG Mode' : 'Recruiter Mode'}
            </span>
          </button>

          {/* Audio Mute/Unmute (SFX) */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
            className="bg-[#1e1e2cf2] hover:bg-[#2c2a3e] border-2 border-[#4a4458] text-[#f7edd0] p-1.5 sm:p-2 rounded-xl shadow-pixel active:scale-95 transition-all"
            title={isMuted ? "Unmute 8-bit SFX" : "Mute 8-bit SFX"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#a5a0b8]" /> : <Volume2 className="w-4 h-4 text-[#4ade80]" />}
          </button>

          {/* Settings Modal */}
          <button
            type="button"
            onClick={() => {
              soundManager.playBlip();
              onOpenModal('settings');
            }}
            aria-label="Settings and controls"
            className="bg-[#1e1e2cf2] hover:bg-[#2c2a3e] border-2 border-[#4a4458] text-[#f7edd0] p-1.5 sm:p-2 rounded-xl shadow-pixel active:scale-95 transition-all"
            title="Settings & Controls"
          >
            <SettingsIcon className="w-4 h-4 text-[#a5a0b8] hover:text-[#fbb938]" />
          </button>
        </div>

      </div>
    </header>
  );
};
