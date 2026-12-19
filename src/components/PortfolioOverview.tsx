import React, { useState } from 'react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { achievementsData } from '../data/achievements';
import { certificatesData } from '../data/certificates';
import { 
  Gamepad2, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  GraduationCap, 
  MapPin, 
  Award, 
  BookOpen, 
  Code2, 
  Sparkles, 
  Send, 
  Copy,
  Check,
  Heart,
  Music,
  Sun,
  Users,
  Orbit,
  Guitar
} from 'lucide-react';
import { soundManager } from '../utils/sound';
import { MusicPlayerWidget } from './MusicPlayerWidget';

interface PortfolioOverviewProps {
  onBackToGame: () => void;
}

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({ onBackToGame }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEmail = Boolean(profileData.socialLinks.email && profileData.socialLinks.email.trim().length > 0);

  const handleCopyEmail = () => {
    if (!hasEmail) return;
    navigator.clipboard?.writeText(profileData.socialLinks.email!).catch(() => {});
    soundManager.playBlip();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const categories = ['All', 'AI', 'Web Development', 'Systems & Security'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#14131d] text-[#f7edd0] selection:bg-[#fbb938] selection:text-[#14141d]">
      
      {/* Top Sticky Header */}
      <nav className="sticky top-0 z-40 bg-[#1b1a27]/90 backdrop-blur-md border-b-2 border-[#3c3749] px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#27253b] border-2 border-[#fbb938] flex items-center justify-center font-pixel text-xs text-[#fbb938]">
              K
            </div>
            <div>
              <span className="font-pixel text-xs text-[#fbb938] block tracking-wide">
                KANAV'S PORTFOLIO
              </span>
              <span className="text-[10px] text-[#a5a0b8] font-mono hidden sm:block">
                Recruiter & Accessible Mode
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Background Soundtrack Widget */}
            <MusicPlayerWidget />

            {/* Direct Switch back to RPG World Mode */}
            <button
              onClick={() => {
                soundManager.playFanfare();
                onBackToGame();
              }}
              className="px-4 py-2 bg-[#fbb938] hover:bg-[#ffe17d] text-[#14141d] font-mono font-bold text-xs rounded-xl shadow-pixel flex items-center gap-2 border-2 border-[#ffe17d] transition-all active:scale-95"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Back to RPG World</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-16">
        
        {/* HERO SECTION */}
        <section id="about" className="bg-[#1e1c2e] border-2 border-[#3c3749] rounded-2xl p-6 sm:p-10 shadow-pixel-lg relative overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(251,185,56,0.14) 0%, rgba(251,185,56,0) 70%)' }}
          />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2a273f] border border-[#4a4458] text-xs font-mono text-[#fbb938]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Computer Science Engineering Student</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#f7edd0] font-sans">
                Hey, I'm <span className="text-[#fbb938]">{profileData.name}</span>.
              </h1>

              <p className="text-base text-[#dcd7eb] leading-relaxed">
                {profileData.bioIntro}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#a5a0b8] pt-2">
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#fbb938]" />
                  <span>ADYPU, Pune</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#38bdf8]" />
                  <span>Pune, Maharashtra, India</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#28263a] hover:bg-[#35334c] text-[#f7edd0] text-xs font-mono border border-[#4a4458] hover:border-[#fbb938] flex items-center gap-2 transition-all shadow-pixel-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#28263a] hover:bg-[#35334c] text-[#f7edd0] text-xs font-mono border border-[#4a4458] hover:border-[#38bdf8] flex items-center gap-2 transition-all shadow-pixel-sm"
                >
                  <Linkedin className="w-4 h-4 text-[#38bdf8]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="#contact"
                  className="px-4 py-2 rounded-xl bg-[#fbb938] hover:bg-[#ffe17d] text-[#14141d] text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-pixel-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            {/* Stylized Pixel Avatar Portrait Card (Curly Hair + Yellow Hoodie + Blue Pants) */}
            <div className="w-36 h-36 bg-[#252238] border-2 border-[#fbb938] rounded-2xl flex flex-col items-center justify-center p-3 shadow-pixel flex-shrink-0 self-center md:self-auto">
              {/* Curly hair */}
              <div className="w-12 h-7 bg-[#18181b] rounded-t-md relative">
                <div className="absolute -top-1 left-2 w-3 h-2 bg-[#18181b] rounded-full" />
                <div className="absolute -top-1.5 right-2 w-3 h-2.5 bg-[#18181b] rounded-full" />
              </div>
              {/* Face with eyes */}
              <div className="w-9 h-6 bg-[#fcd3ad] flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#1e1b4b] rounded-[1px]" />
                <div className="w-1.5 h-1.5 bg-[#1e1b4b] rounded-[1px]" />
              </div>
              {/* Yellow Hoodie Body */}
              <div className="w-14 h-10 bg-[#f59e0b] rounded-sm relative flex justify-center">
                <div className="w-4 h-1.5 bg-[#fbbf24] rounded-full -top-0.5" />
                <div className="w-7 h-3 bg-[#d97706] rounded-[2px] mt-5" />
              </div>
              {/* Blue Pants */}
              <div className="flex gap-1.5">
                <div className="w-4 h-5 bg-[#2563eb]" />
                <div className="w-4 h-5 bg-[#2563eb]" />
              </div>
              <span className="font-pixel text-[9px] text-[#fbb938] mt-2">KANAV</span>
            </div>
          </div>
        </section>

        {/* BEYOND THE CODE SECTION (Human, Aesthetic & Creative) */}
        {profileData.beyondTheCode && (
          <section className="bg-[#1e1c2e] border-2 border-[#fbb938]/40 rounded-2xl p-6 sm:p-8 shadow-pixel-lg space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#3c3749] pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938] uppercase">
                  <Heart className="w-4 h-4 text-[#f43f5e] fill-current" />
                  <span>Personal Touch & Passions</span>
                </div>
                <h2 className="font-pixel text-lg sm:text-xl text-[#f7edd0] mt-1">
                  Beyond the Code
                </h2>
              </div>
              <span className="text-xs font-mono text-[#a5a0b8]">Aesthetics, Music & Curiosity</span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#dcd7eb] leading-relaxed max-w-4xl">
              {profileData.beyondTheCode.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Passions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {profileData.beyondTheCode.passions.map(item => (
                <div 
                  key={item.title}
                  className="p-4 rounded-xl bg-[#161424] border border-[#383348] hover:border-[#fbb938] transition-all flex flex-col justify-between"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#28253a] border border-[#4a4458] flex items-center justify-center text-[#fbb938] mb-3">
                    {item.icon === 'orbit' && <Orbit className="w-5 h-5" />}
                    {item.icon === 'gamepad' && <Gamepad2 className="w-5 h-5" />}
                    {item.icon === 'guitar' && <Guitar className="w-5 h-5" />}
                    {item.icon === 'music' && <Music className="w-5 h-5" />}
                    {item.icon === 'sun' && <Sun className="w-5 h-5" />}
                    {item.icon === 'sparkles' && <Sparkles className="w-5 h-5" />}
                    {item.icon === 'users' && <Users className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#f7edd0] mb-1">{item.title}</h4>
                    <p className="text-xs text-[#a5a0b8] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#3c3749] pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938] uppercase">
                <Code2 className="w-4 h-4" />
                <span>Featured Work & Prototypes</span>
              </div>
              <h2 className="font-pixel text-lg sm:text-xl text-[#f7edd0] mt-1">
                Selected Projects
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#fbb938] text-[#14141d] font-bold shadow-pixel-sm'
                      : 'bg-[#1f1d2e] text-[#a5a0b8] hover:text-[#f7edd0] border border-[#3c3749]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="bg-[#1e1c2e] border-2 border-[#3c3749] hover:border-[#fbb938] rounded-xl p-5 shadow-pixel flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-bold text-base text-[#f7edd0]">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="inline-block mt-1 text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#fbb938]/15 border border-[#fbb938]/40 text-[#fbb938] uppercase">
                          Featured
                        </span>
                      )}
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border flex-shrink-0 ${
                      project.status === 'Completed'
                        ? 'bg-[#15803d]/20 border-[#22c55e]/40 text-[#4ade80]'
                        : project.status === 'In Development'
                        ? 'bg-[#b45309]/20 border-[#f59e0b]/40 text-[#fbb938]'
                        : 'bg-[#374151]/30 border-[#6b7280]/40 text-[#9ca3af]'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#dcd7eb] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map(t => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#161424] border border-[#312e44] text-[10px] font-mono text-[#93c5fd]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#2e2a3f]">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#22c55e]/20 hover:bg-[#22c55e]/30 text-[#4ade80] border border-[#22c55e]/50 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#28263a] hover:bg-[#34324c] text-[#f7edd0] border border-[#4a4458] rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-[#7d7794] italic">
                      {project.status === 'In Development' ? 'Repository in progress' : 'Private / available upon request'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="space-y-6">
          <div className="border-b border-[#3c3749] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#c084fc] uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Technical Progression</span>
            </div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#f7edd0] mt-1">
              Skills & Frameworks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillsData.map(category => (
              <div
                key={category.category}
                className="bg-[#1e1c2e] border-2 border-[#3c3749] rounded-xl p-5 shadow-pixel"
              >
                <h3 className="font-bold text-sm text-[#fbb938] font-mono mb-1">
                  {category.category}
                </h3>
                <p className="text-xs text-[#a5a0b8] mb-4">
                  {category.description}
                </p>

                <div className="space-y-2">
                  {category.skills.map(s => (
                    <div
                      key={s.name}
                      className="p-2.5 rounded-lg bg-[#161424] border border-[#2e2a3f] flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#f7edd0] block">
                          {s.name}
                        </span>
                        <span className="text-[11px] text-[#a5a0b8]">
                          {s.description}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#27243b] text-[#c084fc] border border-[#4a4458] flex-shrink-0">
                        {s.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS & HACKATHONS */}
        <section id="achievements" className="space-y-6">
          <div className="border-b border-[#3c3749] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938] uppercase">
              <Award className="w-4 h-4" />
              <span>Competitions & Events</span>
            </div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#f7edd0] mt-1">
              Hackathons & Activities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievementsData.map(item => (
              <div
                key={item.id}
                className="bg-[#1e1c2e] border-2 border-[#3c3749] rounded-xl p-4 shadow-pixel flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-sm text-[#f7edd0]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#a5a0b8] font-mono">
                        {item.organization}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border bg-[#161424] border-[#4a4458] text-[#fbb938] flex-shrink-0">
                      {item.date}
                    </span>
                  </div>

                  <p className="text-xs text-[#dcd7eb] leading-relaxed mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#2e2a3f] text-[11px] font-mono">
                  <span className="text-[#a5a0b8]">Status:</span>
                  <span className="text-[#4ade80] font-semibold">{item.statusLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section id="certificates" className="space-y-6">
          <div className="border-b border-[#3c3749] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#93c5fd] uppercase">
              <BookOpen className="w-4 h-4" />
              <span>Academic & Industry Learning</span>
            </div>
            <h2 className="font-pixel text-lg sm:text-xl text-[#f7edd0] mt-1">
              Certifications & Academies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificatesData.map(cert => (
              <div
                key={cert.id}
                className="bg-[#1e1c2e] border-2 border-[#3c3749] rounded-xl p-4 shadow-pixel"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-sm text-[#f7edd0]">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#a5a0b8] font-mono">
                      {cert.issuer}
                    </p>
                    {cert.date && (
                      <p className="text-[11px] text-[#fbb938] font-mono mt-0.5">
                        📅 {cert.date}
                      </p>
                    )}
                    {cert.certificateNo && (
                      <p className="text-[10px] text-[#93c5fd] font-mono mt-0.5">
                        ID: {cert.certificateNo}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#15803d]/20 border border-[#22c55e]/40 text-[#4ade80] flex-shrink-0">
                    {cert.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {cert.skillsCovered.map(sc => (
                    <span
                      key={sc}
                      className="px-2 py-0.5 rounded bg-[#161424] border border-[#2e2a3f] text-[10px] font-mono text-[#93c5fd]"
                    >
                      {sc}
                    </span>
                  ))}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-mono text-[#fbb938] hover:text-[#ffe17d] transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Verify Credential</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="bg-[#1e1c2e] border-2 border-[#3c3749] rounded-2xl p-6 sm:p-8 shadow-pixel-lg space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="font-pixel text-lg sm:text-xl text-[#fbb938]">
              Get in Touch
            </h2>
            <p className="text-xs sm:text-sm text-[#dcd7eb]">
              Interested in collaborating, hackathon projects, or discussing developer roles? Connect directly through these verified channels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <a
              href={profileData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#161424] border-2 border-[#3c3749] hover:border-[#0a66c2] flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-[#38bdf8]" />
                <span className="text-xs font-mono text-[#f7edd0] group-hover:text-[#38bdf8]">
                  LinkedIn Profile
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-[#a5a0b8]" />
            </a>

            <a
              href={profileData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#161424] border-2 border-[#3c3749] hover:border-[#fbb938] flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-[#fbb938]" />
                <span className="text-xs font-mono text-[#f7edd0] group-hover:text-[#fbb938]">
                  GitHub Repositories
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-[#a5a0b8]" />
            </a>

            {hasEmail && (
              <div className="sm:col-span-2 p-4 rounded-xl bg-[#161424] border-2 border-[#3c3749] hover:border-[#22c55e]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-[#4ade80] flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[#f7edd0] block font-semibold">Email</span>
                    <span className="text-xs font-mono text-[#a5a0b8] block truncate">{profileData.socialLinks.email}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={`mailto:${profileData.socialLinks.email}`}
                    className="px-3 py-1.5 bg-[#22c55e] hover:bg-[#16a34a] text-[#14141d] font-mono font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 bg-[#2c2a3e] hover:bg-[#3d3a54] text-[#f7edd0] font-mono text-xs rounded-lg border border-[#4a4458] flex items-center gap-1.5 transition-all"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#3c3749] py-8 text-center text-xs font-mono text-[#a5a0b8]">
        <p>Built with care by {profileData.name} • B.Tech CSE • ADYPU, Pune</p>
        <p className="text-[10px] text-[#6d6682] mt-1">Kanav's Little World — A developer's journey, one pixel at a time.</p>
      </footer>

    </div>
  );
};
