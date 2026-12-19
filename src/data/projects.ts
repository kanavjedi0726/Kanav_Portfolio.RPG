import { Project } from '../types';

/**
 * Projects data for Kanav Lodha's Developer Portfolio.
 * Prioritized order:
 * 1. PotionCheck AI — Ingredient Analyzer
 * 2. CampusVoice — College Complaint Management System
 * 3. XTunnel — In Progress
 * 4. Genuine additional projects from the repository
 */
export const projectsData: Project[] = [
  {
    id: 'potion-check',
    title: 'PotionCheck AI — Ingredient Analyzer',
    category: 'AI',
    oneLiner: 'An intelligent ingredient analysis tool built for the HackWarts Hackathon to scan and evaluate product formulations.',
    description: 'Created during the HackWarts Hackathon (repository: Hackawarts-Project), PotionCheck AI analyzes complex ingredient lists using AI heuristics to highlight potential allergens, chemical additives, and easy-to-read safety insights.',
    technologies: ['AI / Heuristics', 'Python', 'Web Interface', 'Hackathon Project'],
    githubUrl: 'https://github.com/kanavjedi0726/Hackawarts-Project',
    demoUrl: undefined,
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'potion'
  },
  {
    id: 'campus-voice',
    title: 'CampusVoice — College Complaint Management System',
    category: 'Web Development',
    oneLiner: 'A centralized campus portal for student grievance submission, category routing, and transparent status tracking.',
    description: 'A structured web solution designed to streamline campus-level complaint handling. Supports categorized ticket submissions, department routing, status tracking, and clearer accountability between students and administration.',
    technologies: ['Web Application', 'Database Design', 'CRUD Operations', 'Authentication'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: true,
    status: 'Concept / Prototype',
    pixelArtIcon: 'college'
  },
  {
    id: 'xtunnel-messenger',
    title: 'XTunnel — Secure Messaging Platform',
    category: 'Systems & Security',
    oneLiner: 'An in-progress secure messaging project exploring cryptographic concepts, sockets, and reliable data structures.',
    description: 'Currently in progress as an exploration into peer-to-peer communication, encryption fundamentals, network sockets, and queue-based data structures for understanding how private messaging behaves under real-world network constraints.',
    technologies: ['Cryptography Fundamentals', 'Network Sockets', 'Data Structures', 'C++ / Python'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: true,
    status: 'In Development',
    pixelArtIcon: 'lock'
  },
  {
    id: 'census-2027',
    title: 'Census 2027 Digital Enumeration Guide',
    category: 'Web Development',
    oneLiner: 'A streamlined web application providing digital enumeration guidance and demographic workflows for Census 2027.',
    description: 'Built to demonstrate digital-first public infrastructure and systematic enumeration workflows, featuring intuitive navigation, guidance tooltips, and a responsive layout for field personnel and citizens.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/kanavjedi0726/Census-2027',
    demoUrl: 'https://census-2027-smoky.vercel.app',
    featured: false,
    status: 'Completed',
    pixelArtIcon: 'census'
  },
  {
    id: 'civiclens-ai',
    title: 'CivicLens AI',
    category: 'AI',
    oneLiner: 'An AI-oriented civic technology initiative focused on improving civic issue awareness and community reporting.',
    description: 'Explores the intersection of computer vision, natural language processing, and civic governance to facilitate structured reporting and categorization of local infrastructure concerns.',
    technologies: ['AI / Machine Learning', 'Python', 'API Integrations'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: false,
    status: 'In Development',
    pixelArtIcon: 'ai-eye'
  },
  {
    id: 'mentorforge-ai',
    title: 'MentorForge AI',
    category: 'AI',
    oneLiner: 'An AI-driven mentoring platform concept aimed at guiding students through personalized skill growth.',
    description: 'An educational technology concept using AI models to structure personalized learning pathways, suggest relevant study materials, and help learners track technical milestones.',
    technologies: ['AI Assistance', 'Prompt Engineering', 'Full Stack Framework'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: false,
    status: 'In Development',
    pixelArtIcon: 'mentor'
  }
];
