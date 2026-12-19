import React, { useState } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { achievementsData } from '../../data/achievements';
import { Achievement } from '../../types';
import { Award, Calendar, CheckCircle2, Shield, Tag, Sparkles } from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface AchievementsModalProps {
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ onClose }) => {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement>(achievementsData[0]);

  return (
    <DialoguePanel
      title="Trophy Board — Hackathons & Activities"
      badgeText="Location D"
      subtitle="Competitive Sprints & Technical Challenges"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">

        {/* Intro */}
        <p className="text-xs sm:text-sm text-[#dcd7eb] pb-3 border-b border-[#3c3749]">
          A record of hackathons, campus roles, and volunteering activities.
          Finalist selections, participation, team roles, and volunteering are clearly distinguished.
        </p>

        {/* Split layout: List of Badges on Left, Detailed View on Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Badges List (Left) */}
          <div className="md:col-span-5 space-y-2.5 max-h-[50vh] overflow-y-auto custom-scrollbar pr-1">
            {achievementsData.map(item => {
              const isSelected = selectedAchievement.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundManager.playBlip();
                    setSelectedAchievement(item);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-start gap-3 shadow-pixel-sm ${
                    isSelected
                      ? 'bg-[#27243b] border-[#fbb938] shadow-pixel'
                      : 'bg-[#1e1c2c] border-[#3a3547] hover:border-[#5a536e]'
                  }`}
                >
                  {/* Badge Token */}
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border-2"
                    style={{ borderColor: item.badgeColor, backgroundColor: `${item.badgeColor}15` }}
                  >
                    <Award className="w-5 h-5" style={{ color: item.badgeColor }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <h4 className="font-semibold text-xs text-[#f7edd0] truncate">
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-mono text-[#a5a0b8]">
                        {item.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                        item.statusType === 'Winner'
                          ? 'bg-[#facc15]/20 border-[#facc15] text-[#facc15]'
                          : item.statusType === 'Finalist / Selection'
                          ? 'bg-[#a855f7]/20 border-[#a855f7] text-[#c084fc]'
                          : item.statusType === 'Team Member'
                          ? 'bg-[#0ea5e9]/20 border-[#38bdf8] text-[#7dd3fc]'
                          : item.statusType === 'Volunteering'
                          ? 'bg-[#ec4899]/20 border-[#f472b6] text-[#f9a8d4]'
                          : item.statusType === 'Participation'
                          ? 'bg-[#3b82f6]/20 border-[#3b82f6] text-[#60a5fa]'
                          : 'bg-[#6b7280]/20 border-[#6b7280] text-[#9ca3af]'
                      }`}>
                        {item.statusLabel}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Inspector Card (Right) */}
          <div className="md:col-span-7 bg-[#201e30] border-2 border-[#3c3749] rounded-xl p-5 shadow-pixel flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#fbb938] font-mono mb-1">
                    <Shield className="w-3.5 h-3.5" />
                    <span>{selectedAchievement.organization}</span>
                  </div>
                  <h3 className="font-pixel text-sm sm:text-base text-[#f7edd0] leading-snug">
                    {selectedAchievement.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161522] border border-[#312e44] text-xs font-mono text-[#a5a0b8]">
                  <Calendar className="w-3.5 h-3.5 text-[#fbb938]" />
                  <span>{selectedAchievement.date}</span>
                </div>
              </div>

              {/* Status Banner */}
              <div className="bg-[#181624] border border-[#3c3749] rounded-lg p-3 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
                  <span className="text-xs font-mono text-[#dcd7eb]">Event Status:</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#fbb938]">
                  {selectedAchievement.statusLabel}
                </span>
              </div>

              {/* Description */}
              <div className="mb-4">
                <h5 className="text-xs font-mono text-[#a5a0b8] uppercase mb-1.5">Overview:</h5>
                <p className="text-xs sm:text-sm text-[#dcd7eb] leading-relaxed">
                  {selectedAchievement.description}
                </p>
              </div>

              {/* Tags */}
              <div>
                <h5 className="text-xs font-mono text-[#a5a0b8] uppercase mb-2">Domains & Focus:</h5>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAchievement.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-lg bg-[#282638] border border-[#4a4458] text-[10px] font-mono text-[#c084fc] flex items-center gap-1"
                    >
                      <Tag className="w-2.5 h-2.5" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-5 pt-3 border-t border-[#2e2a3f] text-[10px] font-mono text-[#7d7794] flex items-center justify-between">
              <span>Verified student activity record</span>
              <Sparkles className="w-3 h-3 text-[#fbb938]" />
            </div>

          </div>

        </div>

      </div>
    </DialoguePanel>
  );
};
