// ============================================
// MASSIVE PIXEL CREATURES LIBRARY
// 30+ Unique Medieval/Fantasy Creatures
// ============================================

export interface PixelCreature {
  name: string;
  frames: string[];
  speed: number; // pixels per second
  direction: 'left' | 'right' | 'random';
  color: string; // CGA color
  behavior: CreatureBehavior;
  spawnChance: number; // 0-1 probability
  rarity: 'common' | 'uncommon' | 'rare' | 'epic';
  size: 'tiny' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge';
  frameRate: number; // FPS for animation
  maxInstances: number; // Max creatures of this type on screen
  timePreference: TimeOfDay[]; // When this creature appears
}

export type CreatureBehavior = 
  | 'walk-across-bottom'
  | 'walk-across-top' 
  | 'walk-pause-walk'
  | 'wander-with-stops'
  | 'fly-across-top'
  | 'shamble-slowly'
  | 'bounce-around'
  | 'peek-from-edge'
  | 'march'
  | 'mystical-float'
  | 'gallop-graceful'
  | 'soar'
  | 'teleport'
  | 'hop'
  | 'scurry'
  | 'blob-bounce'
  | 'flutter-sparkle'
  | 'erratic-fly'
  | 'crawl'
  | 'crawl-walls'
  | 'fly-low'
  | 'fly-majestic'
  | 'menacing-walk'
  | 'patrol'
  | 'float-wavy'
  | 'glide-ominous'
  | 'royal-walk'
  | 'fly-epic'
  | 'buzz-erratic'
  | 'perch-and-fly';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export const PIXEL_CREATURES: PixelCreature[] = [
  // ===== COMMON CREATURES (60% spawn rate) =====
  {
    name: 'pixel-cat',
    frames: [
      ' /\\_/\\ \n( o.o )\n > ^ < ',
      ' /\\_/\\ \n( -.- )\n > ^ < ',
    ],
    speed: 25,
    direction: 'left',
    color: '#FFFFFF',
    behavior: 'walk-pause-walk',
    spawnChance: 0.12,
    rarity: 'common',
    size: 'medium',
    frameRate: 4,
    maxInstances: 3,
    timePreference: ['morning', 'afternoon', 'evening'],
  },
  {
    name: 'tiny-bird',
    frames: [
      ' >v< ',
      ' >^< ',
    ],
    speed: 60,
    direction: 'right',
    color: '#55FFFF',
    behavior: 'fly-across-top',
    spawnChance: 0.10,
    rarity: 'common',
    size: 'small',
    frameRate: 8,
    maxInstances: 4,
    timePreference: ['morning', 'afternoon'],
  },
  {
    name: 'small-dog',
    frames: [
      ' /\\_/\\ \n( •ᴥ•)\n /   \\ ',
      ' /\\_/\\ \n( ^ᴥ^ )\n /   \\ ',
    ],
    speed: 35,
    direction: 'right',
    color: '#AA5500',
    behavior: 'bounce-around',
    spawnChance: 0.08,
    rarity: 'common',
    size: 'medium',
    frameRate: 6,
    maxInstances: 2,
    timePreference: ['morning', 'afternoon', 'evening'],
  },
  {
    name: 'butterfly',
    frames: [
      ' ᴥᴥ ',
      'ᴥ ᴥ ',
    ],
    speed: 20,
    direction: 'random',
    color: '#FF55FF',
    behavior: 'flutter-sparkle',
    spawnChance: 0.09,
    rarity: 'common',
    size: 'small',
    frameRate: 10,
    maxInstances: 3,
    timePreference: ['morning', 'afternoon'],
  },
  {
    name: 'snail',
    frames: [
      '  @ \n-ºº ',
    ],
    speed: 5,
    direction: 'left',
    color: '#00AA00',
    behavior: 'crawl',
    spawnChance: 0.06,
    rarity: 'common',
    size: 'small',
    frameRate: 1,
    maxInstances: 2,
    timePreference: ['morning', 'evening'],
  },
  {
    name: 'bat',
    frames: [
      '/\\/\\',
      '\\/\\/',
    ],
    speed: 50,
    direction: 'random',
    color: '#555555',
    behavior: 'erratic-fly',
    spawnChance: 0.07,
    rarity: 'common',
    size: 'small',
    frameRate: 12,
    maxInstances: 3,
    timePreference: ['evening', 'night'],
  },
  {
    name: 'mouse',
    frames: [
      '<:3)~',
    ],
    speed: 45,
    direction: 'left',
    color: '#AAAAAA',
    behavior: 'scurry',
    spawnChance: 0.05,
    rarity: 'common',
    size: 'small',
    frameRate: 1,
    maxInstances: 2,
    timePreference: ['night'],
  },
  {
    name: 'bunny',
    frames: [
      ' (\\(\\  \n ( -.-)  \n o_(")(") ',
      ' (\\(\\  \n ( ^.^)  \n o_(")(") ',
    ],
    speed: 30,
    direction: 'right',
    color: '#FFFFFF',
    behavior: 'hop',
    spawnChance: 0.08,
    rarity: 'common',
    size: 'medium',
    frameRate: 6,
    maxInstances: 2,
    timePreference: ['morning', 'afternoon'],
  },
  {
    name: 'frog',
    frames: [
      ' @ @\n(===)',
    ],
    speed: 20,
    direction: 'left',
    color: '#00AA00',
    behavior: 'hop',
    spawnChance: 0.06,
    rarity: 'common',
    size: 'small',
    frameRate: 1,
    maxInstances: 2,
    timePreference: ['morning', 'evening'],
  },
  {
    name: 'owl',
    frames: [
      ' (o,o)\n  )  (\n  " " ',
      ' (o.o)\n  )  (\n  " " ',
    ],
    speed: 40,
    direction: 'right',
    color: '#AA5500',
    behavior: 'perch-and-fly',
    spawnChance: 0.07,
    rarity: 'common',
    size: 'medium',
    frameRate: 4,
    maxInstances: 2,
    timePreference: ['night'],
  },
  {
    name: 'crow',
    frames: [
      ' >°< ',
      ' >< ',
    ],
    speed: 55,
    direction: 'right',
    color: '#000000',
    behavior: 'fly-across-top',
    spawnChance: 0.06,
    rarity: 'common',
    size: 'small',
    frameRate: 8,
    maxInstances: 3,
    timePreference: ['evening', 'night'],
  },
  {
    name: 'bee',
    frames: [
      '•))))',
      '))))•',
    ],
    speed: 35,
    direction: 'random',
    color: '#FFFF00',
    behavior: 'buzz-erratic',
    spawnChance: 0.08,
    rarity: 'common',
    size: 'small',
    frameRate: 15,
    maxInstances: 3,
    timePreference: ['morning', 'afternoon'],
  },

  // ===== UNCOMMON CREATURES (25% spawn rate) =====
  {
    name: 'knight',
    frames: [
      '  ▲ \n [■]\n /||\\\n / \\ ',
      '  ▲ \n [■]\n /||\\\n \\ / ',
    ],
    speed: 20,
    direction: 'right',
    color: '#AAAAAA',
    behavior: 'march',
    spawnChance: 0.04,
    rarity: 'uncommon',
    size: 'large',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['morning', 'afternoon'],
  },
  {
    name: 'wizard',
    frames: [
      '  ★ \n /O\\\n  | \n / \\ ',
      '  ✦ \n /O\\\n  | \n / \\ ',
    ],
    speed: 15,
    direction: 'random',
    color: '#AA00AA',
    behavior: 'mystical-float',
    spawnChance: 0.03,
    rarity: 'uncommon',
    size: 'large',
    frameRate: 2,
    maxInstances: 1,
    timePreference: ['evening', 'night'],
  },
  {
    name: 'ghost',
    frames: [
      ' .-. \n( o o)\n |   |\n ^ ^ ^ ',
      ' .-. \n( - - )\n |   |\n ^ ^ ^ ',
    ],
    speed: 25,
    direction: 'random',
    color: '#FFFFFF',
    behavior: 'float-wavy',
    spawnChance: 0.04,
    rarity: 'uncommon',
    size: 'medium',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['night'],
  },
  {
    name: 'archer',
    frames: [
      '  O \n/D)\\\n  | \n / \\ ',
      '  O \n/D-\\\n  | \n / \\ ',
    ],
    speed: 18,
    direction: 'left',
    color: '#00AA00',
    behavior: 'patrol',
    spawnChance: 0.03,
    rarity: 'uncommon',
    size: 'large',
    frameRate: 4,
    maxInstances: 1,
    timePreference: ['afternoon'],
  },
  {
    name: 'skeleton-warrior',
    frames: [
      '  ☠ \n [I]\n /|\\\n / \\ ',
      '  ☠ \n [I]\n /|\\\n \\ / ',
    ],
    speed: 12,
    direction: 'left',
    color: '#FFFFFF',
    behavior: 'shamble-slowly',
    spawnChance: 0.03,
    rarity: 'uncommon',
    size: 'large',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['night'],
  },
  {
    name: 'tiny-dragon',
    frames: [
      '  />_\n < ••>\n  \\_/ ',
      '  />_\n < ••>\n  \\_\\ ',
    ],
    speed: 30,
    direction: 'right',
    color: '#FF5555',
    behavior: 'fly-low',
    spawnChance: 0.04,
    rarity: 'uncommon',
    size: 'medium',
    frameRate: 6,
    maxInstances: 1,
    timePreference: ['morning', 'afternoon', 'evening'],
  },
  {
    name: 'fairy',
    frames: [
      ' ✦o✦ ',
      '✦ o ✦',
      ' ✦o✦ ',
      '  o  ',
    ],
    speed: 25,
    direction: 'random',
    color: '#FF55FF',
    behavior: 'flutter-sparkle',
    spawnChance: 0.03,
    rarity: 'uncommon',
    size: 'small',
    frameRate: 8,
    maxInstances: 2,
    timePreference: ['afternoon', 'evening'],
  },
  {
    name: 'spider',
    frames: [
      '/\\o/\\',
    ],
    speed: 20,
    direction: 'random',
    color: '#000000',
    behavior: 'crawl-walls',
    spawnChance: 0.02,
    rarity: 'uncommon',
    size: 'small',
    frameRate: 1,
    maxInstances: 1,
    timePreference: ['evening', 'night'],
  },
  {
    name: 'slime',
    frames: [
      ' ___ \n/• •\\\n\\_▬_/',
      ' ___ \n/- -\\\n\\_▬_/',
    ],
    speed: 15,
    direction: 'random',
    color: '#00AA00',
    behavior: 'blob-bounce',
    spawnChance: 0.03,
    rarity: 'uncommon',
    size: 'medium',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['morning', 'afternoon'],
  },

  // ===== RARE CREATURES (12% spawn rate) =====
  {
    name: 'dragon-large',
    frames: [
      '    />___\n   < •••• >\n  <   .   >\n   \\_____/ ',
      '    />___\n   < •••• >\n  <   .   >\n    \\___\\ ',
    ],
    speed: 40,
    direction: 'right',
    color: '#FF0000',
    behavior: 'fly-majestic',
    spawnChance: 0.015,
    rarity: 'rare',
    size: 'xlarge',
    frameRate: 4,
    maxInstances: 1,
    timePreference: ['afternoon', 'evening'],
  },
  {
    name: 'unicorn',
    frames: [
      '  ^_/\\\n ( o.o)\n  ]   [\n / \\/ \\ ',
      '  ^_/\\\n ( ^.^ )\n  ]   [\n / \\/ \\ ',
    ],
    speed: 35,
    direction: 'right',
    color: '#FFFFFF',
    behavior: 'gallop-graceful',
    spawnChance: 0.012,
    rarity: 'rare',
    size: 'large',
    frameRate: 5,
    maxInstances: 1,
    timePreference: ['morning', 'afternoon'],
  },
  {
    name: 'phoenix',
    frames: [
      '  ✦★✦\n \\|^|/\n  \\|/ ',
      '  ★✦★\n /|^|\\\n  /|\\ ',
    ],
    speed: 50,
    direction: 'right',
    color: '#FFAA00',
    behavior: 'soar',
    spawnChance: 0.010,
    rarity: 'rare',
    size: 'large',
    frameRate: 8,
    maxInstances: 1,
    timePreference: ['afternoon', 'evening'],
  },
  {
    name: 'demon',
    frames: [
      ' ▼ ▼ \n (♦♦)\n /|||\\\n / \\  ',
      ' ▼ ▼ \n (♦♦)\n /|||\\\n \\ /  ',
    ],
    speed: 20,
    direction: 'left',
    color: '#AA0000',
    behavior: 'menacing-walk',
    spawnChance: 0.008,
    rarity: 'rare',
    size: 'large',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['night'],
  },
  {
    name: 'mage',
    frames: [
      '  ⚡★⚡\n  /O\\\n  /|\\\n  / \\ ',
      '  ★⚡★\n  /O\\\n  /|\\\n  / \\ ',
    ],
    speed: 0,
    direction: 'random',
    color: '#5555FF',
    behavior: 'teleport',
    spawnChance: 0.006,
    rarity: 'rare',
    size: 'large',
    frameRate: 4,
    maxInstances: 1,
    timePreference: ['evening', 'night'],
  },

  // ===== EPIC CREATURES (3% spawn rate) =====
  {
    name: 'ancient-dragon',
    frames: [
      '     />_____\n    < •••••• >\n   <  ~~~~   >\n  <     .     >\n   \\_________/ ',
      '     />_____\n    < •••••• >\n   <  ~~~~   >\n  <     .     >\n    \\_______\\ ',
    ],
    speed: 45,
    direction: 'right',
    color: '#FFD700',
    behavior: 'fly-epic',
    spawnChance: 0.002,
    rarity: 'epic',
    size: 'xxlarge',
    frameRate: 3,
    maxInstances: 1,
    timePreference: ['afternoon'],
  },
  {
    name: 'reaper',
    frames: [
      '   ___\n  /   \\\n ( ☠ ☠ )\n  ||||||\n  /||||\\\n  / || \\ ',
      '   ___\n  /   \\\n ( ☠ ☠ )\n  ||||||\n  /||||\\\n  \\ || / ',
    ],
    speed: 18,
    direction: 'left',
    color: '#000000',
    behavior: 'glide-ominous',
    spawnChance: 0.001,
    rarity: 'epic',
    size: 'xxlarge',
    frameRate: 2,
    maxInstances: 1,
    timePreference: ['night'],
  },
  {
    name: 'king',
    frames: [
      '   ♔\n  /O\\\n [===]\n  /|\\\n  / \\ ',
      '   ♔\n  /O\\\n [===]\n  /|\\\n  \\ / ',
    ],
    speed: 12,
    direction: 'right',
    color: '#FFD700',
    behavior: 'royal-walk',
    spawnChance: 0.001,
    rarity: 'epic',
    size: 'xlarge',
    frameRate: 2,
    maxInstances: 1,
    timePreference: ['afternoon'],
  },
];

