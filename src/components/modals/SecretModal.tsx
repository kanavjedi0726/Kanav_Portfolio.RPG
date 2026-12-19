import React from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { Compass, Waves, ArrowRight, Sparkles } from 'lucide-react';
import { ModalType } from '../../types';
import { soundManager } from '../../utils/sound';

interface SecretModalProps {
  type: 'pond' | 'signpost' | 'waterfall' | 'shrine';
  discoveredIdealsCount?: number;
  onClose: () => void;
  onNavigate?: (modal: ModalType) => void;
}

const GUIDE_DESTINATIONS: { id: ModalType; direction: string; label: string; color: string }[] = [
  { id: 'about', direction: 'North-West', label: "Kanav's Cabin (About Me)", color: 'text-[#fbb938]' },
  { id: 'projects', direction: 'North-East', label: 'Developer Workshop (Projects)', color: 'text-[#38bdf8]' },
  { id: 'skills', direction: 'South-East', label: 'Skill Monolith (Skill Tree)', color: 'text-[#c084fc]' },
  { id: 'achievements', direction: 'South-West', label: 'Trophy Board (Hackathons)', color: 'text-[#4ade80]' },
  { id: 'certificates', direction: 'West Central', label: 'Bookshelf (Certificates)', color: 'text-[#93c5fd]' },
  { id: 'contact', direction: 'South Entrance', label: 'Village Postbox (Contact)', color: 'text-[#f43f5e]' },
];

export const SecretModal: React.FC<SecretModalProps> = ({
  type,
  discoveredIdealsCount = 0,
  onClose,
  onNavigate
}) => {
  if (type === 'pond') {
    return (
      <DialoguePanel
        title="The Whispering Lotus Pond"
        badgeText="Peaceful Spot"
        subtitle="A Quiet Reflection on Craft"
        onClose={onClose}
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1e3a47] border-2 border-[#38bdf8] flex items-center justify-center text-[#38bdf8] shadow-pixel">
            <Waves className="w-8 h-8 animate-pulse" />
          </div>

          <p className="text-sm text-[#f7edd0] leading-relaxed italic">
            "The gentle ripples in the pond remind you that every grand software architecture begins with small, patient keystrokes."
          </p>

          <div className="p-3 bg-[#171624] rounded-xl border border-[#312e44] text-xs text-[#a5a0b8] font-mono">
            <span>You take a calm breath. Stamina restored! ✨</span>
          </div>
        </div>
      </DialoguePanel>
    );
  }

  if (type === 'waterfall') {
    return (
      <DialoguePanel
        title="Mountain Cascade Overlook"
        badgeText="Scenic View"
        subtitle="Where the Valley Stream Begins"
        onClose={onClose}
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#123247] border-2 border-[#7dd3fc] flex items-center justify-center text-[#7dd3fc] shadow-pixel">
            <Waves className="w-8 h-8 animate-pulse" />
          </div>

          <p className="text-sm text-[#f7edd0] leading-relaxed italic">
            "Cold mountain water rushes down into the valley below, feeding the lotus pond and carrying away the noise of the day."
          </p>

          <div className="p-3 bg-[#171624] rounded-xl border border-[#312e44] text-xs text-[#a5a0b8] font-mono">
            <span>Cool mist brushes your face. Look west along the stone path for something quiet in the hills.</span>
          </div>
        </div>
      </DialoguePanel>
    );
  }

  if (type === 'shrine') {
    return (
      <DialoguePanel
        title="The Hall of Ideals"
        badgeText="Hidden Sanctuary"
        subtitle="A Quiet Place on the Mountain"
        onClose={onClose}
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#2a1d24] border-2 border-[#f472b6] flex items-center justify-center text-[#fbcfe8] shadow-pixel">
            <Sparkles className="w-8 h-8" />
          </div>

          <p className="text-sm text-[#f7edd0] leading-relaxed italic">
            "Above the rushing water and drifting petals stand seven quiet stones — reminders of the values worth carrying through every season."
          </p>

          <div className="p-3 bg-[#171624] rounded-xl border border-[#312e44] text-xs text-[#a5a0b8] font-mono flex items-center justify-between">
            <span>Ideals discovered:</span>
            <span className="text-[#fbb938] font-bold">{discoveredIdealsCount} / 7</span>
          </div>
        </div>
      </DialoguePanel>
    );
  }

  return (
    <DialoguePanel
      title="World Guidepost"
      badgeText="Overworld Map"
      subtitle="Points of Interest — Click to Jump"
      onClose={onClose}
      maxWidth="max-w-md"
    >
      <div className="space-y-3.5">
        <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938]">
          <Compass className="w-4 h-4" />
          <span>Walk there, or select a landmark below:</span>
        </div>

        <ul className="space-y-2 text-xs font-mono text-[#dcd7eb]">
          {GUIDE_DESTINATIONS.map(dest => (
            <li key={dest.id}>
              <button
                type="button"
                onClick={() => {
                  soundManager.playInteract();
                  if (onNavigate) onNavigate(dest.id);
                }}
                className="w-full p-2.5 rounded-lg bg-[#201e30] hover:bg-[#2a273f] border border-[#3c3749] hover:border-[#fbb938] flex items-center justify-between gap-2 transition-all text-left group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
                  <span className={`${dest.color} font-bold flex-shrink-0`}>{dest.direction}:</span>
                  <span className="truncate">{dest.label}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#a5a0b8] group-hover:text-[#fbb938] flex-shrink-0" />
              </button>
            </li>
          ))}
        </ul>

        <p className="pt-2 border-t border-[#312e44] text-[10px] text-[#8f88a8] font-mono text-center italic">
          Rumors speak of a mountain waterfall and quiet trails to the north.
        </p>
      </div>
    </DialoguePanel>
  );
};
