import { MAP_COLS, MAP_ROWS, SKY_ROWS, TILE_SIZE, WORLD_OFFSET_X as OX, WORLD_OFFSET_Y as OY } from './constants';

export interface Decoration {
  type:
    | 'tree'
    | 'lantern'
    | 'bench'
    | 'sunflower'
    | 'jukebox'
    | 'cherryBlossom'
    | 'bamboo'
    | 'stoneLantern'
    | 'rock'
    | 'bush';
  x: number;
  y: number;
}

export interface TileMap {
  ground: number[][]; // 0=grass, 1=cobble, 2=pond, 3=deck, 4=flowers, 5=shrine stone, 6=cliff rock, 7=stream/pool, 8=bridge, 9=moss path
  decorations: Decoration[];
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

  const decorations: Decoration[] = [];

  const setRect = (
    startX: number,
    startY: number,
    width: number,
    height: number,
    tile?: number,
    solid?: boolean
  ) => {
    for (let y = startY; y < startY + height; y++) {
      for (let x = startX; x < startX + width; x++) {
        if (y >= 0 && y < MAP_ROWS && x >= 0 && x < MAP_COLS) {
          if (tile !== undefined) ground[y][x] = tile;
          if (solid !== undefined) collision[y][x] = solid;
        }
      }
    }
  };

  // 1. World Perimeter Boundaries
  // Top sky & mountain vista rows (0..SKY_ROWS-1) are impassable backdrop
  setRect(0, 0, MAP_COLS, SKY_ROWS, 6, true);
  // Southern & side borders
  for (let x = 0; x < MAP_COLS; x++) {
    collision[MAP_ROWS - 1][x] = true;
    collision[MAP_ROWS - 2][x] = true;
  }
  for (let y = 0; y < MAP_ROWS; y++) {
    collision[y][0] = true;
    collision[y][1] = true;
    collision[y][MAP_COLS - 1] = true;
    collision[y][MAP_COLS - 2] = true;
  }

  // 2. Mountain Cliff Ridges Framing the North (rows 6..9)
  setRect(0, 6, 7, 5, 6, true);    // far west cliff wall
  setRect(21, 6, 5, 6, 6, true);   // cliff ridge between shrine & waterfall
  setRect(30, 6, 26, 4, 6, true);  // east mountain ridge behind workshop valley
  // Rocky shoulder slopes
  setRect(2, 11, 4, 2, 6, true);
  setRect(31, 10, 4, 2, 6, true);
  setRect(49, 10, 7, 3, 6, true);

  // 3. Waterfall Cliff, Plunge Pool & Mountain Stream
  // Cascading waterfall wall (cols 26..29, rows 6..11) — drawn by drawWaterfall
  setRect(26, 6, 4, 6, 7, true);
  // Sparkling plunge pool (cols 25..30, rows 12..14)
  setRect(25, 12, 6, 3, 7, true);
  // Stream flowing south down the valley into the Lotus Pond (cols 27..28, rows 15..31)
  setRect(27, 15, 2, 17, 7, true);

  // 4. Hidden Hall of Ideals — Japanese Mountain Shrine Plateau (cols 7..21, rows 6..13)
  setRect(7, 6, 14, 2, 6, true);       // backing cliff behind shrine
  setRect(8, 8, 13, 6, 5, false);      // serene stone shrine terrace
  // Clear stone terrace edges
  setRect(7, 8, 1, 6, 0, false);
  setRect(21, 8, 1, 6, 0, false);

  // Traditional Japanese Mountain Shrine Pavilion (cols 12..16, rows 7..9)
  setRect(12, 7, 5, 3, 5, true);
  collision[9][14] = false; // recessed front step feel

