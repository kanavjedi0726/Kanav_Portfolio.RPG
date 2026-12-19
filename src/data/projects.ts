import { Project } from '../types';

/**
 * Projects collection for Kanav Lodha's Developer Portfolio (Phase 2).
 * Only verified repositories, live demos, and accurate descriptions.
 */
export const projectsData: Project[] = [
  {
    id: 'potion-check',
    title: 'PotionCheck AI — Ingredient Analyzer',
    category: 'AI',
    oneLiner: 'Barcode-based nutrition and ingredient analysis powered by a FastAPI backend, pytesseract OCR, and Gemini API.',
    description: 'Built to scan and interpret food product labels quickly. Combines barcode-based nutrition and ingredient lookup with OCR via pytesseract, a FastAPI backend, and Gemini API integration to translate complex ingredient lists into readable insights.',
    technologies: ['FastAPI', 'Python', 'pytesseract OCR', 'Gemini API', 'Barcode Analysis'],
    githubUrl: 'https://github.com/kanavjedi0726/PotionCheck-AI-Ingredient-Analyzer',
    demoUrl: undefined,
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'potion'
  },
  {
    id: 'campus-voice',
    title: 'CampusVoice — College Complaint Management System',
    category: 'Systems & Security',
    oneLiner: 'College complaint management platform featuring upvotes/downvotes, comments, authority routing, and 48/48 passing tests.',
    description: 'A structured campus grievance platform supporting upvotes/downvotes, comments, and authority routing. Built around classic data structures — Max Heap, Hash Table, Escalation Graph, Doubly Linked List, and Stack — with 48/48 tests passed.',
    technologies: ['Max Heap', 'Hash Table', 'Escalation Graph', 'Doubly Linked List', 'Stack', '48/48 Tests'],
    githubUrl: 'https://github.com/kanavjedi0726/CampusVoice-College-Complaint-Management',
    demoUrl: undefined,
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'college'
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
    featured: true,
    status: 'Completed',
    pixelArtIcon: 'census'
  },
  {
    id: 'civiclens-ai',
    title: 'CivicLens AI',
    category: 'AI',
    oneLiner: 'A Prompt Wars × ADYPU prototype exploring AI-assisted civic issue awareness and reporting.',
    description: 'Created as a prototype for Prompt Wars × ADYPU to explore how AI could help organize and surface civic issue reports. This is an experimental event prototype rather than a production-ready application.',
    technologies: ['Prompt Engineering', 'AI Prototype', 'Prompt Wars × ADYPU'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: false,
    status: 'Concept / Prototype',
    pixelArtIcon: 'ai-eye'
  },
  {
    id: 'mentorforge-ai',
    title: 'MentorForge AI',
    category: 'AI',
    oneLiner: 'An AI-driven mentoring platform concept aimed at guiding students through structured skill growth.',
    description: 'Currently a concept / work in progress exploring how AI models could help outline personalized learning paths, suggest study materials, and support milestone tracking for students.',
    technologies: ['AI Assistance', 'Prompt Engineering', 'Concept Design'],
    githubUrl: undefined,
    demoUrl: undefined,
    featured: false,
    status: 'In Development',
    pixelArtIcon: 'mentor'
  },
  {
    id: 'xtunnel-messenger',
    title: 'XTunnel — Secure Messaging Platform',
    category: 'Systems & Security',
    oneLiner: 'A Sem3-4 academic mini project exploring cryptographic protocols, network sockets, and queue-based data structures.',
    description: 'A software architecture exploration in peer-to-peer data transmission, custom encryption protocols, and queue-based data structures to understand how confidential communications behave under network constraints.',
    technologies: ['Cryptography Fundamentals', 'Network Sockets', 'Data Structures', 'C++ / Python'],
    githubUrl: 'https://github.com/kanavjedi0726/XTunnel',
    demoUrl: undefined,
    featured: false,
    badgeLabel: 'Sem3-4 Mini Project',
    status: 'In Development',
    pixelArtIcon: 'lock'
  }
];
