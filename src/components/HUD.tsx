import React, { useState } from 'react';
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
  Mail
} from 'lucide-react';
import { ModalType } from '../types';
import { INTERACTIVE_ZONES } from '../game/constants';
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
  const [showQuestDropdown, setShowQuestDropdown] = useState(false);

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
      case 'about': return <Home className="w-4 h-4" />;
      case 'projects': return <Laptop className="w-4 h-4" />;
      case 'skills': return <Sparkles className="w-4 h-4" />;
      case 'achievements': return <Award className="w-4 h-4" />;
      case 'certificates': return <BookOpen className="w-4 h-4" />;
      case 'contact': return <Mail className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none select-none">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left: Branding & Quest Discovery Tracker */}
        <div className="pointer-events-auto flex items-center gap-3">
          {/* Title Badge */}
          <div className="bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] rounded-xl px-3.5 py-2 shadow-pixel flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-[#fbb938] animate-ping" />
            <div>
              <h1 className="font-pixel text-[11px] md:text-xs text-[#fbb938] tracking-wider uppercase">
                Kanav's Little World
              </h1>
              <p className="hidden sm:block text-[10px] text-[#a5a0b8] font-mono">
                A developer's journey, one pixel at a time.
              </p>
            </div>
          </div>

          {/* Quest Log Discovery Button (Dropdown) */}
          <div className="relative">
            <button
              onClick={() => {
                soundManager.playBlip();
                setShowQuestDropdown(!showQuestDropdown);
              }}
              className="bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] hover:border-[#fbb938] rounded-xl px-3 py-2 shadow-pixel text-xs font-mono flex items-center gap-2 text-[#f7edd0] active:scale-95 transition-all"
            >
              <Compass className="w-4 h-4 text-[#fbb938]" />
              <span className="hidden sm:inline">Explored:</span>
              <span className="font-bold text-[#fbb938]">{exploredCount}/{coreLandmarks.length}</span>
            </button>

            {/* Dropdown Quest Checklist */}
            {showQuestDropdown && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-[#1b1a27] border-2 border-[#fbb938] rounded-xl p-3 shadow-pixel-gold z-50 text-xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#3c3749]">
                  <span className="font-pixel text-[10px] text-[#fbb938]">PORTFOLIO QUESTS</span>
                  <span className="text-[10px] text-[#a5a0b8] font-mono">{exploredCount} of {coreLandmarks.length} Discovered</span>
                </div>
                <div className="space-y-1.5">
                  {coreLandmarks.map(landmark => {
                    const isDiscovered = discoveredZones.has(landmark.id);
                    return (
                      <button
                        key={landmark.id}
                        onClick={() => {
                          setShowQuestDropdown(false);
                          soundManager.playInteract();
                          onOpenModal(landmark.id as ModalType);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between hover:bg-[#2c2a3e] transition-colors group"
                      >
                        <div className="flex items-center gap-2 text-[#f7edd0]">
                          <span className="text-[#a5a0b8] group-hover:text-[#fbb938]">
                            {getIcon(landmark.id)}
                          </span>
                          <span className="font-mono text-xs">{landmark.name}</span>
                        </div>
                        {isDiscovered ? (
                          <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#6b7280]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick Actions, Recruiter Mode, Sound & Settings */}
        <div className="pointer-events-auto flex items-center gap-2">
          
          {/* Quick Direct Navigation Bar (Desktop) */}
          <div className="hidden lg:flex items-center bg-[#1e1e2cf2] backdrop-blur-md border-2 border-[#4a4458] rounded-xl px-1.5 py-1 shadow-pixel">
            {coreLandmarks.map(landmark => (
              <button
                key={landmark.id}
                onClick={() => {
                  soundManager.playInteract();
                  onOpenModal(landmark.id as ModalType);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono text-[#dcd7eb] hover:text-[#fbb938] hover:bg-[#2c2a3e] transition-all flex items-center gap-1.5"
              >
                {getIcon(landmark.id)}
                <span>{landmark.badgeText}</span>
              </button>
            ))}
          </div>

          {/* Original Background Music Player Widget */}
          <MusicPlayerWidget />

          {/* Toggle Recruiter / Portfolio Overview Mode Button */}
          <button
            onClick={() => {
              soundManager.playBlip();
              onToggleRecruiterMode();
            }}
            className="bg-[#fbb938] hover:bg-[#ffe17d] active:scale-95 text-[#14141d] font-mono font-bold text-xs px-3.5 py-2 rounded-xl shadow-pixel flex items-center gap-2 transition-all border-2 border-[#ffe17d]"
          >
            <Briefcase className="w-4 h-4" />
            <span className="hidden sm:inline">
              {isRecruiterMode ? 'RPG World Mode' : 'Recruiter Mode'}
            </span>
            <span className="sm:hidden">
              {isRecruiterMode ? 'RPG' : 'Resume'}
            </span>
          </button>

          {/* Audio Mute/Unmute */}
          <button
            onClick={toggleSound}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="bg-[#1e1e2cf2] hover:bg-[#2c2a3e] border-2 border-[#4a4458] text-[#f7edd0] p-2 rounded-xl shadow-pixel active:scale-95 transition-all"
            title={isMuted ? "Unmute Audio (8-bit effects)" : "Mute Audio"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-[#a5a0b8]" /> : <Volume2 className="w-4 h-4 text-[#4ade80]" />}
          </button>

          {/* Settings Modal */}
          <button
            onClick={() => {
              soundManager.playBlip();
              onOpenModal('settings');
            }}
            aria-label="Settings"
            className="bg-[#1e1e2cf2] hover:bg-[#2c2a3e] border-2 border-[#4a4458] text-[#f7edd0] p-2 rounded-xl shadow-pixel active:scale-95 transition-all"
            title="Settings & Controls Reference"
          >
            <SettingsIcon className="w-4 h-4 text-[#a5a0b8] hover:text-[#fbb938]" />
          </button>
        </div>

      </div>
    </header>
  );
};
