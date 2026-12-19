import React from 'react';
import { Gamepad2, Briefcase, Sparkles, ArrowRight, Compass } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface IntroScreenProps {
  onStartExploring: () => void;
  onViewPortfolio: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  onStartExploring,
  onViewPortfolio
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0c13]/90 backdrop-blur-md">
      {/* Dialogue / Intro Card */}
      <div className="relative w-full max-w-xl bg-[#1b1a27] border-4 border-[#5c3c26] rounded-2xl p-6 md:p-8 shadow-pixel-lg text-center overflow-hidden">
        
        {/* Decorative corner brackets / pixel accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#fbb938]" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#fbb938]" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#fbb938]" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#fbb938]" />

        {/* Pixel Art Mini Avatar Animation Preview */}
        <div className="mx-auto w-16 h-16 bg-[#282638] border-2 border-[#fbb938] rounded-xl flex items-center justify-center mb-5 shadow-pixel">
          <div className="relative flex flex-col items-center">
            {/* Cute mini pixel avatar silhouette (curly hair + yellow hoodie) */}
            <div className="w-6 h-4 bg-[#18181b] rounded-t-md relative">
              <div className="absolute -top-0.5 left-0.5 w-2 h-1 bg-[#18181b] rounded-full" />
              <div className="absolute -top-0.5 right-0.5 w-2 h-1 bg-[#18181b] rounded-full" />
            </div>
            <div className="w-4 h-3 bg-[#fcd3ad]" />
            <div className="w-6 h-5 bg-[#f59e0b] rounded-sm relative flex justify-center">
              <div className="w-3 h-1 bg-[#d97706] rounded-[2px] mt-3" />
            </div>
            <div className="flex gap-1">
              <div className="w-2.5 h-3 bg-[#2563eb]" />
              <div className="w-2.5 h-3 bg-[#2563eb]" />
            </div>
          </div>
        </div>

        {/* Titles */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#282638] border border-[#4a4458] rounded-full text-[#fbb938] text-xs font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive RPG Portfolio</span>
        </div>

        <h1 className="font-pixel text-base sm:text-lg md:text-xl text-[#fbb938] mb-3 leading-relaxed tracking-wide">
          Welcome to Kanav's Little World.
        </h1>

        <p className="text-sm md:text-base text-[#f7edd0] font-sans font-medium mb-4 leading-relaxed max-w-md mx-auto">
          I'm <span className="text-[#fbb938] font-semibold">Kanav Lodha</span> — a B.Tech CSE student at ADYPU, Pune, exploring AI, software development, and thoughtful things to build.
        </p>

        <p className="text-xs text-[#a5a0b8] font-mono mb-7 max-w-sm mx-auto leading-relaxed">
          Walk around the cozy pixel-art village to discover my story, projects, and hobbies — or skip straight to the clean overview.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          {/* Start Exploring Button */}
          <button
            onClick={() => {
              soundManager.playFanfare();
              onStartExploring();
            }}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#fbb938] hover:bg-[#ffe17d] text-[#14141d] font-mono font-bold text-sm rounded-xl shadow-pixel flex items-center justify-center gap-2.5 border-2 border-[#ffe17d] active:scale-95 transition-all group"
          >
            <Gamepad2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Start Exploring</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* View Portfolio Button */}
          <button
            onClick={() => {
              soundManager.playBlip();
              onViewPortfolio();
            }}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#282638] hover:bg-[#34324a] text-[#f7edd0] font-mono font-semibold text-sm rounded-xl shadow-pixel flex items-center justify-center gap-2 border-2 border-[#4a4458] hover:border-[#fbb938] active:scale-95 transition-all"
          >
            <Briefcase className="w-4 h-4 text-[#fbb938]" />
            <span>View Portfolio (Skip Game)</span>
          </button>
        </div>

        {/* Quick hint */}
        <div className="mt-6 pt-4 border-t border-[#312e44] text-[11px] text-[#8e88a4] font-mono flex items-center justify-center gap-2 flex-wrap">
          <Compass className="w-3.5 h-3.5 flex-shrink-0" />
          <span>WASD / Arrows or D-Pad to move • E / Space / Tap to inspect</span>
        </div>

      </div>
    </div>
  );
};
