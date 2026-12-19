import { MAP_COLS, MAP_ROWS, TILE_SIZE } from './constants';

export interface TileMap {
  ground: number[][]; // terrain types
  decorations: { type: string; x: number; y: number }[];
  collision: boolean[][]; // true = solid/impassable
}

export function generateWorldMap(): TileMap {
  // Initialize terrain with grass (0)
  const ground: number[][] = Array.from({ length: MAP_ROWS }, () => 
    Array.from({ length: MAP_COLS }, () => 0)
  );

  // Initialize collision grid (false = walkable)
  const collision: boolean[][] = Array.from({ length: MAP_ROWS }, () => 
    Array.from({ length: MAP_COLS }, () => false)
  );

  const decorations: { type: string; x: number; y: number }[] = [];

  // Helper to mark a rectangle as solid collision
  const setCollisionRect = (startX: number, startY: number, width: number, height: number) => {
    for (let y = startY; y < startY + height; y++) {
      for (let x = startX; x < startX + width; x++) {
        if (y >= 0 && y < MAP_ROWS && x >= 0 && x < MAP_COLS) {
          collision[y][x] = true;
        }
      }
    }
  };

  // 1. World Perimeter Boundaries (dense pine trees / fences)
  for (let x = 0; x < MAP_COLS; x++) {
    collision[0][x] = true;
    collision[1][x] = true;
    collision[MAP_ROWS - 1][x] = true;
    collision[MAP_ROWS - 2][x] = true;
  }
  for (let y = 0; y < MAP_ROWS; y++) {
    collision[y][0] = true;
    collision[y][1] = true;
    collision[y][MAP_COLS - 1] = true;
    collision[y][MAP_COLS - 2] = true;
  }

  // 2. Cobblestone / Dirt Paths connecting landmarks
  // Main north-south avenue from entrance (x=21) north to the pond
  for (let y = 18; y <= 30; y++) {
    ground[y][21] = 1;
    ground[y][22] = 1;
  }

  // Path branching west towards the cabin, bookshelf, and trophy board
  for (let x = 11; x <= 21; x++) {
    ground[25][x] = 1; // path to trophy board
    ground[17][x] = 1; // path to bookshelf
    ground[12][x] = 1; // path to cabin
  }
  for (let y = 12; y <= 25; y++) {
    ground[y][13] = 1; // vertical connector west
  }

  // Path branching east towards the workshop and skill monolith
  for (let x = 22; x <= 33; x++) {
    ground[12][x] = 1; // path to workshop
    ground[24][x] = 1; // path to skill monolith
  }
  for (let y = 12; y <= 24; y++) {
    ground[y][31] = 1; // vertical connector east
  }

  // Path looping around the pond
  for (let x = 18; x <= 25; x++) {
    ground[13][x] = 1; // north of pond
    ground[19][x] = 1; // south of pond
  }
  for (let y = 13; y <= 19; y++) {
    ground[y][18] = 1; // west of pond
    ground[y][25] = 1; // east of pond
  }

  // 3. Whispering Lotus Pond (x=19..24, y=14..18)
  for (let y = 14; y <= 18; y++) {
    for (let x = 19; x <= 24; x++) {
      ground[y][x] = 2; // Water
      collision[y][x] = true;
    }
  }

  // 4. Kanav's Cabin (House at x=10..15, y=7..11)
  setCollisionRect(10, 7, 6, 5);
  // Clear door entrance at (13, 11) for doorway feel
  collision[11][13] = false;
  // Wooden front porch
  ground[12][12] = 3;
  ground[12][13] = 3;
  ground[12][14] = 3;

  // 5. Developer Workshop (x=28..34, y=6..10)
  setCollisionRect(28, 6, 7, 5);
  collision[10][31] = false; // Workshop entrance
  ground[11][30] = 3;
  ground[11][31] = 3;
  ground[11][32] = 3;

  // 6. Skill Tree Monolith (x=32..35, y=19..22)
  setCollisionRect(32, 19, 4, 4);

  // 7. Achievement Trophy Board (x=8..11, y=20..22)
  setCollisionRect(8, 20, 4, 3);

  // 8. Open-Air Bookshelf (x=8..11, y=13..15)
  setCollisionRect(8, 13, 4, 3);

  // 9. Village Mailbox (x=18, y=24)
  collision[24][18] = true;

  // 10. World Guidepost (x=23, y=25)
  collision[25][23] = true;

  // 11. Cabin Phonograph / Jukebox Table (x=16, y=11)
  collision[11][16] = true;
  decorations.push({ type: 'jukebox', x: 16, y: 11 });

  // 12. Sunflower Fields around Kanav's Cabin (x=17..18, y=8..11 and x=7..9, y=8..10)
  const sunflowerLocations = [
    { x: 17, y: 8 }, { x: 18, y: 8 },
    { x: 17, y: 9 }, { x: 18, y: 9 },
    { x: 17, y: 10 }, { x: 18, y: 10 },
    { x: 17, y: 11 },
    { x: 7, y: 8 }, { x: 8, y: 8 },
    { x: 7, y: 9 }, { x: 8, y: 9 }
  ];
  sunflowerLocations.forEach(sf => {
    decorations.push({ type: 'sunflower', x: sf.x, y: sf.y });
  });

  // 11. Flower patches & decorative trees
  // Add some flower patches (type 4) on grass
  const flowerPatches = [
    { x: 15, y: 14 }, { x: 16, y: 15 },
    { x: 27, y: 14 }, { x: 26, y: 15 },
    { x: 15, y: 22 }, { x: 16, y: 23 },
    { x: 27, y: 22 }, { x: 28, y: 23 },
    { x: 20, y: 27 }, { x: 24, y: 27 }
  ];
  flowerPatches.forEach(p => {
    if (ground[p.y][p.x] === 0) {
      ground[p.y][p.x] = 4;
    }
  });

  // Solid perimeter & aesthetic trees
  const solidTrees = [
    { x: 4, y: 4 }, { x: 6, y: 5 }, { x: 18, y: 4 }, { x: 21, y: 4 },
    { x: 25, y: 4 }, { x: 37, y: 5 }, { x: 39, y: 7 },
    { x: 4, y: 10 }, { x: 5, y: 16 }, { x: 4, y: 25 },
    { x: 38, y: 14 }, { x: 39, y: 24 }, { x: 36, y: 27 },
    { x: 15, y: 28 }, { x: 29, y: 28 }, { x: 34, y: 13 }
  ];
  solidTrees.forEach(t => {
    setCollisionRect(t.x, t.y, 2, 2);
    decorations.push({ type: 'tree', x: t.x, y: t.y });
  });

  // Decorative lanterns & lakeside benches
  decorations.push({ type: 'lantern', x: 20, y: 23 });
  decorations.push({ type: 'lantern', x: 23, y: 23 });
  decorations.push({ type: 'lantern', x: 12, y: 13 });
  decorations.push({ type: 'lantern', x: 14, y: 13 });
  decorations.push({ type: 'lantern', x: 30, y: 12 });
  decorations.push({ type: 'lantern', x: 32, y: 12 });
  decorations.push({ type: 'bench', x: 18, y: 16 });
  decorations.push({ type: 'bench', x: 25, y: 16 });

  return { ground, decorations, collision };
}

/**
 * Check if a bounding box collides with any solid obstacle in the world
 */
export function checkCollision(
  x: number, // world pixel x
  y: number, // world pixel y
  width: number,
  height: number,
  collisionGrid: boolean[][]
): boolean {
  const startCol = Math.floor(x / TILE_SIZE);
  const endCol = Math.floor((x + width - 1) / TILE_SIZE);
  const startRow = Math.floor(y / TILE_SIZE);
  const endRow = Math.floor((y + height - 1) / TILE_SIZE);

  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      if (r < 0 || r >= MAP_ROWS || c < 0 || c >= MAP_COLS) {
        return true; // outside map boundary
      }
      if (collisionGrid[r][c]) {
        return true;
      }
    }
  }

  return false;
}
