import { InteractiveZone } from '../types';

export const TILE_SIZE = 32; // base tile size in pixels
export const MAP_COLS = 44; // world width in tiles = 1408px
export const MAP_ROWS = 34; // world height in tiles = 1088px
export const PLAYER_SPEED = 3.6; // pixels per frame at 60fps
export const INTERACTION_RADIUS = 52; // pixels

// Starting spawn point for the player (centered on the main entrance avenue)
export const START_X = 21 * TILE_SIZE + 16;
export const START_Y = 26 * TILE_SIZE + 16;

// Key interactive landmarks across the world
export const INTERACTIVE_ZONES: InteractiveZone[] = [
  {
    id: 'about',
    name: "Kanav's Cabin",
    subtitle: "My Home — About Me",
    x: 10,
    y: 7,
    width: 6,
    height: 5,
    triggerX: 13,
    triggerY: 12,
    icon: 'home',
    badgeText: 'ABOUT ME',
    description: 'A cozy cabin filled with personal stories, background, and aspirations.'
  },
  {
    id: 'projects',
    name: "Developer Workshop",
    subtitle: "Projects & Engineering Lab",
    x: 28,
    y: 6,
    width: 7,
    height: 5,
    triggerX: 31,
    triggerY: 11,
    icon: 'laptop',
    badgeText: 'PROJECTS',
    description: 'Workbenches, code terminals, and prototypes of AI & web projects.'
  },
  {
    id: 'skills',
    name: "Skill Tree Monolith",
    subtitle: "Technical Proficiencies & Stacks",
    x: 32,
    y: 19,
    width: 5,
    height: 5,
    triggerX: 34,
    triggerY: 23,
    icon: 'sparkles',
    badgeText: 'SKILL TREE',
    description: 'An ancient runic obelisk displaying mastered languages, frameworks, and AI tools.'
  },
  {
    id: 'achievements',
    name: "Trophy Board",
    subtitle: "Hackathons & Milestones",
    x: 8,
    y: 20,
    width: 5,
    height: 4,
    triggerX: 10,
    triggerY: 23,
    icon: 'award',
    badgeText: 'HACKATHONS',
    description: 'Noticeboard featuring Smart India Hackathon, HackWarts, and tech competitions.'
  },
  {
    id: 'certificates',
    name: "Open-Air Bookshelf",
    subtitle: "Certificates & Continuous Learning",
    x: 8,
    y: 13,
    width: 4,
    height: 4,
    triggerX: 10,
    triggerY: 16,
    icon: 'book',
    badgeText: 'CERTIFICATES',
    description: 'A serene reading corner with verified course certificates and academic learning.'
  },
  {
    id: 'contact',
    name: "Village Postbox",
    subtitle: "Get in Touch & Connect",
    x: 18,
    y: 24,
    width: 2,
    height: 2,
    triggerX: 19,
    triggerY: 25,
    icon: 'mail',
    badgeText: 'CONTACT ME',
    description: 'Send a message, connect on LinkedIn, or inspect GitHub repositories.'
  },
  {
    id: 'pond',
    name: "Whispering Lotus Pond",
    subtitle: "Peaceful Reflection Spot",
    x: 19,
    y: 14,
    width: 6,
    height: 5,
    triggerX: 22,
    triggerY: 19,
    icon: 'water',
    badgeText: 'REFLECT',
    description: 'Calm ripples, floating lotus pads, and thoughts on craft and perseverance.'
  },
  {
    id: 'signpost',
    name: "World Guidepost",
    subtitle: "Controls & Overworld Map",
    x: 23,
    y: 25,
    width: 2,
    height: 2,
    triggerX: 23,
    triggerY: 26,
    icon: 'compass',
    badgeText: 'GUIDE',
    description: 'Instructions on navigating the world with keyboard or mobile touch controls.'
  },
  {
    id: 'jukebox',
    name: "Cabin Phonograph",
    subtitle: "Village Soundtrack & Audio",
    x: 16,
    y: 11,
    width: 2,
    height: 2,
    triggerX: 16,
    triggerY: 12,
    icon: 'music',
    badgeText: 'JUKEBOX',
    description: 'Play or pause the village soundtrack and adjust audio levels.'
  }
];
