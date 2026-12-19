import { InteractiveZone } from '../types';

export const TILE_SIZE = 32; // base tile size in pixels
export const MAP_COLS = 56; // expanded world width in tiles = 1792px
export const MAP_ROWS = 52; // expanded world height in tiles = 1664px
export const SKY_ROWS = 6; // northern vista sky & mountain peaks occupy rows 0..5

// Offset applied to original village landmarks to preserve exact relative layout
export const WORLD_OFFSET_X = 6;
export const WORLD_OFFSET_Y = 18;

export const PLAYER_SPEED = 3.6; // pixels per 60fps frame (delta-normalized in useGameLoop)
export const INTERACTION_RADIUS = 54; // pixels

// Starting spawn point for the player (centered on the main entrance avenue)
export const START_X = (21 + WORLD_OFFSET_X) * TILE_SIZE + 16;
export const START_Y = (26 + WORLD_OFFSET_Y) * TILE_SIZE + 16;

// Key interactive landmarks across the world
export const INTERACTIVE_ZONES: InteractiveZone[] = [
  {
    id: 'about',
    name: "Kanav's Cabin",
    subtitle: "My Home — About Me",
    x: 10 + WORLD_OFFSET_X,
    y: 7 + WORLD_OFFSET_Y,
    width: 6,
    height: 5,
    triggerX: 13 + WORLD_OFFSET_X,
    triggerY: 12 + WORLD_OFFSET_Y,
    icon: 'home',
    badgeText: 'ABOUT ME',
    description: 'A cozy cabin filled with personal stories, background, and aspirations.'
  },
  {
    id: 'projects',
    name: "Developer Workshop",
    subtitle: "Projects & Engineering Lab",
    x: 28 + WORLD_OFFSET_X,
    y: 6 + WORLD_OFFSET_Y,
    width: 7,
    height: 5,
    triggerX: 31 + WORLD_OFFSET_X,
    triggerY: 11 + WORLD_OFFSET_Y,
    icon: 'laptop',
    badgeText: 'PROJECTS',
    description: 'Workbenches, code terminals, and prototypes of AI & web projects.'
  },
  {
    id: 'skills',
    name: "Skill Tree Monolith",
    subtitle: "Technical Proficiencies & Stacks",
    x: 32 + WORLD_OFFSET_X,
    y: 19 + WORLD_OFFSET_Y,
    width: 5,
    height: 5,
    triggerX: 34 + WORLD_OFFSET_X,
    triggerY: 23 + WORLD_OFFSET_Y,
    icon: 'sparkles',
    badgeText: 'SKILL TREE',
    description: 'An ancient runic obelisk displaying mastered languages, frameworks, and AI tools.'
  },
  {
    id: 'achievements',
    name: "Trophy Board",
    subtitle: "Hackathons & Milestones",
    x: 8 + WORLD_OFFSET_X,
    y: 20 + WORLD_OFFSET_Y,
    width: 5,
    height: 4,
    triggerX: 10 + WORLD_OFFSET_X,
    triggerY: 23 + WORLD_OFFSET_Y,
    icon: 'award',
    badgeText: 'HACKATHONS',
    description: 'Noticeboard featuring Smart India Hackathon, HackWarts, and tech competitions.'
  },
  {
    id: 'certificates',
    name: "Open-Air Bookshelf",
    subtitle: "Certificates & Continuous Learning",
    x: 8 + WORLD_OFFSET_X,
    y: 13 + WORLD_OFFSET_Y,
    width: 4,
    height: 4,
    triggerX: 10 + WORLD_OFFSET_X,
    triggerY: 16 + WORLD_OFFSET_Y,
    icon: 'book',
    badgeText: 'CERTIFICATES',
    description: 'A serene reading corner with verified course certificates and academic learning.'
  },
  {
    id: 'contact',
    name: "Village Postbox",
    subtitle: "Get in Touch & Connect",
    x: 18 + WORLD_OFFSET_X,
    y: 24 + WORLD_OFFSET_Y,
    width: 2,
    height: 2,
    triggerX: 19 + WORLD_OFFSET_X,
    triggerY: 25 + WORLD_OFFSET_Y,
    icon: 'mail',
    badgeText: 'CONTACT ME',
    description: 'Send a message, connect on LinkedIn, or inspect GitHub repositories.'
  },
  {
    id: 'pond',
    name: "Whispering Lotus Pond",
    subtitle: "Peaceful Reflection Spot",
    x: 19 + WORLD_OFFSET_X,
    y: 14 + WORLD_OFFSET_Y,
    width: 6,
    height: 5,
    triggerX: 22 + WORLD_OFFSET_X,
    triggerY: 19 + WORLD_OFFSET_Y,
    icon: 'water',
    badgeText: 'REFLECT',
    description: 'Calm ripples, floating lotus pads, and thoughts on craft and perseverance.'
  },
  {
    id: 'signpost',
    name: "World Guidepost",
    subtitle: "Controls & Overworld Map",
    x: 23 + WORLD_OFFSET_X,
    y: 25 + WORLD_OFFSET_Y,
    width: 2,
    height: 2,
    triggerX: 23 + WORLD_OFFSET_X,
    triggerY: 26 + WORLD_OFFSET_Y,
    icon: 'compass',
    badgeText: 'GUIDE',
    description: 'Instructions on navigating the world with keyboard or mobile touch controls.'
  },
  {
    id: 'jukebox',
    name: "Cabin Phonograph",
    subtitle: "Village Soundtrack & Audio",
    x: 16 + WORLD_OFFSET_X,
    y: 11 + WORLD_OFFSET_Y,
    width: 2,
    height: 2,
    triggerX: 16 + WORLD_OFFSET_X,
    triggerY: 12 + WORLD_OFFSET_Y,
    icon: 'music',
    badgeText: 'JUKEBOX',
    description: 'Play or pause the village soundtrack and adjust audio levels.'
  },

  // --- Hidden scenic mountain & shrine landmarks (discovered through exploration) ---
  {
    id: 'waterfall',
    name: "Mountain Cascade",
    subtitle: "Hidden Scenic Overlook",
    x: 26,
    y: 12,
    width: 4,
    height: 3,
    triggerX: 28,
    triggerY: 16,
    icon: 'water',
    badgeText: 'WATERFALL',
    description: 'A rushing mountain waterfall plunging into a crystal pool beneath ancient pines.',
    hidden: true
  },
  {
    id: 'shrine',
    name: "Hall of Ideals",
    subtitle: "Mountain Shrine Sanctuary",
    x: 12,
    y: 7,
    width: 5,
    height: 3,
    triggerX: 14,
    triggerY: 10,
    icon: 'sparkles',
    badgeText: 'SHRINE',
    description: 'A quiet Japanese mountain shrine overlooking the valley and waterfall.',
    hidden: true
  },

  // 7 Glowing Ideal Inscriptions arranged peacefully across the Hall of Ideals plateau
  {
    id: 'ideal-hope',
    idealId: 'hope',
    name: 'HOPE Inscription',
    subtitle: 'Hall of Ideals',
    x: 9,
    y: 9,
    width: 1,
    height: 1,
    triggerX: 9,
    triggerY: 10,
    icon: 'sparkles',
    badgeText: 'HOPE',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-willpower',
    idealId: 'willpower',
    name: 'WILLPOWER Inscription',
    subtitle: 'Hall of Ideals',
    x: 9,
    y: 11,
    width: 1,
    height: 1,
    triggerX: 9,
    triggerY: 12,
    icon: 'sparkles',
    badgeText: 'WILLPOWER',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-moral-justice',
    idealId: 'moral-justice',
    name: 'MORAL JUSTICE Inscription',
    subtitle: 'Hall of Ideals',
    x: 11,
    y: 12,
    width: 1,
    height: 1,
    triggerX: 11,
    triggerY: 13,
    icon: 'sparkles',
    badgeText: 'JUSTICE',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-destiny',
    idealId: 'destiny',
    name: 'DESTINY Inscription',
    subtitle: 'Hall of Ideals',
    x: 17,
    y: 12,
    width: 1,
    height: 1,
    triggerX: 17,
    triggerY: 13,
    icon: 'sparkles',
    badgeText: 'DESTINY',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-courage',
    idealId: 'courage',
    name: 'COURAGE Inscription',
    subtitle: 'Hall of Ideals',
    x: 19,
    y: 11,
    width: 1,
    height: 1,
    triggerX: 19,
    triggerY: 12,
    icon: 'sparkles',
    badgeText: 'COURAGE',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-purpose',
    idealId: 'purpose',
    name: 'PURPOSE Inscription',
    subtitle: 'Hall of Ideals',
    x: 19,
    y: 9,
    width: 1,
    height: 1,
    triggerX: 19,
    triggerY: 10,
    icon: 'sparkles',
    badgeText: 'PURPOSE',
    description: 'A glowing stone inscription.',
    hidden: true
  },
  {
    id: 'ideal-resilience',
    idealId: 'resilience',
    name: 'RESILIENCE Inscription',
    subtitle: 'Hall of Ideals',
    x: 17,
    y: 8,
    width: 1,
    height: 1,
    triggerX: 17,
    triggerY: 9,
    icon: 'sparkles',
    badgeText: 'RESILIENCE',
    description: 'A glowing stone inscription.',
    hidden: true
  }
];
