import React, { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface DialoguePanelProps {
  title: string;
  badgeText?: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: 'max-w-md' | 'max-w-xl' | 'max-w-3xl' | 'max-w-4xl' | 'max-w-5xl';
}

export const DialoguePanel: React.FC<DialoguePanelProps> = ({
  title,
  badgeText,
  subtitle,
  onClose,
  children,
  maxWidth = 'max-w-3xl'
}) => {
  // Listen for Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundManager.playClose();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#0c0b12]/80 backdrop-blur-sm animate-rpg-fade"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundManager.playClose();
          onClose();
        }
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90dvh] flex flex-col bg-[#1b1a27] border-4 border-[#5c3c26] rounded-2xl shadow-pixel-lg overflow-hidden animate-panel-pop`}
      >
        {/* Decorative corner brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#fbb938] pointer-events-none" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#fbb938] pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#fbb938] pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#fbb938] pointer-events-none" />

        {/* Header Bar */}
        <div className="px-5 py-4 bg-[#232133] border-b-2 border-[#3c3749] flex items-center justify-between flex-shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {badgeText && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#fbb938]/15 border border-[#fbb938]/40 text-[#fbb938] font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  {badgeText}
                </span>
              )}
              {subtitle && (
                <span className="text-xs text-[#a5a0b8] font-mono hidden sm:inline">
                  {subtitle}
                </span>
              )}
            </div>
            <h2 className="font-pixel text-sm sm:text-base text-[#fbb938] tracking-wide">
              {title}
            </h2>
          </div>

          <button
            onClick={() => {
              soundManager.playClose();
              onClose();
            }}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg bg-[#2c2a3e] hover:bg-[#3d3a54] text-[#a5a0b8] hover:text-[#f7edd0] border border-[#4a4458] active:scale-90 transition-all flex items-center gap-1 font-mono text-xs"
          >
            <span className="hidden sm:inline text-[10px]">ESC</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-1 text-[#f7edd0]">
          {children}
        </div>

      </div>
    </div>
  );
};
