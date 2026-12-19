import { ProfileData } from '../types';

/**
 * Personal profile details for Kanav Lodha.
 * Updated in Phase 2 with verified academic details.
 */
export const profileData: ProfileData = {
  name: "Kanav Lodha",
  role: "Second Year B.Tech CSE Student",
  tagline: "A developer's journey, one pixel at a time.",
  bioIntro: "Hey, I'm Kanav Lodha! I'm a Second Year B.Tech Computer Science Engineering student at ADYPU, Pune (Minor in AI & Data Science), building practical software, exploring AI, and turning curious ideas into working projects.",
  fullBio: [
    "I'm currently in my Second Year of B.Tech in Computer Science Engineering at Ajeenkya DY Patil University (ADYPU), Pune, with a Minor in Artificial Intelligence & Data Science (First-year CGPA: 8.0).",
    "Most of my curiosity sits at the intersection of software development, data structures, backend engineering, and practical Artificial Intelligence.",
    "I enjoy jumping into hackathons, turning rough concepts into working prototypes under tight deadlines, teaming up with peers, and learning new tools along the way.",
    "When I'm not coding, you'll probably find me stargazing, rewatching Star Wars, gaming, picking up my guitar, or putting a good playlist on loop."
  ],
  education: {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Ajeenkya DY Patil University (ADYPU), Pune",
    location: "Pune, Maharashtra, India",
    status: "Second Year Undergraduate",
    year: "Second Year",
    minor: "Artificial Intelligence & Data Science",
    cgpa: "8.0"
  },
  socialLinks: {
    github: "https://github.com/kanavjedi0726",
    linkedin: "https://www.linkedin.com/in/kanavlodha2607/",
    email: "kanavjedi17950@gmail.com"
  },
  interests: [
    "Generative AI & AI Agents",
    "Backend & Web Development",
    "Data Structures & Algorithms",
    "Cybersecurity & Networking",
    "Hackathons & Rapid Prototyping"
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
