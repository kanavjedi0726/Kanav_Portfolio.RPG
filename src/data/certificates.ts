import { Certificate, OngoingProgram } from '../types';

/**
 * Completed credentials only (Phase 2).
 * Registrations that were not completed (IBM Z Datathon, Google Gen AI APAC Academy)
 * have been removed. No invented certificate IDs or credential URLs.
 */
export const certificatesData: Certificate[] = [
  {
    id: 'nvidia-ai-for-all',
    title: 'AI for All: From Basics to GenAI Practice',
    issuer: 'NVIDIA',
    status: 'Completed',
    skillsCovered: ['AI Fundamentals', 'Generative AI Concepts', 'Applied AI Basics']
  },
  {
    id: 'google-gemini-student',
    title: 'Google Gemini University Student Credential',
    issuer: 'Google',
    status: 'Completed',
    skillsCovered: ['Gemini Multimodal Capabilities', 'Practical AI Applications', 'Student AI Tools']
  },
  {
    id: 'google-kaggle-ai-agents',
    title: '5-Day Intensive Vibe Coding / AI Agents',
    issuer: 'Google × Kaggle',
    status: 'Completed',
    skillsCovered: ['AI Agents', 'Agentic Workflows', 'Hands-On Prototyping']
  },
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Anthropic',
    status: 'Completed',
    skillsCovered: ['Prompt Engineering', 'Anthropic Claude Model Context', 'System Prompts', 'Evaluation']
  },
  {
    id: 'letsupgrade-git',
    title: 'Git & GitHub Bootcamp',
    issuer: 'LetsUpgrade (in collaboration with NSDC, ITM & GDG MAD)',
    date: '09 Feb – 10 Feb 2026',
    status: 'Completed',
    certificateNo: 'LUEGGFEB126197',
    credentialUrl: 'https://www.letsupgrade.in/verify',
    skillsCovered: ['Git Version Control', 'Branching & Merging', 'GitHub Collaboration', 'Repository Hygiene']
  },
  {
    id: 'guvi-datascience-ml',
    title: 'Decode Data Science & ML for 2026',
    issuer: 'HCL GUVI',
    date: '06 February 2026',
    status: 'Completed',
    skillsCovered: ['Data Science Fundamentals', 'Machine Learning Basics', 'AI Workflows 2026']
  }
];

/**
 * Ongoing learning & community programs — intentionally separated from
 * completed certifications.
 */
export const ongoingProgramsData: OngoingProgram[] = [
  {
    id: 'google-cloud-arcade-facilitator',
    title: 'Google Cloud Arcade Facilitator Program',
    organization: 'Google Cloud',
    statusLabel: 'Accepted — Ongoing Program',
    description: 'Accepted as a Google Arcade Facilitator, supporting peers and exploring hands-on cloud learning labs. This is an ongoing community facilitator program, not a completed certification.',
    tags: ['Google Cloud', 'Facilitator', 'Community Learning', 'Ongoing']
  }
];
