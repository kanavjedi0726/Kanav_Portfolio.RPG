import { Project } from '../types';

/**
 * Projects data for Kanav's Developer Portfolio.
 * 
 * NOTE FOR KANAV:
 * - Update GitHub or Demo links as they become publicly available.
 * - Project titles, descriptions, and technology stacks can be updated anytime.
 */
export const projectsData: Project[] = [
  {
    id: 'census-2027',
    title: 'Census 2027 Digital Enumeration Guide',
    category: 'Web Development',
    oneLiner: 'A streamlined web application providing digital enumeration guidance and demographic data workflows for Census 2027.',
    description: 'Developed to demonstrate digital-first public infrastructure and systematic enumeration workflows. Built with modern web tooling to provide intuitive form navigation, guidance tooltips, and responsive layout for field personnel and citizens.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/kanavjedi0726/Census-2027',
    demoUrl: 'https://census-2027-smoky.vercel.app',
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'census'
  },
  {
    id: 'potion-check',
    title: 'PotionCheck — AI Ingredient Analyzer',
    category: 'AI',
    oneLiner: 'An intelligent ingredient analysis tool developed for the HackWarts Hackathon to scan and evaluate product formulations.',
    description: 'Created during the HackWarts hackathon under the repository Hackawarts-Project, this project focuses on analyzing complex ingredient lists using AI heuristics to highlight potential allergens, chemical additives, and formulation safety insights.',
    technologies: ['AI / Heuristics', 'Python', 'Web Interface', 'Hackathon Project'],
    githubUrl: 'https://github.com/kanavjedi0726/Hackawarts-Project',
    demoUrl: undefined, // Add if deployed
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'potion'
  },
  {
    id: 'civiclens-ai',
    title: 'CivicLens AI',
    category: 'AI',
    oneLiner: 'An AI-oriented civic technology initiative designed to enhance civic issue awareness and community reporting.',
    description: 'CivicLens AI explores the intersection of computer vision/natural language processing and civic governance. The goal is to facilitate structured reporting and categorization of civic infrastructure concerns.',
    technologies: ['AI / Machine Learning', 'Python', 'API Integrations'],
    githubUrl: undefined, // Add your repo URL when public
    demoUrl: undefined,
    featured: true,
    status: 'In Development',
    pixelArtIcon: 'ai-eye'
  },
  {
    id: 'mentorforge-ai',
    title: 'MentorForge AI',
    category: 'AI',
    oneLiner: 'An AI-driven mentoring platform concept aimed at guiding students through personalized skill growth.',
    description: 'An educational technology concept that leverages artificial intelligence models to structure personalized learning pathways, recommend relevant domain materials, and assist learners in tracking technical milestones.',
    technologies: ['AI Assistance', 'Prompt Engineering', 'Full Stack Framework'],
    githubUrl: undefined, // Add your repo URL when public
    demoUrl: undefined,
    featured: false,
    status: 'In Development',
    pixelArtIcon: 'mentor'
  },
  {
    id: 'college-complaint-system',
    title: 'College Complaint Management System',
    category: 'Web Development',
    oneLiner: 'A centralized portal for student grievance submission, category routing, and administrative tracking.',
    description: 'A structured software solution addressing campus-level operational issues. Features categorized ticket submission, status tracking, and structured accountability mechanisms between department heads and students.',
    technologies: ['Database Design', 'Web Application', 'CRUD Operations', 'Authentication'],
    githubUrl: undefined, // Add your repo URL when public
    demoUrl: undefined,
    featured: false,
    status: 'Concept / Prototype',
    pixelArtIcon: 'college'
  },
  {
    id: 'xtunnel-messenger',
    title: 'Xtunnel — Secure Messaging Platform',
    category: 'Systems & Security',
    oneLiner: 'A secure messaging architectural concept exploring cryptographic protocols and robust data structures.',
    description: 'A software architecture exploration in peer-to-peer data transmission, custom encryption protocols, and queue-based data structures to understand how end-to-end confidential communications function under network constraints.',
    technologies: ['Cryptography Fundamentals', 'Network Sockets', 'Data Structures', 'C++ / Python'],
    githubUrl: undefined, // Add your repo URL when public
    demoUrl: undefined,
    featured: false,
    status: 'Concept / Prototype',
    pixelArtIcon: 'lock'
  }
];
