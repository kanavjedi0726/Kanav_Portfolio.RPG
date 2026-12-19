# 🎮 Kanav's Little World — Interactive Pixel-Art RPG Portfolio

> *"A developer's journey, one pixel at a time."*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-kanav--portfolio--rpg.vercel.app-00DC82?style=for-the-badge&logo=vercel&logoColor=white)](https://kanav-portfolio-rpg.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Kanav__Portfolio.RPG-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kanavjedi0726/Kanav_Portfolio.RPG)

🌐 **Live Website**: [https://kanav-portfolio-rpg.vercel.app/](https://kanav-portfolio-rpg.vercel.app/)

A cozy, explorable 2D pixel-art RPG developer portfolio inspired by the warm atmosphere of *Stardew Valley* and classic top-down overworld adventure games. Built for **Kanav**, a Computer Science Engineering student at ADYPU, Pune.

---

## 🌟 Highlights

- **Original Pixel-Art Human Avatar**: Custom-rendered college student character with 4-direction idle & walking animations, backpack, and authentic drop shadows.
- **Explorable 2.5D Overworld**: Rich custom HTML5 Canvas grid engine with cobblestone paths, animated water shimmers, pine trees, flower meadows, lanterns, and day/dusk ambient lighting.
- **Smooth Movement & Physics**: 60fps game loop with AABB collision detection, wall sliding, map boundary clamping, and responsive camera tracking.
- **Dual Mode — RPG & Recruiter Mode**:
  - **RPG World Mode**: Interactive exploration with proximity prompts, dialogue panels, quest discovery tracking, and synthesized 8-bit sound effects.
  - **Recruiter Mode (Portfolio Overview)**: Instant, accessible, clean resume-style view designed for hiring managers and quick reviews.
- **Multi-Platform Controls**:
  - **Desktop**: `W`, `A`, `S`, `D` / Arrow keys to move, `E` or `Enter` to interact, `ESC` to close dialogue panels.
  - **Mobile**: On-screen virtual 4-way D-Pad and responsive `INTERACT (E)` touch action button.
- **Synthesized 8-Bit Audio**: Powered by the Web Audio API with zero external audio assets to fail (footsteps, interaction chimes, fanfare). Muted by default with a quick toggle.

---

## 🗺️ Overworld Locations & Portfolio Sections

| Landmark | Portfolio Section | Description |
| :--- | :--- | :--- |
| **Kanav's Cabin** (Location A) | **About Me** | Cozy cabin with chimney smoke, personal background, academic focus at ADYPU Pune, and aspirations. |
| **Developer Workshop** (Location B) | **Projects** | Tech lab with glowing monitors; quest cards for PotionCheck AI, CampusVoice, XTunnel, Census 2027, CivicLens AI, and MentorForge AI. |
| **Skill Tree Monolith** (Location C) | **Technical Skills** | Ancient runic obelisk displaying skills across Languages, AI/ML, Frontend, Developer Tools, and Collaboration. |
| **Trophy Noticeboard** (Location D) | **Hackathons & Activities** | Community board with verified badges for SIH 2025, HackWarts, MIT AOE Agentic AI, Prompt Wars, and Innovathon. |
| **The Bookshelf** (Location E) | **Certificates & Learning** | Serene outdoor library with verified course certificates from Google Cloud / Simplilearn, LetsUpgrade, GUVI, GDG, Anthropic, and ADYPU. |
| **Village Postbox** (Location F) | **Contact Me** | Red mailbox near the entrance with direct links to LinkedIn, GitHub, and email contact options. |
| **Whispering Lotus Pond** | **Peaceful Reflection** | Calm animated pond with lotus blossoms and thoughts on craft and perseverance. |
| **World Guidepost** | **Navigation Guide** | Directional arrows and keybinding reference. |

---

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS with custom pixel-art palettes & retro font stacks
- **Engine**: Lightweight Custom 2D Canvas Tile & Sprite Engine (`image-rendering: pixelated`)
- **Audio**: Web Audio API (Synthesized chimes & footsteps)
- **Icons**: Lucide React
- **Deployment Target**: Vercel

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or pnpm

### Installation & Local Development

1. **Clone or navigate to the repository:**
   ```bash
   cd Kanav_Portfolio.RPG
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## ✏️ Customization & Personal Data Guide

All personal information is strictly separated into dedicated files under `src/data/`. You do not need to modify game engine code to update your portfolio:

### 1. Personal Bio & Social Links (`src/data/profile.ts`)
- **Email**: Update `socialLinks.email` with your verified email address.
- **Bio**: Adjust `bioIntro` or paragraphs in `fullBio`.
- **Resume**: If you have a resume PDF, drop it in `public/resume.pdf` and link to it in your contact modal.

### 2. Projects (`src/data/projects.ts`)
- Update live demo URLs, repository URLs, or descriptions for:
  - `PotionCheck AI — Ingredient Analyzer` (Repo: `https://github.com/kanavjedi0726/PotionCheck-AI-Ingredient-Analyzer`)
  - `CampusVoice — College Complaint Management System` (Repo: `https://github.com/kanavjedi0726/CampusVoice-College-Complaint-Management`)
  - `Census 2027 Digital Enumeration Guide` (Live demo: `https://census-2027-smoky.vercel.app`, Repo: `https://github.com/kanavjedi0726/Census-2027`)
  - `CivicLens AI` (Prompt Wars × ADYPU prototype)
  - `MentorForge AI` (Concept / Work in Progress)
  - `XTunnel — Secure Messaging Platform` (`Sem3-4 Mini Project`, Repo: `https://github.com/kanavjedi0726/XTunnel`)
- Add new projects by appending objects to the `projectsData` array.

### 3. Skills (`src/data/skills.ts`)
- Grouped into 5 Skill Monolith categories: Programming Languages, Web Development, Backend & Databases, Tools, and Areas of Exploration.
- Uses honest RPG-style level labels without fake percentages.

### 4. Hackathons & Activities (`src/data/achievements.ts`)
- Clearly distinguishes between **Finalist**, **Participation**, **Team Member**, and **Volunteering**.
- Add dates, host organizations, and domain tags.

### 5. Certificates & Ongoing Programs (`src/data/certificates.ts`)
- Keeps completed credentials strictly separate from ongoing programs (e.g., Google Cloud Arcade Facilitator Program).

---

## ☁️ Deployment on Vercel

The portfolio is deployed live on Vercel at:
👉 **[https://kanav-portfolio-rpg.vercel.app/](https://kanav-portfolio-rpg.vercel.app/)**

### Continuous Deployment Settings
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

Any future commits pushed to the `main` branch will automatically trigger a fresh Vercel deployment and update the live site.

---

## 📜 License

Created with ❤️ by **Kanav**. Built for personal portfolio, educational, and creative presentation purposes.