  // 7 Glowing Ideal Inscription Stones (each solid 1x1, walkable directly south)
  const idealCoords = [
    { x: 9, y: 9 },   // HOPE
    { x: 9, y: 11 },  // WILLPOWER
    { x: 11, y: 12 }, // MORAL JUSTICE
    { x: 17, y: 12 }, // DESTINY
    { x: 19, y: 11 }, // COURAGE
    { x: 19, y: 9 },  // PURPOSE
    { x: 17, y: 8 },  // RESILIENCE
  ];
  idealCoords.forEach(c => {
    collision[c.y][c.x] = true;
  });

  // Stone staircase climbing up from the Torii gate (cols 13..14, rows 14..17)
  setRect(13, 14, 2, 4, 5, false);

  // Red Torii Gate pillars at (12, 16) and (15, 16) — center archway (13..14, 16) is walkable!
  collision[16][12] = true;
  collision[16][15] = true;

  // Secluded mossy stepping path connecting village behind Cabin up to the Torii gate
  setRect(13, 18, 2, 12, 9, false);
  // Subtle mossy connector from Torii base east toward the waterfall lookout deck
  setRect(15, 16, 10, 1, 9, false);
  setRect(15, 17, 10, 1, 9, false);

  // 5. Original Village Paths (shifted cleanly by OX, OY)
  // Main north-south avenue from entrance up to pond
  for (let y = 18 + OY; y <= 30 + OY; y++) {
    ground[y][21 + OX] = 1;
    ground[y][22 + OX] = 1;
  }

  // West branch to Cabin, Bookshelf & Trophy Board
  for (let x = 11 + OX; x <= 21 + OX; x++) {
    ground[25 + OY][x] = 1; // path to trophy board
    ground[17 + OY][x] = 1; // path to bookshelf
    ground[12 + OY][x] = 1; // path to cabin
  }
  for (let y = 12 + OY; y <= 25 + OY; y++) {
    ground[y][13 + OX] = 1; // vertical west connector
  }

  // East branch to Workshop & Skill Monolith
  for (let x = 22 + OX; x <= 33 + OX; x++) {
    ground[12 + OY][x] = 1; // path to workshop
    ground[24 + OY][x] = 1; // path to skill monolith
  }
  for (let y = 12 + OY; y <= 24 + OY; y++) {
    ground[y][31 + OX] = 1; // vertical east connector
  }

  // East scenic trail curving north behind the Developer Workshop up to the waterfall deck
  setRect(42, 16, 2, 14, 9, false);
  setRect(31, 16, 12, 2, 9, false);

  // Path looping around the Whispering Lotus Pond
  for (let x = 18 + OX; x <= 25 + OX; x++) {
    ground[13 + OY][x] = 1; // north of pond
    ground[19 + OY][x] = 1; // south of pond
  }
  for (let y = 13 + OY; y <= 19 + OY; y++) {
    ground[y][18 + OX] = 1; // west of pond
    ground[y][25 + OX] = 1; // east of pond
  }

  // 6. Three Walkable Wooden Bridges over the Mountain Stream (MUST override stream collision!)
  // Bridge 1: Upper Waterfall Viewing Deck / Bridge (cols 25..30, rows 15..16)
  setRect(25, 15, 6, 2, 8, false);
  // Bridge 2: Main Village Bridge between Cabin & Workshop (cols 26..29, rows 29..30)
  setRect(26, 29, 4, 2, 8, false);
  // Bridge 3: North Lotus Pond Footbridge (cols 26..29, row 31)
  setRect(26, 31, 4, 1, 8, false);

  // 7. Whispering Lotus Pond (shifted by OX, OY)
  setRect(19 + OX, 14 + OY, 6, 5, 2, true);

  // 8. Existing Village Landmarks (exact preserved footprints, shifted by OX, OY)
  // Kanav's Cabin
  setRect(10 + OX, 7 + OY, 6, 5, undefined, true);
  collision[11 + OY][13 + OX] = false; // doorway
  setRect(12 + OX, 12 + OY, 3, 1, 3, false); // wooden porch

  // Developer Workshop
  setRect(28 + OX, 6 + OY, 7, 5, undefined, true);
  collision[10 + OY][31 + OX] = false; // doorway
  setRect(30 + OX, 11 + OY, 3, 1, 3, false); // wooden porch

