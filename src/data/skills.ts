import { SkillCategory } from '../types';

/**
 * Skill Monolith data for Kanav Lodha.
 * Uses honest RPG-style tiers and categories grounded in real experience.
 * No invented percentages or exaggerated proficiency claims.
 */
export const skillsData: SkillCategory[] = [
  {
    category: "Programming Languages",
    tierLabel: "Core & Beginner",
    description: "C and C++ are my primary languages; Python and JavaScript are at a beginner level through coursework and projects.",
    skills: [
      { name: "C", description: "Primary language for academic foundations, structured logic, and core problem-solving", tag: "Primary", icon: "cpu" },
      { name: "C++", description: "Primary language for data structures, algorithms, and systems mini-projects", tag: "Primary", icon: "code" },
      { name: "Python", description: "Beginner-level experience with scripting, FastAPI backends, and AI prototypes", tag: "Beginner", icon: "flask" },
      { name: "JavaScript", description: "Beginner-level familiarity used alongside React and web interfaces", tag: "Beginner", icon: "braces" }
    ]
  },
  {
    category: "Web Development",
    tierLabel: "Hands-On Exposure",
    description: "Frontend technologies used to build responsive student projects and this portfolio.",
    skills: [
      { name: "React", description: "Component-based interfaces and interactive UI workflows", tag: "Practical", icon: "atom" },
      { name: "TypeScript", description: "Typed components and structured frontend codebases", tag: "Exposure", icon: "braces" },
      { name: "HTML / CSS", description: "Semantic markup, layouts, and responsive styling basics", tag: "Foundational", icon: "layout" },
      { name: "Tailwind CSS", description: "Utility-first styling used for rapid, consistent UI design", tag: "Practical", icon: "palette" }
    ]
  },
  {
    category: "Backend & Databases",
    tierLabel: "Foundational",
    description: "Core backend tooling and database fundamentals explored in project builds.",
    skills: [
      { name: "FastAPI", description: "Used to build API routes and integrations for PotionCheck AI", tag: "Project Use", icon: "zap" },
      { name: "PostgreSQL", description: "Relational database fundamentals, tables, and basic queries", tag: "Fundamentals", icon: "database" }
    ]
  },
  {
    category: "Tools",
    tierLabel: "Daily Workflow",
    description: "Essential version control and collaboration workflow tools.",
    skills: [
      { name: "Git", description: "Tracking changes, branching, and basic version control workflows", tag: "Workflow", icon: "git-branch" },
      { name: "GitHub", description: "Hosting repositories, collaborating on hackathons, and managing projects", tag: "Workflow", icon: "cloud" }
    ]
  },
  {
    category: "Areas of Exploration",
    tierLabel: "Learning Quests",
    description: "Active technical domains I am currently studying and experimenting with.",
    skills: [
      { name: "Generative AI", description: "Prompting, API integrations, and practical GenAI tools", tag: "Exploring", icon: "sparkles" },
      { name: "AI Agents", description: "Learning agentic workflows and tool-augmented reasoning", tag: "Exploring", icon: "bot" },
      { name: "Backend Development", description: "Designing cleaner APIs, validation, and data flows", tag: "Exploring", icon: "radio" },
      { name: "Web Development", description: "Improving accessibility, responsiveness, and UI clarity", tag: "Exploring", icon: "smartphone" },
      { name: "Data Structures & Algorithms", description: "Building strong problem-solving intuition through practice and projects", tag: "Studying", icon: "cpu" },
      { name: "Cybersecurity & Networking", description: "Exploring sockets, secure communication, and networking fundamentals", tag: "Exploring", icon: "network" }
    ]
  }
];
