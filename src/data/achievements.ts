import { Achievement } from '../types';

/**
 * Achievements, Hackathons, and Activities data.
 * 
 * IMPORTANT ACCURACY GUIDELINE:
 * We strictly distinguish participation, registration, selection, and awards.
 * Registrations are never labeled as wins.
 * 
 * NOTE FOR KANAV:
 * - Update status or dates as results and rounds conclude.
 */
export const achievementsData: Achievement[] = [
  {
    id: 'innoventure-2026',
    title: 'INNOVENTURE 2026 (E-Summit\'26)',
    organization: 'MIT Academy of Engineering (MITAOE) — Entrepreneurship Development Cell',
    date: 'February 2026',
    statusType: 'Finalist / Selection',
    statusLabel: 'Top Finalist Team',
    description: 'Secured a place among the Top Finalist Teams at INNOVENTURE 2026 during E-Summit\'26, presenting innovative venture solutions to industry evaluation panels.',
    tags: ['E-Summit', 'Top Finalist', 'Pitch Presentation', 'Innovation'],
    badgeColor: '#a855f7'
  },
  {
    id: 'tech-2026-c-coding',
    title: 'C Coding Championship — #Tech2026',
    organization: 'Ajeenkya DY Patil University (ADYPU) — School of Engineering',
    date: 'March – April 2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in the university-wide competitive programming championship, solving algorithmic challenges and core C systems problem sets.',
    tags: ['Competitive Programming', 'C Language', 'Algorithms'],
    badgeColor: '#38bdf8'
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    organization: 'Ministry of Education & AICTE, Government of India',
    date: '2025',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in the premier nationwide innovation challenge, collaborating on software problem statements aimed at government and civic operational workflows.',
    tags: ['National Hackathon', 'Teamwork', 'Civic Tech'],
    badgeColor: '#fbb938'
  },
  {
    id: 'hackwarts',
    title: 'HackWarts Hackathon',
    organization: 'Hackathon Organizing Committee',
    date: '2024 - 2025',
    statusType: 'Participation',
    statusLabel: 'Participant & Project Creator',
    description: 'Built and submitted PotionCheck (AI Ingredient Analyzer), an automated inspection prototype designed to parse chemical compositions and formulate product safety insights.',
    tags: ['AI Heuristics', 'Fast Prototyping', 'Product Safety'],
    badgeColor: '#65a5d1'
  },
  {
    id: 'mit-aoe-agentic-ai',
    title: 'MIT AOE Agentic AI Hackathon',
    organization: 'MIT Academy of Engineering, Pune',
    date: '2025',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Explored agentic AI architectures, tool augmentation, and collaborative reasoning frameworks in a dedicated competitive sprint focusing on modern AI agents.',
    tags: ['Agentic AI', 'LLM Agents', 'Automation'],
    badgeColor: '#a855f7'
  },
  {
    id: 'prompt-wars-adypu',
    title: 'Prompt Wars × ADYPU',
    organization: 'ADYPU CSE Department & Tech Club',
    date: 'September 2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Competed in prompt engineering and structured generation challenges, crafting precise multi-turn prompts and system constraints under speed constraints.',
    tags: ['Prompt Engineering', 'Campus Event', 'GenAI'],
    badgeColor: '#4ade80'
  },
  {
    id: 'innovathon-2026',
    title: 'Innovathon 2026',
    organization: 'Innovation & Tech Council',
    date: '2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Collaborative development hackathon focusing on practical software prototypes, creative problem solving, and modern tech stacks.',
    tags: ['Software Engineering', 'Innovation', 'Ideation'],
    badgeColor: '#f97316'
  },
  {
    id: 'ibm-z-datathon',
    title: 'IBM Z Datathon',
    organization: 'IBM Student Programs & Z Systems',
    date: '2025 - 2026',
    statusType: 'Registered',
    statusLabel: 'Registered Participant',
    description: 'Registered for the IBM Z computing and data-centric challenges, exploring enterprise infrastructure concepts and large-scale data workflows.',
    tags: ['Enterprise Computing', 'Data Analytics', 'IBM Z'],
    badgeColor: '#38bdf8'
  }
];
