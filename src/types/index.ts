export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Position {
  x: number;
  y: number;
}

export interface InteractiveZone {
  id: string;
  name: string;
  subtitle: string;
  x: number; // tile x
  y: number; // tile y
  width: number; // in tiles
  height: number; // in tiles
  triggerX: number; // target standing tile x
  triggerY: number; // target standing tile y
  icon: string;
  badgeText: string;
  description: string;
  hidden?: boolean; // hidden secret landmarks don't show on main HUD/Guidepost
  idealId?: IdealId; // set for Hall of Ideals inscriptions
}

export type IdealId =
  | 'hope'
  | 'willpower'
  | 'moral-justice'
  | 'destiny'
  | 'courage'
  | 'purpose'
  | 'resilience';

export interface IdealEntry {
  id: IdealId;
  title: string;
  tagline: string;
  message: string;
  accent: string;
  symbol: string;
}

export type TimeMode = 'day' | 'night';

export type ModalType =
  | 'none'
  | 'about'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'certificates'
  | 'contact'
  | 'settings'
  | 'pond'
  | 'signpost'
  | 'jukebox'
  | 'waterfall'
  | 'shrine'
  | 'ideal'
  | 'easterEgg';

export interface Project {
  id: string;
  title: string;
  category: 'AI' | 'Web Development' | 'Systems & Security' | 'Other';
  oneLiner: string;
  description: string;
  technologies: string[];
  githubUrl?: string; // Optional if not available
  demoUrl?: string; // Optional if not deployed
  featured: boolean;
  badgeLabel?: string; // Optional exact label (e.g. "Sem3-4 Mini Project")
  status: 'Completed' | 'In Development' | 'Concept / Prototype';
  pixelArtIcon: 'ai-eye' | 'mentor' | 'census' | 'potion' | 'college' | 'lock';
}

export interface SkillCategory {
  category: string;
  description: string;
  tierLabel?: string;
  skills: {
    name: string;
    description: string;
    tag: string;
    icon: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  statusType: 'Participation' | 'Finalist / Selection' | 'Volunteering' | 'Team Member' | 'Registered' | 'Winner';
  statusLabel: string;
  description: string;
  tags: string[];
  badgeColor: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  status: 'Completed' | 'In Progress';
  credentialUrl?: string; // Optional if available
  certificateNo?: string; // Certificate ID / Number if available
  skillsCovered: string[];
}

export interface OngoingProgram {
  id: string;
  title: string;
  organization: string;
  statusLabel: string;
  description: string;
  tags: string[];
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  bioIntro: string;
  fullBio: string[];
  education: {
    degree: string;
    institution: string;
    location: string;
    status: string;
    year?: string;
    minor?: string;
    cgpa?: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    email?: string; // Optional placeholder
    twitter?: string;
  };
  interests: string[];
  beyondTheCode?: {
    paragraphs: string[];
    passions: { title: string; desc: string; icon: string }[];
  };
}