// ===== CGA COLOR PALETTE =====
export const CGA_COLORS = {
  black: '#000000',
  blue: '#0000AA',
  green: '#00AA00',
  cyan: '#00AAAA',
  red: '#AA0000',
  magenta: '#AA00AA',
  brown: '#AA5500',
  lightGray: '#AAAAAA',
  darkGray: '#555555',
  lightBlue: '#5555FF',
  lightGreen: '#55FF55',
  lightCyan: '#55FFFF',
  lightRed: '#FF5555',
  lightMagenta: '#FF55FF',
  yellow: '#FFFF55',
  white: '#FFFFFF',
  gold: '#FFD700',
} as const;

// ===== CREATURE BEHAVIOR PATTERNS =====
export interface BehaviorConfig {
  walkDistance: number;
  pauseDuration: number;
  directionChangeChance: number;
  bounceBounds: { x: number; y: number };
  edgePeekDuration: number;
  specialEffects?: string[];
}

export const BEHAVIOR_CONFIGS: Record<CreatureBehavior, BehaviorConfig> = {
  'walk-across-bottom': {
    walkDistance: 100,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'walk-across-top': {
    walkDistance: 100,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'walk-pause-walk': {
    walkDistance: 50,
    pauseDuration: 2000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'wander-with-stops': {
    walkDistance: 30,
    pauseDuration: 1000,
    directionChangeChance: 0.3,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-across-top': {
    walkDistance: 100,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'shamble-slowly': {
    walkDistance: 20,
    pauseDuration: 3000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'bounce-around': {
    walkDistance: 40,
    pauseDuration: 0,
    directionChangeChance: 0.2,
    bounceBounds: { x: 200, y: 100 },
    edgePeekDuration: 0,
  },
  'peek-from-edge': {
    walkDistance: 0,
    pauseDuration: 5000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 3000,
  },
  'march': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['military-step'],
  },
  'mystical-float': {
    walkDistance: 40,
    pauseDuration: 1000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['sparkle-trail'],
  },
  'gallop-graceful': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['rainbow-trail'],
  },
  'soar': {
    walkDistance: 120,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['flame-trail'],
  },
  'teleport': {
    walkDistance: 0,
    pauseDuration: 3000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['teleport-sparkles'],
  },
  'hop': {
    walkDistance: 50,
    pauseDuration: 0,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'scurry': {
    walkDistance: 30,
    pauseDuration: 0,
    directionChangeChance: 0.5,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'blob-bounce': {
    walkDistance: 40,
    pauseDuration: 0,
    directionChangeChance: 0.3,
    bounceBounds: { x: 100, y: 50 },
    edgePeekDuration: 0,
  },
  'flutter-sparkle': {
    walkDistance: 30,
    pauseDuration: 500,
    directionChangeChance: 0.4,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['sparkle-trail'],
  },
  'erratic-fly': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0.6,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'crawl': {
    walkDistance: 20,
    pauseDuration: 2000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'crawl-walls': {
    walkDistance: 40,
    pauseDuration: 1000,
    directionChangeChance: 0.3,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-low': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-majestic': {
    walkDistance: 150,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['fire-breath'],
  },
  'menacing-walk': {
    walkDistance: 50,
    pauseDuration: 1000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'patrol': {
    walkDistance: 40,
    pauseDuration: 500,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'float-wavy': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0.3,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'glide-ominous': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['scythe-glow'],
  },
  'royal-walk': {
    walkDistance: 30,
    pauseDuration: 2000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-epic': {
    walkDistance: 200,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['fire-breath', 'massive-size'],
  },
  'buzz-erratic': {
    walkDistance: 40,
    pauseDuration: 0,
    directionChangeChance: 0.8,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'perch-and-fly': {
    walkDistance: 100,
    pauseDuration: 3000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
};

// ===== TIME-BASED CREATURE FILTERING =====
export const TIME_CREATURE_FILTERS = {
  morning: ['pixel-cat', 'tiny-bird', 'small-dog', 'butterfly', 'snail', 'bunny', 'frog', 'bee', 'knight', 'archer', 'tiny-dragon', 'slime', 'dragon-large', 'unicorn', 'ancient-dragon', 'king'],
  afternoon: ['pixel-cat', 'tiny-bird', 'small-dog', 'butterfly', 'bunny', 'bee', 'knight', 'archer', 'tiny-dragon', 'fairy', 'slime', 'dragon-large', 'unicorn', 'phoenix', 'ancient-dragon', 'king'],
  evening: ['pixel-cat', 'small-dog', 'snail', 'frog', 'bat', 'ghost', 'wizard', 'tiny-dragon', 'fairy', 'spider', 'dragon-large', 'phoenix', 'demon', 'mage'],
  night: ['bat', 'mouse', 'owl', 'crow', 'ghost', 'wizard', 'skeleton-warrior', 'spider', 'demon', 'mage', 'reaper'],
} as const;