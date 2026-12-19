import React from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { IDEALS_BY_ID, IDEALS_DATA } from '../../game/ideals';
import { IdealId } from '../../types';

interface IdealModalProps {
  idealId: IdealId;
  discoveredIdealsCount: number;
  onClose: () => void;
}

export const IdealModal: React.FC<IdealModalProps> = ({
  idealId,
  discoveredIdealsCount,
  onClose
}) => {
  const ideal = IDEALS_BY_ID[idealId];

  return (
    <DialoguePanel
      title={ideal.title}
      badgeText="Hall of Ideals"
      subtitle={ideal.tagline}
      onClose={onClose}
      maxWidth="max-w-md"
    >
      <div className="space-y-5 text-center">
        {/* Glowing Stone Crest */}
        <div
          className="relative mx-auto w-20 h-20 rounded-2xl bg-[#161524] border-2 flex items-center justify-center shadow-pixel"
          style={{
            borderColor: ideal.accent,
            boxShadow: `0 0 24px ${ideal.accent}35, 4px 4px 0px rgba(0,0,0,0.45)`,
          }}
        >
          <span
            className="text-3xl leading-none select-none"
            style={{ color: ideal.accent }}
            aria-hidden="true"
          >
            {ideal.symbol}
          </span>
        </div>

        {/* Carved Inscription Quote */}
        <blockquote className="text-sm sm:text-base text-[#f7edd0] leading-relaxed font-sans italic px-2">
          “{ideal.message}”
        </blockquote>

        {/* Subtle Shrine Progress */}
        <div className="pt-3 border-t border-[#312e44] flex items-center justify-between text-[11px] font-mono text-[#a5a0b8]">
          <span>Hidden Sanctuary Inscription</span>
          <span style={{ color: ideal.accent }} className="font-bold">
            {discoveredIdealsCount} / {IDEALS_DATA.length} Found
          </span>
        </div>
      </div>
    </DialoguePanel>
  );
};