  // Skill Tree Monolith
  setRect(32 + OX, 19 + OY, 4, 4, undefined, true);

  // Achievement Trophy Board
  setRect(8 + OX, 20 + OY, 4, 3, undefined, true);

  // Open-Air Bookshelf
  setRect(8 + OX, 13 + OY, 4, 3, undefined, true);

  // Village Mailbox
  collision[24 + OY][18 + OX] = true;

  // World Guidepost
  collision[25 + OY][23 + OX] = true;

  // Cabin Phonograph / Jukebox
  collision[11 + OY][16 + OX] = true;
  decorations.push({ type: 'jukebox', x: 16 + OX, y: 11 + OY });

  // 9. Sunflower Fields around Kanav's Cabin
  const sunflowerOffsets = [
    { x: 17, y: 8 }, { x: 18, y: 8 },
    { x: 17, y: 9 }, { x: 18, y: 9 },
    { x: 17, y: 10 }, { x: 18, y: 10 },
    { x: 17, y: 11 },
    { x: 7, y: 8 }, { x: 8, y: 8 },
    { x: 7, y: 9 }, { x: 8, y: 9 }
  ];
  sunflowerOffsets.forEach(sf => {
    decorations.push({ type: 'sunflower', x: sf.x + OX, y: sf.y + OY });
  });

  // 10. Flower patches (village + waterfall meadow + east overlook)
  const flowerPatches = [
    { x: 15 + OX, y: 14 + OY }, { x: 16 + OX, y: 15 + OY },
    { x: 27 + OX, y: 14 + OY }, { x: 26 + OX, y: 15 + OY },
    { x: 15 + OX, y: 22 + OY }, { x: 16 + OX, y: 23 + OY },
    { x: 27 + OX, y: 22 + OY }, { x: 28 + OX, y: 23 + OY },
    { x: 20 + OX, y: 27 + OY }, { x: 24 + OX, y: 27 + OY },
    // Around waterfall & mountain valley
    { x: 23, y: 13 }, { x: 24, y: 15 }, { x: 31, y: 13 }, { x: 32, y: 15 },
    { x: 34, y: 14 }, { x: 35, y: 15 }, { x: 36, y: 13 }, { x: 38, y: 14 },
    { x: 23, y: 19 }, { x: 24, y: 21 }, { x: 31, y: 19 }, { x: 32, y: 21 },
    { x: 10, y: 19 }, { x: 11, y: 21 }, { x: 16, y: 19 }, { x: 17, y: 21 },
  ];
  flowerPatches.forEach(p => {
    if (p.y >= 0 && p.y < MAP_ROWS && p.x >= 0 && p.x < MAP_COLS && ground[p.y][p.x] === 0) {
      ground[p.y][p.x] = 4;
    }
  });

  // 11. Solid Aesthetic Pine Trees (existing village + mountain fringes)
  const solidTrees = [
    // Original village trees (shifted)
    { x: 4 + OX, y: 4 + OY }, { x: 6 + OX, y: 5 + OY },
    { x: 37 + OX, y: 5 + OY }, { x: 39 + OX, y: 7 + OY },
    { x: 4 + OX, y: 10 + OY }, { x: 5 + OX, y: 16 + OY }, { x: 4 + OX, y: 25 + OY },
    { x: 38 + OX, y: 14 + OY }, { x: 39 + OX, y: 24 + OY }, { x: 36 + OX, y: 27 + OY },
    { x: 15 + OX, y: 28 + OY }, { x: 29 + OX, y: 28 + OY }, { x: 34 + OX, y: 13 + OY },
    // Mountain foothills & waterfall forest framing
    { x: 3, y: 15 }, { x: 5, y: 19 }, { x: 4, y: 28 },
    { x: 33, y: 11 }, { x: 38, y: 11 }, { x: 44, y: 12 }, { x: 48, y: 15 },
    { x: 49, y: 20 }, { x: 22, y: 20 }, { x: 32, y: 22 },
  ];
  solidTrees.forEach(t => {
    // Never overwrite a path, bridge, stream, or existing trigger
    if (
      t.y + 1 < MAP_ROWS &&
      t.x + 1 < MAP_COLS &&
      ground[t.y][t.x] === 0 &&
      ground[t.y][t.x + 1] === 0
    ) {
      setRect(t.x, t.y, 2, 2, undefined, true);
      decorations.push({ type: 'tree', x: t.x, y: t.y });
    }
  });

