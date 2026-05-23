export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 450;

export const GRAVITY = 900;
export const PLAYER_SPEED = 220;
export const JUMP_VELOCITY = -520;

/** Pixel texture tint colours – all numeric so setTint() can use them directly */
export const COL = {
  GROUND:           0x8b7040,  // sandy seafloor
  PLATFORM:         0x3d6b7a,  // rocky reef
  PLATFORM_COLLAPSE:0xcc7040,  // coral – still looks "off" on purpose
  WALL:             0x4a4a6a,
  CEILING:          0x5a3820,  // ship timber / net weight
  PLAYER:           0xe05252,
  PLAYER_HEAD:      0xf07070,
  SPIKE:            0xbbbbbb,  // fishhook silver
  EXIT:             0x00ddbb,  // harbour teal
  EXIT_DOOR:        0x005544,  // dark teal dock
} as const;

/** CSS colour strings for Phaser camera backgrounds */
export const BG = {
  LEVEL_1: '#081c2e',  // deep ocean
  LEVEL_2: '#0a1f2d',  // dark water
  LEVEL_3: '#082030',  // deep teal
  LEVEL_4: '#1a0d2e',  // abyss
  LEVEL_5: '#0a1a28',  // midnight blue
  LEVEL_6: '#082218',  // dark kelp
  LEVEL_7: '#220808',  // blood in the water
  LEVEL_8: '#0a2010',  // seabed green
  LEVEL_9: '#1a1408',  // murky depths
  TITLE:   '#040e18',  // darkest ocean
} as const;

export const LEVELS_COUNT = 9;
