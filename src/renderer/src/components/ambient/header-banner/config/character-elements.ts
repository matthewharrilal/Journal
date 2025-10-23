// ============================================================================
// CHARACTER ELEMENTS LIBRARY
// ============================================================================

import type { CharacterElement, SVGRectSprite } from '../types';
import { BANNER_COLORS } from './banner-config';

/**
 * DRAGON SPRITE DEFINITIONS
 * 
 * Method: SVG rect-based pixel art
 * Size: 32x24px
 * Features: Flying dragon with wing animation
 */
export const DRAGON_SPRITES: Record<string, SVGRectSprite> = {
  flying: {
    width: 32,
    height: 24,
    viewBox: '0 0 32 24',
    rects: [
      // Body
      { x: 8, y: 12, width: 16, height: 8, fill: BANNER_COLORS.red },
      // Head
      { x: 4, y: 10, width: 8, height: 8, fill: BANNER_COLORS.red },
      // Eyes
      { x: 6, y: 12, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 8, y: 12, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Wings (up position)
      { x: 12, y: 4, width: 8, height: 8, fill: BANNER_COLORS.magenta },
      { x: 20, y: 4, width: 8, height: 8, fill: BANNER_COLORS.magenta },
      // Tail
      { x: 24, y: 14, width: 8, height: 4, fill: BANNER_COLORS.red },
      // Legs
      { x: 10, y: 20, width: 3, height: 4, fill: BANNER_COLORS.red },
      { x: 18, y: 20, width: 3, height: 4, fill: BANNER_COLORS.red },
    ],
  },
  
  flyingDown: {
    width: 32,
    height: 24,
    viewBox: '0 0 32 24',
    rects: [
      // Body
      { x: 8, y: 12, width: 16, height: 8, fill: BANNER_COLORS.red },
      // Head
      { x: 4, y: 10, width: 8, height: 8, fill: BANNER_COLORS.red },
      // Eyes
      { x: 6, y: 12, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 8, y: 12, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Wings (down position)
      { x: 12, y: 8, width: 8, height: 8, fill: BANNER_COLORS.magenta },
      { x: 20, y: 8, width: 8, height: 8, fill: BANNER_COLORS.magenta },
      // Tail
      { x: 24, y: 14, width: 8, height: 4, fill: BANNER_COLORS.red },
      // Legs
      { x: 10, y: 20, width: 3, height: 4, fill: BANNER_COLORS.red },
      { x: 18, y: 20, width: 3, height: 4, fill: BANNER_COLORS.red },
    ],
  },
};

/**
 * DRAGON ELEMENT
 */
export const DRAGON_ELEMENT: CharacterElement = {
  id: 'flying-dragon',
  type: 'character',
  name: 'Flying Dragon',
  layer: 'character',
  zIndex: 15,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 32,
    height: 24,
  },
  position: {
    x: -10, // Start off-screen
    y: 30, // Middle height
  },
  frames: [
    {
      id: 'wings-up',
      data: 'DRAGON_SPRITES.flying',
      duration: 400,
    },
    {
      id: 'wings-down',
      data: 'DRAGON_SPRITES.flyingDown',
      duration: 400,
    },
  ],
  animation: {
    type: 'loop',
    fps: 2.5,
    duration: 800,
  },
  colors: {
    primary: BANNER_COLORS.red,
    secondary: BANNER_COLORS.magenta,
    accent: BANNER_COLORS.yellow,
  },
  behavior: {
    type: 'fly-across',
    speed: 25, // Pixels per second
    direction: 'right',
    pathEdge: 'middle',
  },
  interactions: {
    onHover: 'hover-glow',
    onIdle: 'idle-breathe',
  },
  spawn: {
    chance: 0.1, // Rare
    maxConcurrent: 1,
    respawnDelay: 30000, // 30 seconds
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * KNIGHT SPRITE DEFINITIONS
 * 
 * Method: SVG with walking animation
 * Size: 16x24px
 * Features: Armor, sword, walking cycle
 */
export const KNIGHT_SPRITES: Record<string, SVGRectSprite> = {
  walk1: {
    width: 16,
    height: 24,
    viewBox: '0 0 16 24',
    rects: [
      // Helmet
      { x: 4, y: 0, width: 8, height: 6, fill: BANNER_COLORS.stone.medium },
      { x: 5, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black }, // Eye slit
      { x: 9, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Body/armor
      { x: 3, y: 6, width: 10, height: 12, fill: BANNER_COLORS.stone.dark },
      { x: 4, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow }, // Chest emblem
      { x: 10, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Arms
      { x: 1, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      { x: 12, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      // Legs (walking position 1)
      { x: 4, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      { x: 9, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      // Sword
      { x: 14, y: 6, width: 2, height: 12, fill: BANNER_COLORS.stone.light },
      { x: 15, y: 4, width: 1, height: 2, fill: BANNER_COLORS.yellow }, // Hilt
    ],
  },
  
  walk2: {
    width: 16,
    height: 24,
    viewBox: '0 0 16 24',
    rects: [
      // Helmet
      { x: 4, y: 0, width: 8, height: 6, fill: BANNER_COLORS.stone.medium },
      { x: 5, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 9, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Body/armor
      { x: 3, y: 6, width: 10, height: 12, fill: BANNER_COLORS.stone.dark },
      { x: 4, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 10, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Arms
      { x: 1, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      { x: 12, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      // Legs (walking position 2 - mid-step)
      { x: 3, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      { x: 10, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      // Sword
      { x: 14, y: 6, width: 2, height: 12, fill: BANNER_COLORS.stone.light },
      { x: 15, y: 4, width: 1, height: 2, fill: BANNER_COLORS.yellow },
    ],
  },
  
  walk3: {
    width: 16,
    height: 24,
    viewBox: '0 0 16 24',
    rects: [
      // Helmet
      { x: 4, y: 0, width: 8, height: 6, fill: BANNER_COLORS.stone.medium },
      { x: 5, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 9, y: 1, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Body/armor
      { x: 3, y: 6, width: 10, height: 12, fill: BANNER_COLORS.stone.dark },
      { x: 4, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 10, y: 7, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Arms
      { x: 1, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      { x: 12, y: 8, width: 3, height: 8, fill: BANNER_COLORS.stone.medium },
      // Legs (walking position 3 - opposite of 1)
      { x: 5, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      { x: 8, y: 18, width: 3, height: 6, fill: BANNER_COLORS.stone.dark },
      // Sword
      { x: 14, y: 6, width: 2, height: 12, fill: BANNER_COLORS.stone.light },
      { x: 15, y: 4, width: 1, height: 2, fill: BANNER_COLORS.yellow },
    ],
  },
};

/**
 * KNIGHT ELEMENT
 */
export const KNIGHT_ELEMENT: CharacterElement = {
  id: 'marching-knight',
  type: 'character',
  name: 'Marching Knight',
  layer: 'character',
  zIndex: 12,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 16,
    height: 24,
  },
  position: {
    x: -5, // Start off-screen
    y: 70, // Near bottom
  },
  frames: [
    {
      id: 'walk-1',
      data: 'KNIGHT_SPRITES.walk1',
      duration: 200,
    },
    {
      id: 'walk-2',
      data: 'KNIGHT_SPRITES.walk2',
      duration: 200,
    },
    {
      id: 'walk-3',
      data: 'KNIGHT_SPRITES.walk3',
      duration: 200,
    },
    {
      id: 'walk-2',
      data: 'KNIGHT_SPRITES.walk2',
      duration: 200,
    },
  ],
  animation: {
    type: 'loop',
    fps: 5,
    duration: 800,
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.yellow,
  },
  behavior: {
    type: 'walk-across',
    speed: 15,
    direction: 'right',
    pathEdge: 'bottom',
  },
  interactions: {
    onHover: 'salute',
    onIdle: 'idle-stand',
  },
  spawn: {
    chance: 0.15,
    maxConcurrent: 2,
    respawnDelay: 20000,
  },
  timePreference: ['morning', 'afternoon'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * WIZARD SPRITE DEFINITIONS
 * 
 * Method: SVG with floating animation
 * Size: 20x28px
 * Features: Robe, hat, staff, floating movement
 */
export const WIZARD_SPRITES: Record<string, SVGRectSprite> = {
  float1: {
    width: 20,
    height: 28,
    viewBox: '0 0 20 28',
    rects: [
      // Hat
      { x: 6, y: 0, width: 8, height: 6, fill: BANNER_COLORS.blue },
      { x: 7, y: 1, width: 6, height: 2, fill: BANNER_COLORS.lightBlue },
      // Head
      { x: 7, y: 6, width: 6, height: 6, fill: BANNER_COLORS.lightGray },
      { x: 8, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black }, // Eyes
      { x: 10, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 9, y: 9, width: 2, height: 1, fill: BANNER_COLORS.black }, // Nose
      { x: 8, y: 10, width: 4, height: 1, fill: BANNER_COLORS.black }, // Mouth
      // Beard
      { x: 6, y: 11, width: 8, height: 4, fill: BANNER_COLORS.white },
      // Robe
      { x: 4, y: 12, width: 12, height: 16, fill: BANNER_COLORS.blue },
      { x: 5, y: 13, width: 2, height: 2, fill: BANNER_COLORS.yellow }, // Stars
      { x: 8, y: 15, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 11, y: 17, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Arms
      { x: 2, y: 14, width: 3, height: 8, fill: BANNER_COLORS.lightGray },
      { x: 15, y: 14, width: 3, height: 8, fill: BANNER_COLORS.lightGray },
      // Staff
      { x: 18, y: 8, width: 2, height: 16, fill: BANNER_COLORS.brown },
      { x: 17, y: 6, width: 4, height: 2, fill: BANNER_COLORS.yellow }, // Crystal
      // Legs (floating)
      { x: 6, y: 24, width: 3, height: 4, fill: BANNER_COLORS.blue },
      { x: 11, y: 24, width: 3, height: 4, fill: BANNER_COLORS.blue },
    ],
  },
  
  float2: {
    width: 20,
    height: 28,
    viewBox: '0 0 20 28',
    rects: [
      // Hat
      { x: 6, y: -1, width: 8, height: 6, fill: BANNER_COLORS.blue },
      { x: 7, y: 0, width: 6, height: 2, fill: BANNER_COLORS.lightBlue },
      // Head
      { x: 7, y: 5, width: 6, height: 6, fill: BANNER_COLORS.lightGray },
      { x: 8, y: 6, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 10, y: 6, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 9, y: 8, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 8, y: 9, width: 4, height: 1, fill: BANNER_COLORS.black },
      // Beard
      { x: 6, y: 10, width: 8, height: 4, fill: BANNER_COLORS.white },
      // Robe
      { x: 4, y: 11, width: 12, height: 16, fill: BANNER_COLORS.blue },
      { x: 5, y: 12, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 8, y: 14, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 11, y: 16, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      // Arms
      { x: 2, y: 13, width: 3, height: 8, fill: BANNER_COLORS.lightGray },
      { x: 15, y: 13, width: 3, height: 8, fill: BANNER_COLORS.lightGray },
      // Staff
      { x: 18, y: 7, width: 2, height: 16, fill: BANNER_COLORS.brown },
      { x: 17, y: 5, width: 4, height: 2, fill: BANNER_COLORS.yellow },
      // Legs (floating higher)
      { x: 6, y: 23, width: 3, height: 4, fill: BANNER_COLORS.blue },
      { x: 11, y: 23, width: 3, height: 4, fill: BANNER_COLORS.blue },
    ],
  },
};

/**
 * WIZARD ELEMENT
 */
export const WIZARD_ELEMENT: CharacterElement = {
  id: 'floating-wizard',
  type: 'character',
  name: 'Floating Wizard',
  layer: 'character',
  zIndex: 14,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 20,
    height: 28,
  },
  position: {
    x: -5,
    y: 40, // Middle height
  },
  frames: [
    {
      id: 'float-1',
      data: 'WIZARD_SPRITES.float1',
      duration: 1000,
    },
    {
      id: 'float-2',
      data: 'WIZARD_SPRITES.float2',
      duration: 1000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 1,
    duration: 2000,
  },
  colors: {
    primary: BANNER_COLORS.blue,
    secondary: BANNER_COLORS.lightBlue,
    accent: BANNER_COLORS.yellow,
  },
  behavior: {
    type: 'fly-across',
    speed: 20,
    direction: 'right',
    pathEdge: 'middle',
  },
  interactions: {
    onHover: 'sparkle',
    onIdle: 'idle-float',
  },
  spawn: {
    chance: 0.08,
    maxConcurrent: 1,
    respawnDelay: 45000,
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * BIRD SPRITE DEFINITIONS
 * 
 * Method: SVG with wing flapping
 * Size: 12x8px
 * Features: Simple bird with wing animation
 */
export const BIRD_SPRITES: Record<string, SVGRectSprite> = {
  wingsUp: {
    width: 12,
    height: 8,
    viewBox: '0 0 12 8',
    rects: [
      // Body
      { x: 4, y: 2, width: 4, height: 4, fill: BANNER_COLORS.brown },
      // Head
      { x: 2, y: 1, width: 3, height: 3, fill: BANNER_COLORS.brown },
      // Beak
      { x: 1, y: 2, width: 1, height: 1, fill: BANNER_COLORS.yellow },
      // Wings (up)
      { x: 0, y: 0, width: 4, height: 2, fill: BANNER_COLORS.darkGray },
      { x: 8, y: 0, width: 4, height: 2, fill: BANNER_COLORS.darkGray },
      // Tail
      { x: 8, y: 4, width: 3, height: 2, fill: BANNER_COLORS.brown },
    ],
  },
  
  wingsDown: {
    width: 12,
    height: 8,
    viewBox: '0 0 12 8',
    rects: [
      // Body
      { x: 4, y: 2, width: 4, height: 4, fill: BANNER_COLORS.brown },
      // Head
      { x: 2, y: 1, width: 3, height: 3, fill: BANNER_COLORS.brown },
      // Beak
      { x: 1, y: 2, width: 1, height: 1, fill: BANNER_COLORS.yellow },
      // Wings (down)
      { x: 0, y: 2, width: 4, height: 2, fill: BANNER_COLORS.darkGray },
      { x: 8, y: 2, width: 4, height: 2, fill: BANNER_COLORS.darkGray },
      // Tail
      { x: 8, y: 4, width: 3, height: 2, fill: BANNER_COLORS.brown },
    ],
  },
};

/**
 * BIRD ELEMENT
 */
export const BIRD_ELEMENT: CharacterElement = {
  id: 'flying-bird',
  type: 'character',
  name: 'Flying Bird',
  layer: 'character',
  zIndex: 10,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 12,
    height: 8,
  },
  position: {
    x: -5,
    y: 25, // Upper area
  },
  frames: [
    {
      id: 'wings-up',
      data: 'BIRD_SPRITES.wingsUp',
      duration: 150,
    },
    {
      id: 'wings-down',
      data: 'BIRD_SPRITES.wingsDown',
      duration: 150,
    },
  ],
  animation: {
    type: 'loop',
    fps: 6.7,
    duration: 300,
  },
  colors: {
    primary: BANNER_COLORS.brown,
    secondary: BANNER_COLORS.darkGray,
    accent: BANNER_COLORS.yellow,
  },
  behavior: {
    type: 'fly-across',
    speed: 30,
    direction: 'right',
    pathEdge: 'top',
  },
  interactions: {
    onHover: 'chirp',
  },
  spawn: {
    chance: 0.3,
    maxConcurrent: 3,
    respawnDelay: 8000,
  },
  timePreference: ['morning', 'afternoon'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * CAT SPRITE DEFINITIONS
 * 
 * Method: SVG with walking animation
 * Size: 16x12px
 * Features: Cute pixel cat with tail animation
 */
export const CAT_SPRITES: Record<string, SVGRectSprite> = {
  walk1: {
    width: 16,
    height: 12,
    viewBox: '0 0 16 12',
    rects: [
      // Head
      { x: 4, y: 0, width: 8, height: 6, fill: BANNER_COLORS.brown },
      // Ears
      { x: 3, y: 0, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 11, y: 0, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Eyes
      { x: 5, y: 2, width: 1, height: 1, fill: BANNER_COLORS.black },
      { x: 10, y: 2, width: 1, height: 1, fill: BANNER_COLORS.black },
      // Nose
      { x: 7, y: 3, width: 2, height: 1, fill: BANNER_COLORS.black },
      // Mouth
      { x: 6, y: 4, width: 1, height: 1, fill: BANNER_COLORS.black },
      { x: 9, y: 4, width: 1, height: 1, fill: BANNER_COLORS.black },
      // Body
      { x: 2, y: 6, width: 12, height: 4, fill: BANNER_COLORS.brown },
      // Legs (walking position 1)
      { x: 3, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 7, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 11, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Tail
      { x: 14, y: 7, width: 2, height: 3, fill: BANNER_COLORS.brown },
    ],
  },
  
  walk2: {
    width: 16,
    height: 12,
    viewBox: '0 0 16 12',
    rects: [
      // Head
      { x: 4, y: 0, width: 8, height: 6, fill: BANNER_COLORS.brown },
      // Ears
      { x: 3, y: 0, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 11, y: 0, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Eyes
      { x: 5, y: 2, width: 1, height: 1, fill: BANNER_COLORS.black },
      { x: 10, y: 2, width: 1, height: 1, fill: BANNER_COLORS.black },
      // Nose
      { x: 7, y: 3, width: 2, height: 1, fill: BANNER_COLORS.black },
      // Mouth
      { x: 6, y: 4, width: 1, height: 1, fill: BANNER_COLORS.black },
      { x: 9, y: 4, width: 1, height: 1, fill: BANNER_COLORS.black },
      // Body
      { x: 2, y: 6, width: 12, height: 4, fill: BANNER_COLORS.brown },
      // Legs (walking position 2)
      { x: 2, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 6, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      { x: 10, y: 10, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Tail (swaying)
      { x: 13, y: 6, width: 3, height: 4, fill: BANNER_COLORS.brown },
    ],
  },
};

/**
 * CAT ELEMENT
 */
export const CAT_ELEMENT: CharacterElement = {
  id: 'walking-cat',
  type: 'character',
  name: 'Walking Cat',
  layer: 'character',
  zIndex: 11,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 16,
    height: 12,
  },
  position: {
    x: -5,
    y: 80, // Near bottom
  },
  frames: [
    {
      id: 'walk-1',
      data: 'CAT_SPRITES.walk1',
      duration: 200,
    },
    {
      id: 'walk-2',
      data: 'CAT_SPRITES.walk2',
      duration: 200,
    },
  ],
  animation: {
    type: 'loop',
    fps: 5,
    duration: 400,
  },
  colors: {
    primary: BANNER_COLORS.brown,
    secondary: BANNER_COLORS.black,
    accent: BANNER_COLORS.yellow,
  },
  behavior: {
    type: 'walk-across',
    speed: 12,
    direction: 'right',
    pathEdge: 'bottom',
  },
  interactions: {
    onHover: 'meow',
    onIdle: 'idle-sit',
  },
  spawn: {
    chance: 0.2,
    maxConcurrent: 2,
    respawnDelay: 15000,
  },
  timePreference: ['morning', 'afternoon', 'evening'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * GHOST SPRITE
 */
export const GHOST_SPRITES: SVGRectSprite = {
  width: 24,
  height: 32,
  viewBox: '0 0 24 32',
  rects: [
    // Ghost body (frame 1)
    { x: 6, y: 4, width: 12, height: 4, fill: BANNER_COLORS.white }, // Top
    { x: 4, y: 8, width: 16, height: 16, fill: BANNER_COLORS.white }, // Body
    { x: 4, y: 24, width: 4, height: 4, fill: BANNER_COLORS.white }, // Left wave
    { x: 10, y: 24, width: 4, height: 4, fill: BANNER_COLORS.white }, // Center wave
    { x: 16, y: 24, width: 4, height: 4, fill: BANNER_COLORS.white }, // Right wave
    // Eyes
    { x: 8, y: 12, width: 3, height: 3, fill: BANNER_COLORS.black },
    { x: 13, y: 12, width: 3, height: 3, fill: BANNER_COLORS.black },
    // Mouth
    { x: 10, y: 18, width: 4, height: 2, fill: BANNER_COLORS.black },
  ],
};

/**
 * GHOST ELEMENT
 */
export const GHOST_ELEMENT: CharacterElement = {
  id: 'floating-ghost',
  type: 'character',
  name: 'Floating Ghost',
  layer: 'character',
  zIndex: 15,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 24,
    height: 32,
  },
  position: {
    x: 0,
    y: 30,
  },
  frames: [
    {
      id: 'ghost-float-1',
      data: 'ghost-sprite-1',
      duration: 500,
    },
    {
      id: 'ghost-float-2',
      data: 'ghost-sprite-2',
      duration: 500,
    },
  ],
  animation: {
    type: 'loop',
    fps: 2,
    duration: 1000,
  },
  colors: {
    primary: BANNER_COLORS.white,
    secondary: BANNER_COLORS.black,
  },
  behavior: {
    type: 'fly-across',
    speed: 20,
    direction: 'right',
    pathEdge: 'middle',
  },
  spawn: {
    chance: 0.3,
    maxConcurrent: 2,
    respawnDelay: 15000,
  },
  timePreference: ['evening', 'night'],
};

/**
 * MERCHANT SPRITE
 */
export const MERCHANT_SPRITES: SVGRectSprite = {
  width: 32,
  height: 32,
  viewBox: '0 0 32 32',
  rects: [
    // Cart
    { x: 12, y: 20, width: 16, height: 8, fill: BANNER_COLORS.brown },
    { x: 14, y: 16, width: 12, height: 4, fill: BANNER_COLORS.brown }, // Cart top
    { x: 16, y: 28, width: 4, height: 2, fill: BANNER_COLORS.darkGray }, // Left wheel
    { x: 24, y: 28, width: 4, height: 2, fill: BANNER_COLORS.darkGray }, // Right wheel
    // Merchant
    { x: 4, y: 12, width: 8, height: 4, fill: BANNER_COLORS.brown }, // Hat
    { x: 6, y: 16, width: 4, height: 2, fill: BANNER_COLORS.lightGray }, // Face
    { x: 4, y: 18, width: 8, height: 8, fill: BANNER_COLORS.blue }, // Body
    { x: 5, y: 26, width: 2, height: 4, fill: BANNER_COLORS.brown }, // Left leg
    { x: 9, y: 26, width: 2, height: 4, fill: BANNER_COLORS.brown }, // Right leg
  ],
};

/**
 * MERCHANT ELEMENT
 */
export const MERCHANT_ELEMENT: CharacterElement = {
  id: 'traveling-merchant',
  type: 'character',
  name: 'Traveling Merchant',
  layer: 'character',
  zIndex: 14,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 32,
    height: 32,
  },
  position: {
    x: 0,
    y: 60,
  },
  frames: [
    {
      id: 'merchant-walk-1',
      data: 'merchant-sprite-1',
      duration: 250,
    },
    {
      id: 'merchant-walk-2',
      data: 'merchant-sprite-2',
      duration: 250,
    },
  ],
  animation: {
    type: 'loop',
    fps: 4,
    duration: 500,
  },
  colors: {
    primary: BANNER_COLORS.brown,
    secondary: BANNER_COLORS.blue,
  },
  behavior: {
    type: 'walk-across',
    speed: 15,
    direction: 'right',
    pathEdge: 'bottom',
  },
  spawn: {
    chance: 0.2,
    maxConcurrent: 1,
    respawnDelay: 30000,
  },
  timePreference: ['morning', 'afternoon'],
};

/**
 * BARD SPRITE
 */
export const BARD_SPRITES: SVGRectSprite = {
  width: 24,
  height: 32,
  viewBox: '0 0 24 32',
  rects: [
    // Hat
    { x: 8, y: 4, width: 8, height: 4, fill: BANNER_COLORS.red },
    { x: 10, y: 2, width: 4, height: 2, fill: BANNER_COLORS.red }, // Feather
    // Head
    { x: 9, y: 8, width: 6, height: 4, fill: BANNER_COLORS.lightGray },
    // Body
    { x: 7, y: 12, width: 10, height: 12, fill: BANNER_COLORS.green },
    // Lute
    { x: 14, y: 14, width: 6, height: 8, fill: BANNER_COLORS.brown },
    { x: 16, y: 16, width: 2, height: 4, fill: BANNER_COLORS.yellow }, // Strings
    // Legs
    { x: 9, y: 24, width: 3, height: 6, fill: BANNER_COLORS.brown },
    { x: 12, y: 24, width: 3, height: 6, fill: BANNER_COLORS.brown },
  ],
};

/**
 * BARD ELEMENT
 */
export const BARD_ELEMENT: CharacterElement = {
  id: 'wandering-bard',
  type: 'character',
  name: 'Wandering Bard',
  layer: 'character',
  zIndex: 13,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 24,
    height: 32,
  },
  position: {
    x: 0,
    y: 60,
  },
  frames: [
    {
      id: 'bard-play-1',
      data: 'bard-sprite-1',
      duration: 400,
    },
    {
      id: 'bard-play-2',
      data: 'bard-sprite-2',
      duration: 400,
    },
  ],
  animation: {
    type: 'loop',
    fps: 2.5,
    duration: 800,
  },
  colors: {
    primary: BANNER_COLORS.green,
    secondary: BANNER_COLORS.brown,
    accent: BANNER_COLORS.red,
  },
  behavior: {
    type: 'walk-across',
    speed: 12,
    direction: 'right',
    pathEdge: 'bottom',
  },
  interactions: {
    onHover: 'play-music-animation',
  },
  spawn: {
    chance: 0.15,
    maxConcurrent: 1,
    respawnDelay: 45000,
  },
  timePreference: ['afternoon', 'evening'],
};

/**
 * Export all character elements
 */
export const ALL_CHARACTER_ELEMENTS: CharacterElement[] = [
  DRAGON_ELEMENT,
  KNIGHT_ELEMENT,
  WIZARD_ELEMENT,
  BIRD_ELEMENT,
  CAT_ELEMENT,
  GHOST_ELEMENT,
  MERCHANT_ELEMENT,
  BARD_ELEMENT,
];
