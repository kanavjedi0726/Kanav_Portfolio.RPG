import { ProfileData } from '../types';

/**
 * Personal profile details for Kanav Lodha.
 * Edit this file to update bio, social links, contact email, and hobbies.
 */
export const profileData: ProfileData = {
  name: "Kanav Lodha",
  role: "B.Tech CSE Student & Aspiring Software Developer",
  tagline: "A developer's journey, one pixel at a time.",
  bioIntro: "Hey, I'm Kanav Lodha! I'm a B.Tech CSE student at ADYPU, Pune, interested in building practical software, exploring AI, and turning curious ideas into working projects.",
  fullBio: [
    "I'm currently pursuing my B.Tech in Computer Science and Engineering at Ajeenkya DY Patil University (ADYPU), Pune.",
    "Most of my curiosity sits at the intersection of software development, practical Artificial Intelligence, and building clean web experiences people actually enjoy using.",
    "I enjoy jumping into hackathons, turning rough concepts into working prototypes under tight deadlines, teaming up with peers, and learning new tools along the way.",
    "When I'm not coding, you'll probably find me stargazing, rewatching Star Wars, gaming, picking up my guitar, or putting a good playlist on loop."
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
    email: "kanavjedi17950@gmail.com"
  },
  interests: [
    "Artificial Intelligence & Agentic Workflows",
    "Full-Stack Web Development",
    "Civic Technology & Practical Software",
    "Hackathons & Rapid Prototyping",
    "Creative Coding & Game Mechanics"
  ],
  beyondTheCode: {
    paragraphs: [
      "Beyond code, I'm someone who gets excited about the night sky and the endless curiosity of space and astronomy — figuring out how things work far beyond our little corner of the universe has always fascinated me.",
      "I'm also a big Star Wars fan and love unwinding with video games, a good playlist on loop, and playing guitar. A peaceful sunset, lush greenery, and a quiet welcoming spot can easily reset my whole day.",
      "I enjoy meeting new people, trading perspectives, and building alongside curious teammates. For me, technology isn't just syntax — it's a creative way to explore ideas and bring small worlds to life."
    ],
    passions: [
      { title: "Space & Astronomy", desc: "Fascinated by the night sky, stargazing, and cosmic curiosity.", icon: "orbit" },
      { title: "Star Wars & Gaming", desc: "Longtime Star Wars fan who loves storytelling and games.", icon: "gamepad" },
      { title: "Music & Guitar", desc: "Always plugged into a playlist and enjoying time with guitar.", icon: "guitar" },
      { title: "Nature & Sunsets", desc: "Peaceful greenery, warm sunsets, and cozy walks outdoors.", icon: "sun" },
      { title: "AI Exploration", desc: "Curious about emerging AI tools and creative tech experiments.", icon: "sparkles" },
      { title: "People & Collaboration", desc: "Exchanging ideas and building with thoughtful teammates.", icon: "users" }
    ]
  }
};
