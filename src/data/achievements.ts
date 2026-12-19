import { Achievement } from '../types';

/**
 * Hackathons, Achievements & Campus Activities (Phase 2).
 * Strictly distinguishes Finalist, Participation, Team Member, and Volunteering.
 * Removed IBM Z Datathon (registered only, not completed).
 * No invented rankings, awards, or unverified dates.
 */
export const achievementsData: Achievement[] = [
  {
    id: 'innoventure-2026',
    title: "INNOVENTURE 2026 (E-Summit'26)",
    organization: 'MIT Academy of Engineering (MITAOE) — Entrepreneurship Development Cell',
    date: 'February 2026',
    statusType: 'Finalist / Selection',
    statusLabel: 'Finalist Team',
    description: "Selected among the Finalist Teams at INNOVENTURE 2026 during E-Summit'26, presenting a venture solution to evaluation panels.",
    tags: ['E-Summit', 'Finalist', 'Pitch Presentation', 'Innovation'],
    badgeColor: '#a855f7'
  },
  {
    id: 'hackwarts',
    title: 'HackWarts Hackathon',
    organization: 'Hackathon Organizing Committee',
    date: '2024 – 2025',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in the HackWarts Hackathon and collaborated on building PotionCheck AI, an ingredient analysis prototype.',
    tags: ['Hackathon', 'AI Prototype', 'Fast Prototyping'],
    badgeColor: '#65a5d1'
  },
  {
    id: 'mit-aoe-agentic-ai',
    title: 'MIT AOE Agentic AI Hackathon',
    organization: 'MIT Academy of Engineering, Pune',
    date: '2025',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Explored agentic AI architectures, tool augmentation, and collaborative reasoning workflows in a focused hackathon sprint.',
    tags: ['Agentic AI', 'LLM Agents', 'Hackathon'],
    badgeColor: '#a855f7'
  },
  {
    id: 'prompt-wars-adypu',
    title: 'Prompt Wars × ADYPU',
    organization: 'ADYPU CSE Department & Tech Club',
    date: 'September 2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in prompt engineering challenges and created the CivicLens AI prototype during the event.',
    tags: ['Prompt Engineering', 'Campus Event', 'Prototype'],
    badgeColor: '#4ade80'
  },
  {
    id: 'tech-shastra',
    title: 'TechShastra Technical Event',
    organization: 'Ajeenkya DY Patil University (ADYPU) — School of Engineering',
    date: '2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in technical activities and sessions hosted by Club Tech Shastra at ADYPU.',
    tags: ['Campus Event', 'Tech Club', 'Engineering'],
    badgeColor: '#fbb938'
  },
  {
    id: 'skillsurge-tech-team',
    title: 'SkillSurge — Technical Team',
    organization: 'SkillSurge (Campus Initiative)',
    date: '2026',
    statusType: 'Team Member',
    statusLabel: 'Member of Technical Team',
    description: 'Served as a member of the technical team for SkillSurge, contributing to technical coordination and event support.',
    tags: ['Technical Team', 'Campus Activity', 'Collaboration'],
    badgeColor: '#38bdf8'
  },
  {
    id: 'skill-carnival-volunteer',
    title: 'Skill Carnival',
    organization: 'Campus Event Team',
    date: '2026',
    statusType: 'Volunteering',
    statusLabel: 'Volunteer',
    description: 'Volunteered in supporting event organization, coordination, and participant assistance during Skill Carnival.',
    tags: ['Volunteering', 'Event Support', 'Campus'],
    badgeColor: '#f472b6'
  },
  {
    id: 'techverse-volunteer',
    title: 'Techverse',
    organization: 'Campus Tech Event',
    date: '2026',
    statusType: 'Volunteering',
    statusLabel: 'Volunteer',
    description: 'Volunteered to assist with event operations and student coordination for Techverse.',
    tags: ['Volunteering', 'Tech Event', 'Community'],
    badgeColor: '#fb923c'
  },
  {
    id: 'jurisphere-volunteer',
    title: 'Jurisphere',
    organization: 'Campus Event Team',
    date: '2026',
    statusType: 'Volunteering',
    statusLabel: 'Volunteer',
    description: 'Volunteered to help organize and run sessions smoothly during Jurisphere.',
    tags: ['Volunteering', 'Coordination', 'Campus'],
    badgeColor: '#93c5fd'
  },
  {
    id: 'tech-2026-c-coding',
    title: 'C Coding Championship — #Tech2026',
    organization: 'Ajeenkya DY Patil University (ADYPU) — School of Engineering',
    date: 'March – April 2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in the university-wide C programming championship solving algorithmic problem sets.',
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
    description: 'Participated in the nationwide innovation challenge collaborating on civic and operational software problem statements.',
    tags: ['National Hackathon', 'Teamwork', 'Civic Tech'],
    badgeColor: '#fbb938'
  },
  {
    id: 'innovathon-2026',
    title: 'Innovathon 2026',
    organization: 'Innovation & Tech Council',
    date: '2026',
    statusType: 'Participation',
    statusLabel: 'Participant',
    description: 'Participated in a collaborative development hackathon focused on practical software prototyping.',
    tags: ['Hackathon', 'Teamwork', 'Ideation'],
    badgeColor: '#f97316'
  }
];
