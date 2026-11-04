import React from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { Compass, Waves, Sparkles, MapPin } from 'lucide-react';

interface SecretModalProps {
  type: 'pond' | 'signpost';
  onClose: () => void;
}

export const SecretModal: React.FC<SecretModalProps> = ({ type, onClose }) => {
  if (type === 'pond') {
    return (
      <DialoguePanel
        title="The Whispering Lotus Pond"
        badgeText="Secret Spot"
        subtitle="A Peaceful Reflection on Craft"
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

  return (
    <DialoguePanel
      title="World Guidepost"
      badgeText="Overworld Map"
      subtitle="Points of Interest"
      onClose={onClose}
      maxWidth="max-w-md"
    >
      <div className="space-y-3.5">
        <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938]">
          <Compass className="w-4 h-4" />
          <span>Overworld Landmarks:</span>
        </div>

        <ul className="space-y-2 text-xs font-mono text-[#dcd7eb]">
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#fbb938]">North-West:</span>
            <span>Kanav's Cabin (About Me)</span>
          </li>
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#38bdf8]">North-East:</span>
            <span>Developer Workshop (Projects)</span>
          </li>
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#c084fc]">South-East:</span>
            <span>Skill Monolith (Skill Tree)</span>
          </li>
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#4ade80]">South-West:</span>
            <span>Trophy Board (Hackathons)</span>
          </li>
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#93c5fd]">West Central:</span>
            <span>Bookshelf (Certificates)</span>
          </li>
          <li className="p-2.5 rounded-lg bg-[#201e30] border border-[#3c3749] flex items-center justify-between">
            <span className="text-[#f43f5e]">South Entrance:</span>
            <span>Village Postbox (Contact)</span>
          </li>
        </ul>
      </div>
    </DialoguePanel>
  );
};
