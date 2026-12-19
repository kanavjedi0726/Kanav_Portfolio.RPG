import React from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { profileData } from '../../data/profile';
import { GraduationCap, MapPin, Heart, Sparkles, BookOpen, Code, Github, Linkedin, Music, Sun, Users, Orbit, Gamepad2, Guitar } from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface AboutModalProps {
  onClose: () => void;
  onOpenProjects: () => void;
  onOpenContact: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  onClose,
  onOpenProjects,
  onOpenContact
}) => {
  return (
    <DialoguePanel
      title="Kanav's Cabin — About Me"
      badgeText="Location A"
      subtitle="Personal Background & Aspirations"
      onClose={onClose}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        
        {/* Welcome Greeting Box */}
        <div className="bg-[#242236] border-2 border-[#4a4458] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 shadow-pixel">
          {/* Avatar representation: Curly black hair & Yellow Hoodie */}
          <div className="w-20 h-20 rounded-2xl bg-[#1b1a27] border-2 border-[#fbb938] flex flex-col items-center justify-center p-2 shadow-pixel-sm flex-shrink-0">
            {/* Curly hair */}
            <div className="w-7 h-4 bg-[#18181b] rounded-t-md relative">
              <div className="absolute -top-1 left-1 w-2 h-1 bg-[#18181b] rounded-full" />
              <div className="absolute -top-1 right-1 w-2 h-1 bg-[#18181b] rounded-full" />
            </div>
            {/* Face */}
            <div className="w-5 h-4 bg-[#fcd3ad] flex items-center justify-center gap-1">
              <div className="w-1 h-1 bg-[#1e1b4b]" />
              <div className="w-1 h-1 bg-[#1e1b4b]" />
            </div>
            {/* Yellow Hoodie */}
            <div className="w-8 h-6 bg-[#f59e0b] rounded-sm relative flex justify-center">
              <div className="w-2 h-1 bg-[#fbbf24] rounded-full -top-0.5" />
              <div className="w-4 h-2 bg-[#d97706] rounded-[2px] mt-3" />
            </div>
            {/* Blue pants */}
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-[#2563eb]" />
              <div className="w-3 h-3 bg-[#2563eb]" />
            </div>
          </div>

          <div className="text-center sm:text-left flex-1">
            <h3 className="font-pixel text-base sm:text-lg text-[#fbb938] mb-2">
              Hey, I'm {profileData.name}!
            </h3>
            <p className="text-sm text-[#f7edd0] leading-relaxed font-sans">
              {profileData.bioIntro}
            </p>
          </div>
        </div>

        {/* Education & Focus Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Academic Background */}
          <div className="bg-[#211f32] border border-[#3c3749] rounded-xl p-4">
            <div className="flex items-center gap-2 text-[#fbb938] font-mono text-xs font-bold uppercase mb-3">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Pathway</span>
            </div>
            <h4 className="font-semibold text-sm text-[#f7edd0] mb-1">
              {profileData.education.degree}
            </h4>
            <p className="text-xs text-[#a5a0b8] mb-2">
              {profileData.education.institution}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#8f88a8]">
              <MapPin className="w-3.5 h-3.5 text-[#fbb938]" />
              <span>{profileData.education.location}</span>
            </div>
          </div>

          {/* Core Areas of Interest */}
          <div className="bg-[#211f32] border border-[#3c3749] rounded-xl p-4">
            <div className="flex items-center gap-2 text-[#4ade80] font-mono text-xs font-bold uppercase mb-3">
              <Sparkles className="w-4 h-4" />
              <span>What I'm Exploring</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#dcd7eb]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fbb938]" />
                <span>Computer Science & Software Development</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                <span>AI applications and agentic workflows</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                <span>Hackathons, collaborative builds, and MVPs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc]" />
                <span>Thoughtful UI/UX and creative technology</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Developer Narrative */}
        <div className="bg-[#1e1c2e] border border-[#3a3547] rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#93c5fd] font-mono text-xs font-bold uppercase mb-3">
            <BookOpen className="w-4 h-4" />
            <span>My Developer Journey</span>
          </div>
          <div className="space-y-3 text-xs sm:text-sm text-[#dcd7eb] leading-relaxed">
            {profileData.fullBio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Beyond the Code (Personal, Human, Aesthetic) */}
        {profileData.beyondTheCode && (
          <div className="bg-[#242135] border-2 border-[#fbb938]/40 rounded-xl p-4 sm:p-5 space-y-4 shadow-pixel">
            <div className="flex items-center justify-between pb-2 border-b border-[#3c3749]">
              <div className="flex items-center gap-2 text-[#fbb938] font-mono text-xs font-bold uppercase">
                <Heart className="w-4 h-4 text-[#f43f5e] fill-current" />
                <span>Beyond the Code</span>
              </div>
              <span className="text-[10px] font-mono text-[#a5a0b8]">Aesthetics & Curiosity</span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#f7edd0] leading-relaxed font-sans">
              {profileData.beyondTheCode.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Passion Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
              {profileData.beyondTheCode.passions.map(item => (
                <div 
                  key={item.title}
                  className="p-2.5 rounded-lg bg-[#181624] border border-[#383348] hover:border-[#fbb938]/60 transition-colors flex items-start gap-2.5"
                >
                  <div className="w-7 h-7 rounded-md bg-[#28253a] border border-[#4a4458] flex items-center justify-center text-[#fbb938] flex-shrink-0 mt-0.5">
                    {item.icon === 'orbit' && <Orbit className="w-3.5 h-3.5" />}
                    {item.icon === 'gamepad' && <Gamepad2 className="w-3.5 h-3.5" />}
                    {item.icon === 'guitar' && <Guitar className="w-3.5 h-3.5" />}
                    {item.icon === 'music' && <Music className="w-3.5 h-3.5" />}
                    {item.icon === 'sun' && <Sun className="w-3.5 h-3.5" />}
                    {item.icon === 'sparkles' && <Sparkles className="w-3.5 h-3.5" />}
                    {item.icon === 'users' && <Users className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <h5 className="font-semibold text-xs text-[#fbb938]">{item.title}</h5>
                    <p className="text-[11px] text-[#a5a0b8] leading-tight mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Links & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#312e44]">
          <div className="flex items-center gap-2">
            <a
              href={profileData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#282638] hover:bg-[#34324a] text-[#f7edd0] text-xs font-mono rounded-lg border border-[#4a4458] flex items-center gap-1.5 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#282638] hover:bg-[#34324a] text-[#f7edd0] text-xs font-mono rounded-lg border border-[#4a4458] flex items-center gap-1.5 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundManager.playInteract();
                onOpenProjects();
              }}
              className="px-4 py-2 bg-[#fbb938] hover:bg-[#ffe17d] text-[#14141d] font-mono text-xs font-bold rounded-lg shadow-pixel flex items-center gap-1.5 transition-all"
            >
              <Code className="w-3.5 h-3.5" />
              <span>Inspect Projects</span>
            </button>
            <button
              onClick={() => {
                soundManager.playInteract();
                onOpenContact();
              }}
              className="px-4 py-2 bg-[#2c2a3e] hover:bg-[#3d3a54] text-[#f7edd0] font-mono text-xs font-semibold rounded-lg border border-[#4a4458] transition-all"
            >
              Contact Me
            </button>
          </div>
        </div>

      </div>
    </DialoguePanel>
  );
};
