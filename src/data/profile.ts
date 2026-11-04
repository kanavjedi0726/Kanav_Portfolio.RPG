import { ProfileData } from '../types';

/**
 * Personal profile details for Kanav.
 * Edit this file to update your bio, social links, and contact information.
 * 
 * NOTE FOR KANAV:
 * - Update `email` below with your real address when ready.
 * - If you have a resume PDF, place it in public/resume.pdf and set `resumeUrl: '/resume.pdf'`.
 */
export const profileData: ProfileData = {
  name: "Kanav Lodha",
  role: "Computer Science Engineering Student & Aspiring Developer",
  tagline: "A developer's journey, one pixel at a time.",
  bioIntro: "Hey, I'm Kanav! I'm a Computer Science Engineering student at ADYPU, Pune, interested in building useful software and exploring the world of AI. I enjoy experimenting with ideas, participating in hackathons, learning new technologies, and turning concepts into working projects.",
  fullBio: [
    "I am currently pursuing my degree in Computer Science Engineering at Ajeenkya DY Patil University (ADYPU), Pune.",
    "My focus centers around software development, practical applications of Artificial Intelligence, and modern web technologies.",
    "I love participating in hackathons, building functional prototypes under constraints, collaborating with teams, and exploring open source technologies.",
    "When I'm not writing code, I enjoy reading about emerging tech developments, designing playful interactive experiences, and refining project architectures."
  ],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Ajeenkya DY Patil University (ADYPU)",
    location: "Pune, Maharashtra, India",
    status: "Undergraduate Student"
  },
  socialLinks: {
    github: "https://github.com/kanavjedi0726",
    linkedin: "https://www.linkedin.com/in/kanavlodha2607/",
    // EDITABLE: Add your verified email address here:
    email: "", // Leave blank or provide your email like "yourname@example.com"
  },
  interests: [
    "Artificial Intelligence & Agentic Workflows",
    "Full-Stack Web Development",
    "Civic Technology & Digital Public Infrastructure",
    "Hackathons & Rapid Prototyping",
    "Creative Coding & Game Mechanics"
  ],
  beyondTheCode: {
    paragraphs: [
      "Beyond code, I'm someone who finds genuine joy in the little things — a good playlist on loop, a peaceful sunset, a walk surrounded by lush greenery, or simply discovering a quiet spot that feels welcoming. I love music and visual aesthetics, and I believe a little creativity can make even ordinary things feel special.",
      "I'm naturally curious, so I'm always exploring new AI tools, experimenting with novel ideas, and figuring out what I can bring to life next. I also really enjoy meeting new people, exchanging perspectives, and collaborating on projects that challenge me to learn something new.",
      "For me, it's not just about writing syntax. It's about exploring, creating, and finding thoughtful ways to turn imagination into real, working experiences."
    ],
    passions: [
      { title: "Music & Playlists", desc: "Always plugged into music while working, thinking, or unwinding.", icon: "music" },
      { title: "Nature & Sunsets", desc: "Peaceful greenery, calming scenery, cozy aesthetics, and walks.", icon: "sun" },
      { title: "AI Exploration", desc: "Curious about emerging AI paradigms and creative tech tools.", icon: "sparkles" },
      { title: "People & Collaboration", desc: "Exchanging perspectives and building with inspiring teammates.", icon: "users" }
    ]
  }
};