  // 12. Japanese Shrine Cherry Blossom Trees (framing the Hall of Ideals)
  const sakuraPositions = [
    { x: 7, y: 8 }, { x: 20, y: 8 },
    { x: 7, y: 13 }, { x: 20, y: 13 },
    { x: 9, y: 18 }, { x: 17, y: 18 },
  ];
  sakuraPositions.forEach(s => {
    collision[s.y][s.x] = true;
    collision[s.y][s.x + 1] = true;
    decorations.push({ type: 'cherryBlossom', x: s.x, y: s.y });
  });

  // 13. Bamboo Groves framing the Shrine stairs & quiet west clearing
  const bambooPositions = [
    { x: 9, y: 14 }, { x: 10, y: 14 }, { x: 11, y: 15 },
    { x: 17, y: 14 }, { x: 18, y: 14 }, { x: 19, y: 15 },
    { x: 8, y: 17 }, { x: 11, y: 19 }, { x: 16, y: 19 },
    { x: 21, y: 12 }, { x: 21, y: 14 },
  ];
  bambooPositions.forEach(b => {
    if (!collision[b.y][b.x] && ground[b.y][b.x] !== 5 && ground[b.y][b.x] !== 9) {
      collision[b.y][b.x] = true;
      decorations.push({ type: 'bamboo', x: b.x, y: b.y });
    }
  });

  // 14. Stone Lanterns (traditional tōrō along the Shrine & Staircase + Waterfall overlook)
  const stoneLanterns = [
    { x: 12, y: 11 }, { x: 16, y: 11 },
    { x: 12, y: 14 }, { x: 15, y: 14 },
    { x: 12, y: 18 }, { x: 15, y: 18 },
    { x: 24, y: 14 }, { x: 31, y: 14 },
  ];
  stoneLanterns.forEach(l => {
    decorations.push({ type: 'stoneLantern', x: l.x, y: l.y });
  });

  // 15. Scenic Boulders around Waterfall & Mountains
  const rocks = [
    { x: 24, y: 12 }, { x: 31, y: 12 }, { x: 25, y: 11 }, { x: 30, y: 11 },
    { x: 26, y: 21 }, { x: 29, y: 22 }, { x: 26, y: 25 }, { x: 29, y: 26 },
    { x: 33, y: 14 }, { x: 37, y: 14 }, { x: 40, y: 14 },
  ];
  rocks.forEach(r => {
    if (ground[r.y][r.x] === 0) {
      collision[r.y][r.x] = true;
      decorations.push({ type: 'rock', x: r.x, y: r.y });
    }
  });

  // 16. Cozy Village Lanterns & Benches
  decorations.push({ type: 'lantern', x: 20 + OX, y: 23 + OY });
  decorations.push({ type: 'lantern', x: 23 + OX, y: 23 + OY });
  decorations.push({ type: 'lantern', x: 12 + OX, y: 13 + OY });
  decorations.push({ type: 'lantern', x: 14 + OX, y: 13 + OY });
  decorations.push({ type: 'lantern', x: 30 + OX, y: 12 + OY });
  decorations.push({ type: 'lantern', x: 32 + OX, y: 12 + OY });
  decorations.push({ type: 'bench', x: 18 + OX, y: 16 + OY });
  decorations.push({ type: 'bench', x: 25 + OX, y: 16 + OY });
  // East waterfall overlook bench
  decorations.push({ type: 'bench', x: 34, y: 15 });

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
