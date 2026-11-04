import { SkillCategory } from '../types';

/**
 * Skills data for Kanav's Developer Portfolio.
 * Categorized into RPG skill trees without arbitrary fake percentages.
 * 
 * NOTE FOR KANAV:
 * - Feel free to add more technologies or adjust categories as your skills grow.
 */
export const skillsData: SkillCategory[] = [
  {
    category: "Programming Languages",
    description: "Core languages used across coursework, algorithmic problem-solving, and projects.",
    skills: [
      { name: "Python", description: "Primary language for AI experimentation, scripting, and backend prototypes", tag: "Primary", icon: "code" },
      { name: "C / C++", description: "Academic foundation, data structures, and performance concepts", tag: "Core", icon: "cpu" },
      { name: "JavaScript / TypeScript", description: "Modern web development and interactive UI applications", tag: "Frontend", icon: "braces" },
      { name: "SQL", description: "Relational database querying and schema modeling", tag: "Data", icon: "database" },
      { name: "HTML5 / CSS3", description: "Semantic web structure and modern responsive styling", tag: "Web", icon: "layout" }
    ]
  },
  {
    category: "AI & Machine Learning",
    description: "Emerging interest area focusing on practical application of modern AI paradigms.",
    skills: [
      { name: "Generative AI & LLMs", description: "Exploring prompt design, context management, and API integrations", tag: "Core", icon: "sparkles" },
      { name: "Agentic Workflows", description: "Multi-step reasoning agents and tool-augmented AI architectures", tag: "Exploring", icon: "bot" },
      { name: "API Integrations", description: "Connecting LLM endpoints (Gemini, Claude, OpenAI) to web interfaces", tag: "Applied", icon: "network" },
      { name: "Applied Heuristics", description: "Domain-specific rule-based analysis (as used in PotionCheck)", tag: "Hackathon", icon: "flask" }
    ]
  },
  {
    category: "Web & Frontend Development",
    description: "Building responsive, modern, user-friendly digital interfaces.",
    skills: [
      { name: "React.js", description: "Component-driven reactive user interfaces with state management", tag: "Framework", icon: "atom" },
      { name: "Tailwind CSS", description: "Utility-first rapid UI styling with pixel-perfect control", tag: "Styling", icon: "palette" },
      { name: "Vite", description: "Next-generation frontend tooling and fast development bundling", tag: "Tooling", icon: "zap" },
      { name: "HTML Canvas & Game Loops", description: "2D rendering, sprite animation, and interactive grid engines", tag: "Interactive", icon: "gamepad" },
      { name: "Responsive UI/UX", description: "Designing accessible interfaces that scale across mobile and desktop", tag: "Design", icon: "smartphone" }
    ]
  },
  {
    category: "Developer Tools & Platforms",
    description: "Daily development workflow, version control, and hosting tools.",
    skills: [
      { name: "Git & GitHub", description: "Branching, collaborative PRs, commit hygiene, and repository management", tag: "Essential", icon: "git-branch" },
      { name: "Vercel", description: "Continuous deployment and hosting for modern frontend applications", tag: "Deployment", icon: "cloud" },
      { name: "VS Code", description: "Configured IDE workflow with linting and extension ecosystems", tag: "Environment", icon: "terminal" },
      { name: "RESTful API Integration", description: "Client-side data fetching, asynchronous states, and JSON pipelines", tag: "Architecture", icon: "radio" }
    ]
  },
  {
    category: "Collaboration & Hackathon Execution",
    description: "Soft skills honed through competitive hackathons and engineering sprints.",
    skills: [
      { name: "Rapid Prototyping", description: "Turning abstract problem statements into working MVPs under time limits", tag: "Hackathon", icon: "clock" },
      { name: "Cross-Disciplinary Teamwork", description: "Coordinating with teammates, pitching solutions, and dividing modules", tag: "Soft Skill", icon: "users" },
      { name: "Technical Documentation", description: "Creating clear READMEs, project summaries, and architectural diagrams", tag: "Communication", icon: "book-open" }
    ]
  }
];
