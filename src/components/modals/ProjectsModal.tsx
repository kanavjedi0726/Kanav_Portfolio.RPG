import React, { useState } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { projectsData } from '../../data/projects';
import { Project } from '../../types';
import { ExternalLink, Github, Filter, Sparkles, Code2, ShieldAlert, Eye, BookOpen, Layers } from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface ProjectsModalProps {
  onClose: () => void;
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({ onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'AI', 'Web Development', 'Systems & Security'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  const renderPixelIcon = (icon: Project['pixelArtIcon']) => {
    switch (icon) {
      case 'ai-eye':
        return (
          <div className="w-10 h-10 bg-[#1e293b] border-2 border-[#38bdf8] rounded-lg flex items-center justify-center text-[#38bdf8] shadow-pixel-sm">
            <Eye className="w-5 h-5 animate-pulse" />
          </div>
        );
      case 'census':
        return (
          <div className="w-10 h-10 bg-[#1e3a2f] border-2 border-[#4ade80] rounded-lg flex items-center justify-center text-[#4ade80] shadow-pixel-sm">
            <Layers className="w-5 h-5" />
          </div>
        );
      case 'potion':
        return (
          <div className="w-10 h-10 bg-[#3b1c3b] border-2 border-[#c084fc] rounded-lg flex items-center justify-center text-[#c084fc] shadow-pixel-sm">
            <Sparkles className="w-5 h-5" />
          </div>
        );
      case 'mentor':
        return (
          <div className="w-10 h-10 bg-[#372816] border-2 border-[#fbb938] rounded-lg flex items-center justify-center text-[#fbb938] shadow-pixel-sm">
            <BookOpen className="w-5 h-5" />
          </div>
        );
      case 'lock':
        return (
          <div className="w-10 h-10 bg-[#361d24] border-2 border-[#f43f5e] rounded-lg flex items-center justify-center text-[#f43f5e] shadow-pixel-sm">
            <ShieldAlert className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 bg-[#1e2133] border-2 border-[#93c5fd] rounded-lg flex items-center justify-center text-[#93c5fd] shadow-pixel-sm">
            <Code2 className="w-5 h-5" />
          </div>
        );
    }
  };

  return (
    <DialoguePanel
      title="Developer Workshop — Project Quests"
      badgeText="Location B"
      subtitle="Interactive Inventory & Prototypes"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">

        {/* Workshop intro header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#3c3749]">
          <p className="text-xs sm:text-sm text-[#dcd7eb]">
            Browse working software, hackathon projects, and technical prototypes built by Kanav.
          </p>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="w-3.5 h-3.5 text-[#a5a0b8]" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playBlip();
                  setSelectedCategory(cat);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#fbb938] text-[#14141d] font-bold shadow-pixel-sm'
                    : 'bg-[#252336] text-[#a5a0b8] hover:text-[#f7edd0] hover:bg-[#322f47] border border-[#3c3749]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`bg-[#201e30] border-2 rounded-xl p-4 flex flex-col justify-between shadow-pixel transition-all hover:translate-y-[-2px] ${
                activeProject?.id === project.id
                  ? 'border-[#fbb938] bg-[#27243b]'
                  : 'border-[#3c3749] hover:border-[#655d7a]'
              }`}
            >
              {/* Top Row: Icon + Title + Status */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-3">
                    {renderPixelIcon(project.pixelArtIcon)}
                    <div>
                      <h3 className="font-semibold text-sm text-[#f7edd0] leading-snug">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                        <span className="text-[10px] font-mono text-[#a5a0b8]">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#fbb938]/15 border border-[#fbb938]/40 text-[#fbb938] uppercase">
                            Featured
                          </span>
                        )}
                        {project.badgeLabel && (
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#7dd3fc]">
                            {project.badgeLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    project.status === 'Completed'
                      ? 'bg-[#15803d]/20 border-[#22c55e]/40 text-[#4ade80]'
                      : project.status === 'In Development'
                      ? 'bg-[#b45309]/20 border-[#f59e0b]/40 text-[#fbb938]'
                      : 'bg-[#374151]/30 border-[#6b7280]/40 text-[#9ca3af]'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-xs text-[#dcd7eb] leading-relaxed mb-3">
                  {project.oneLiner}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#161522] border border-[#312e44] text-[10px] font-mono text-[#93c5fd]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions: GitHub, Live Demo, Details */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#2e2a3f] text-xs">
                <div className="flex items-center gap-2">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-[#22c55e]/20 hover:bg-[#22c55e]/30 text-[#4ade80] border border-[#22c55e]/50 rounded-lg font-mono text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 bg-[#2c2a3e] hover:bg-[#3d3a54] text-[#f7edd0] border border-[#4a4458] rounded-lg font-mono text-[11px] flex items-center gap-1 transition-colors"
                    >
                      <Github className="w-3 h-3" />
                      <span>Repo</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#7d7794] italic">
                      {project.status === 'In Development' ? 'Repo in progress' : 'Private / on request'}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    soundManager.playBlip();
                    setActiveProject(activeProject?.id === project.id ? null : project);
                  }}
                  className="px-2 py-1 text-[#fbb938] hover:text-[#ffe17d] font-mono text-[11px] underline"
                >
                  {activeProject?.id === project.id ? 'Hide Details' : 'Details →'}
                </button>
              </div>

              {/* Collapsible Detail drawer */}
              {activeProject?.id === project.id && (
                <div className="mt-3 pt-3 border-t border-[#3c3749] text-xs text-[#a5a0b8] bg-[#171624] p-3 rounded-lg leading-relaxed animate-panel-pop">
                  <p className="font-medium text-[#f7edd0] mb-1">Architecture & Purpose:</p>
                  <p className="text-xs text-[#dcd7eb]">{project.description}</p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </DialoguePanel>
  );
};
