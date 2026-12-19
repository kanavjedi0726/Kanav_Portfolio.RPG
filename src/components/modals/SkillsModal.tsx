import React, { useState } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { skillsData } from '../../data/skills';
import { 
  Code, 
  Cpu, 
  Braces, 
  Database, 
  Layout, 
  Sparkles, 
  Bot, 
  Network, 
  FlaskConical, 
  Atom, 
  Palette, 
  Zap, 
  Gamepad2, 
  Smartphone, 
  GitBranch, 
  Cloud, 
  Terminal, 
  Radio, 
  Clock, 
  Users, 
  BookOpen 
} from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface SkillsModalProps {
  onClose: () => void;
}

export const SkillsModal: React.FC<SkillsModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const getSkillIcon = (iconName: string) => {
    const props = { className: "w-4 h-4 text-[#fbb938]" };
    switch (iconName) {
      case 'code': return <Code {...props} />;
      case 'cpu': return <Cpu {...props} />;
      case 'braces': return <Braces {...props} />;
      case 'database': return <Database {...props} />;
      case 'layout': return <Layout {...props} />;
      case 'sparkles': return <Sparkles {...props} />;
      case 'bot': return <Bot {...props} />;
      case 'network': return <Network {...props} />;
      case 'flask': return <FlaskConical {...props} />;
      case 'atom': return <Atom {...props} />;
      case 'palette': return <Palette {...props} />;
      case 'zap': return <Zap {...props} />;
      case 'gamepad': return <Gamepad2 {...props} />;
      case 'smartphone': return <Smartphone {...props} />;
      case 'git-branch': return <GitBranch {...props} />;
      case 'cloud': return <Cloud {...props} />;
      case 'terminal': return <Terminal {...props} />;
      case 'radio': return <Radio {...props} />;
      case 'clock': return <Clock {...props} />;
      case 'users': return <Users {...props} />;
      case 'book-open': return <BookOpen {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <DialoguePanel
      title="Skill Tree Monolith — Technical Progression"
      badgeText="Location C"
      subtitle="Competencies, Languages & Frameworks"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">

        {/* Category Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#3c3749] custom-scrollbar">
          {skillsData.map((category, idx) => (
            <button
              key={category.category}
              onClick={() => {
                soundManager.playBlip();
                setActiveTab(idx);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === idx
                  ? 'bg-[#c084fc] text-[#14141d] font-bold shadow-pixel-sm'
                  : 'bg-[#222033] text-[#a5a0b8] hover:text-[#f7edd0] hover:bg-[#2d2a42] border border-[#3c3749]'
              }`}
            >
              <span>{category.category}</span>
            </button>
          ))}
        </div>

        {/* Active Category Description */}
        <div className="bg-[#1f1d2e] border-l-4 border-[#c084fc] px-4 py-2.5 rounded-r-xl text-xs text-[#dcd7eb] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="font-semibold text-[#f7edd0] mb-0.5">{skillsData[activeTab].category}</p>
            <p className="text-[#a5a0b8]">{skillsData[activeTab].description}</p>
          </div>
          {skillsData[activeTab].tierLabel && (
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[#161522] border border-[#c084fc]/40 text-[#e9d5ff] flex-shrink-0 self-start sm:self-center">
              {skillsData[activeTab].tierLabel}
            </span>
          )}
        </div>

        {/* Skill Node Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {skillsData[activeTab].skills.map(skill => (
            <div
              key={skill.name}
              className="bg-[#201e30] border-2 border-[#3c3749] hover:border-[#c084fc] rounded-xl p-3.5 shadow-pixel flex flex-col justify-between transition-all hover:translate-y-[-2px] group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#161522] border border-[#4a4458] flex items-center justify-center group-hover:border-[#c084fc] transition-colors">
                    {getSkillIcon(skill.icon)}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#161522] border border-[#312e44] text-[#c084fc]">
                    {skill.tag}
                  </span>
                </div>

                <h4 className="font-semibold text-sm text-[#f7edd0] mb-1">
                  {skill.name}
                </h4>
                <p className="text-xs text-[#a5a0b8] leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Honest RPG tier footer */}
              <div className="mt-3 pt-2 border-t border-[#2e2a3f] flex items-center justify-between text-[10px] font-mono text-[#8e88a4]">
                <span>Level: <span className="text-[#dcd7eb]">{skill.tag}</span></span>
                <span className={`w-2 h-2 rounded-full ${
                  skill.tag === 'Primary'
                    ? 'bg-[#fbb938]'
                    : skill.tag === 'Beginner'
                    ? 'bg-[#38bdf8]'
                    : skill.tag === 'Exploring' || skill.tag === 'Studying'
                    ? 'bg-[#c084fc]'
                    : 'bg-[#4ade80]'
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* Note on Skill Progression */}
        <div className="pt-2 border-t border-[#312e44] text-center text-xs text-[#8f88a8] font-mono">
          <span>* Honest snapshot: C & C++ are primary; Python & JavaScript are beginner-level; other tools reflect coursework and project exposure.</span>
        </div>

      </div>
    </DialoguePanel>
  );
};
