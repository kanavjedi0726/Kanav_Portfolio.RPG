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
}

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
  status: 'Completed' | 'In Development' | 'Concept / Prototype';
  pixelArtIcon: 'ai-eye' | 'mentor' | 'census' | 'potion' | 'college' | 'lock';
}

export interface SkillCategory {
  category: string;
  description: string;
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
  statusType: 'Participation' | 'Finalist / Selection' | 'Registered' | 'Winner';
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
