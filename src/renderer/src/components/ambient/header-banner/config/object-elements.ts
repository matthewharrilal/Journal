// ============================================================================
// OBJECT ELEMENTS LIBRARY
// ============================================================================

import type { ObjectElement, SVGRectSprite } from '../types';
import { BANNER_COLORS } from './banner-config';

/**
 * LANTERN SPRITE DEFINITIONS
 * 
 * Method: SVG with flickering flame
 * Size: 12x16px
 * Features: Metal frame, glass, animated flame
 */
export const LANTERN_SPRITES: Record<string, SVGRectSprite> = {
  frame: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Metal frame
      { x: 0, y: 2, width: 12, height: 12, fill: BANNER_COLORS.stone.dark },
      // Glass panels
      { x: 1, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 4, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 7, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 10, y: 3, width: 1, height: 10, fill: BANNER_COLORS.lightGray },
      // Top handle
      { x: 5, y: 0, width: 2, height: 2, fill: BANNER_COLORS.stone.medium },
      // Bottom base
      { x: 2, y: 15, width: 8, height: 1, fill: BANNER_COLORS.stone.medium },
    ],
  },
  
  flame1: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Frame (same as above)
      { x: 0, y: 2, width: 12, height: 12, fill: BANNER_COLORS.stone.dark },
      { x: 1, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 4, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 7, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 10, y: 3, width: 1, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 5, y: 0, width: 2, height: 2, fill: BANNER_COLORS.stone.medium },
      { x: 2, y: 15, width: 8, height: 1, fill: BANNER_COLORS.stone.medium },
      // Flame (bright)
      { x: 5, y: 4, width: 2, height: 6, fill: BANNER_COLORS.yellow },
      { x: 4, y: 5, width: 4, height: 4, fill: BANNER_COLORS.red },
    ],
  },
  
  flame2: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Frame (same as above)
      { x: 0, y: 2, width: 12, height: 12, fill: BANNER_COLORS.stone.dark },
      { x: 1, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 4, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 7, y: 3, width: 2, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 10, y: 3, width: 1, height: 10, fill: BANNER_COLORS.lightGray },
      { x: 5, y: 0, width: 2, height: 2, fill: BANNER_COLORS.stone.medium },
      { x: 2, y: 15, width: 8, height: 1, fill: BANNER_COLORS.stone.medium },
      // Flame (dim)
      { x: 5, y: 5, width: 2, height: 4, fill: BANNER_COLORS.yellow },
      { x: 4, y: 6, width: 4, height: 2, fill: BANNER_COLORS.red },
    ],
  },
};

/**
 * LANTERN ELEMENT
 */
export const LANTERN_ELEMENT: ObjectElement = {
  id: 'hanging-lantern',
  type: 'object',
  name: 'Hanging Lantern',
  layer: 'foreground',
  zIndex: 35,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 12,
    height: 16,
  },
  position: {
    x: 85, // Right side
    y: 20, // Upper area
  },
  frames: [
    {
      id: 'flame-bright',
      data: 'LANTERN_SPRITES.flame1',
      duration: 800,
    },
    {
      id: 'flame-dim',
      data: 'LANTERN_SPRITES.flame2',
      duration: 1200,
    },
  ],
  animation: {
    type: 'loop',
    fps: 1.25,
    duration: 2000,
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.yellow,
    accent: BANNER_COLORS.red,
  },
  physics: {
    gravity: false,
    sway: true,
    swayAmplitude: 3,
    swayFrequency: 2,
  },
  spawn: {
    chance: 0.8,
    maxConcurrent: 2,
    respawnDelay: 0,
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * FLAG SPRITE DEFINITIONS
 * 
 * Method: SVG with wind animation
 * Size: 16x12px
 * Features: Medieval flag with wind effect
 */
export const FLAG_SPRITES: Record<string, SVGRectSprite> = {
  wave1: {
    width: 16,
    height: 12,
    viewBox: '0 0 16 12',
    rects: [
      // Flag pole
      { x: 0, y: 0, width: 2, height: 12, fill: BANNER_COLORS.brown },
      // Flag (straight)
      { x: 2, y: 2, width: 12, height: 8, fill: BANNER_COLORS.red },
      // Cross pattern
      { x: 6, y: 4, width: 4, height: 2, fill: BANNER_COLORS.white },
      { x: 7, y: 3, width: 2, height: 6, fill: BANNER_COLORS.white },
    ],
  },
  
  wave2: {
    width: 16,
    height: 12,
    viewBox: '0 0 16 12',
    rects: [
      // Flag pole
      { x: 0, y: 0, width: 2, height: 12, fill: BANNER_COLORS.brown },
      // Flag (waving)
      { x: 2, y: 1, width: 12, height: 8, fill: BANNER_COLORS.red },
      // Cross pattern (slightly shifted)
      { x: 5, y: 3, width: 4, height: 2, fill: BANNER_COLORS.white },
      { x: 6, y: 2, width: 2, height: 6, fill: BANNER_COLORS.white },
    ],
  },
  
  wave3: {
    width: 16,
    height: 12,
    viewBox: '0 0 16 12',
    rects: [
      // Flag pole
      { x: 0, y: 0, width: 2, height: 12, fill: BANNER_COLORS.brown },
      // Flag (more waving)
      { x: 2, y: 3, width: 12, height: 8, fill: BANNER_COLORS.red },
      // Cross pattern (more shifted)
      { x: 4, y: 5, width: 4, height: 2, fill: BANNER_COLORS.white },
      { x: 5, y: 4, width: 2, height: 6, fill: BANNER_COLORS.white },
    ],
  },
};

/**
 * FLAG ELEMENT
 */
export const FLAG_ELEMENT: ObjectElement = {
  id: 'castle-flag',
  type: 'object',
  name: 'Castle Flag',
  layer: 'foreground',
  zIndex: 32,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 16,
    height: 12,
  },
  position: {
    x: 45, // Castle area
    y: 5, // Top of castle
  },
  frames: [
    {
      id: 'wave-1',
      data: 'FLAG_SPRITES.wave1',
      duration: 300,
    },
    {
      id: 'wave-2',
      data: 'FLAG_SPRITES.wave2',
      duration: 300,
    },
    {
      id: 'wave-3',
      data: 'FLAG_SPRITES.wave3',
      duration: 300,
    },
    {
      id: 'wave-2',
      data: 'FLAG_SPRITES.wave2',
      duration: 300,
    },
  ],
  animation: {
    type: 'loop',
    fps: 3.33,
    duration: 1200,
  },
  colors: {
    primary: BANNER_COLORS.red,
    secondary: BANNER_COLORS.white,
    accent: BANNER_COLORS.brown,
  },
  physics: {
    gravity: false,
    sway: true,
    swayAmplitude: 5,
    swayFrequency: 1.5,
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * CANDLE SPRITE DEFINITIONS
 * 
 * Method: SVG with flickering flame
 * Size: 8x12px
 * Features: Wax candle with animated flame
 */
export const CANDLE_SPRITES: Record<string, SVGRectSprite> = {
  flame1: {
    width: 8,
    height: 12,
    viewBox: '0 0 8 12',
    rects: [
      // Candle base
      { x: 2, y: 4, width: 4, height: 8, fill: BANNER_COLORS.white },
      // Wick
      { x: 3, y: 2, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Flame (bright)
      { x: 3, y: 0, width: 2, height: 4, fill: BANNER_COLORS.yellow },
      { x: 2, y: 1, width: 4, height: 2, fill: BANNER_COLORS.red },
    ],
  },
  
  flame2: {
    width: 8,
    height: 12,
    viewBox: '0 0 8 12',
    rects: [
      // Candle base
      { x: 2, y: 4, width: 4, height: 8, fill: BANNER_COLORS.white },
      // Wick
      { x: 3, y: 2, width: 2, height: 2, fill: BANNER_COLORS.brown },
      // Flame (dim)
      { x: 3, y: 1, width: 2, height: 3, fill: BANNER_COLORS.yellow },
      { x: 2, y: 2, width: 4, height: 1, fill: BANNER_COLORS.red },
    ],
  },
};

/**
 * CANDLE ELEMENT
 */
export const CANDLE_ELEMENT: ObjectElement = {
  id: 'window-candle',
  type: 'object',
  name: 'Window Candle',
  layer: 'foreground',
  zIndex: 30,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 8,
    height: 12,
  },
  position: {
    x: 30, // Castle window area
    y: 45, // Window level
  },
  frames: [
    {
      id: 'flame-bright',
      data: 'CANDLE_SPRITES.flame1',
      duration: 600,
    },
    {
      id: 'flame-dim',
      data: 'CANDLE_SPRITES.flame2',
      duration: 900,
    },
  ],
  animation: {
    type: 'loop',
    fps: 1.67,
    duration: 1500,
  },
  colors: {
    primary: BANNER_COLORS.white,
    secondary: BANNER_COLORS.yellow,
    accent: BANNER_COLORS.red,
  },
  physics: {
    gravity: false,
    sway: false,
  },
  spawn: {
    chance: 0.9,
    maxConcurrent: 3,
    respawnDelay: 0,
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * HOURGLASS SPRITE DEFINITIONS
 * 
 * Method: SVG with sand animation
 * Size: 12x16px
 * Features: Glass hourglass with falling sand
 */
export const HOURGLASS_SPRITES: Record<string, SVGRectSprite> = {
  full: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Top chamber (full)
      { x: 2, y: 0, width: 8, height: 6, fill: BANNER_COLORS.yellow },
      // Glass frame
      { x: 1, y: 0, width: 10, height: 16, fill: BANNER_COLORS.lightGray },
      // Center constriction
      { x: 4, y: 7, width: 4, height: 2, fill: BANNER_COLORS.stone.medium },
      // Bottom chamber (empty)
      { x: 2, y: 10, width: 8, height: 6, fill: BANNER_COLORS.white },
      // Base
      { x: 0, y: 15, width: 12, height: 1, fill: BANNER_COLORS.stone.dark },
    ],
  },
  
  half: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Top chamber (half full)
      { x: 2, y: 2, width: 8, height: 4, fill: BANNER_COLORS.yellow },
      // Glass frame
      { x: 1, y: 0, width: 10, height: 16, fill: BANNER_COLORS.lightGray },
      // Center constriction
      { x: 4, y: 7, width: 4, height: 2, fill: BANNER_COLORS.stone.medium },
      // Bottom chamber (half full)
      { x: 2, y: 10, width: 8, height: 4, fill: BANNER_COLORS.yellow },
      // Base
      { x: 0, y: 15, width: 12, height: 1, fill: BANNER_COLORS.stone.dark },
    ],
  },
  
  empty: {
    width: 12,
    height: 16,
    viewBox: '0 0 12 16',
    rects: [
      // Top chamber (empty)
      { x: 2, y: 0, width: 8, height: 6, fill: BANNER_COLORS.white },
      // Glass frame
      { x: 1, y: 0, width: 10, height: 16, fill: BANNER_COLORS.lightGray },
      // Center constriction
      { x: 4, y: 7, width: 4, height: 2, fill: BANNER_COLORS.stone.medium },
      // Bottom chamber (full)
      { x: 2, y: 10, width: 8, height: 6, fill: BANNER_COLORS.yellow },
      // Base
      { x: 0, y: 15, width: 12, height: 1, fill: BANNER_COLORS.stone.dark },
    ],
  },
};

/**
 * HOURGLASS ELEMENT
 */
export const HOURGLASS_ELEMENT: ObjectElement = {
  id: 'time-hourglass',
  type: 'object',
  name: 'Time Hourglass',
  layer: 'foreground',
  zIndex: 28,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 12,
    height: 16,
  },
  position: {
    x: 10, // Left side
    y: 30, // Middle area
  },
  frames: [
    {
      id: 'full',
      data: 'HOURGLASS_SPRITES.full',
      duration: 2000,
    },
    {
      id: 'half',
      data: 'HOURGLASS_SPRITES.half',
      duration: 2000,
    },
    {
      id: 'empty',
      data: 'HOURGLASS_SPRITES.empty',
      duration: 2000,
    },
    {
      id: 'half',
      data: 'HOURGLASS_SPRITES.half',
      duration: 2000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 0.5,
    duration: 8000,
  },
  colors: {
    primary: BANNER_COLORS.yellow,
    secondary: BANNER_COLORS.lightGray,
    accent: BANNER_COLORS.stone.dark,
  },
  physics: {
    gravity: false,
    sway: false,
  },
  spawn: {
    chance: 0.6,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * COMPASS SPRITE DEFINITIONS
 * 
 * Method: SVG with rotating needle
 * Size: 16x16px
 * Features: Compass with animated needle
 */
export const COMPASS_SPRITES: Record<string, SVGRectSprite> = {
  north: {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    rects: [
      // Outer ring
      { x: 0, y: 0, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      { x: 2, y: 2, width: 12, height: 12, fill: BANNER_COLORS.white },
      // Cardinal directions
      { x: 7, y: 1, width: 2, height: 2, fill: BANNER_COLORS.red }, // N
      { x: 1, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black }, // W
      { x: 13, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black }, // E
      { x: 7, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black }, // S
      // Needle (pointing north)
      { x: 7, y: 4, width: 2, height: 8, fill: BANNER_COLORS.red },
      // Center dot
      { x: 7, y: 7, width: 2, height: 2, fill: BANNER_COLORS.stone.dark },
    ],
  },
  
  northeast: {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    rects: [
      // Outer ring
      { x: 0, y: 0, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      { x: 2, y: 2, width: 12, height: 12, fill: BANNER_COLORS.white },
      // Cardinal directions
      { x: 7, y: 1, width: 2, height: 2, fill: BANNER_COLORS.red },
      { x: 1, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 13, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 7, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Needle (pointing northeast)
      { x: 8, y: 4, width: 6, height: 2, fill: BANNER_COLORS.red },
      { x: 4, y: 8, width: 2, height: 6, fill: BANNER_COLORS.red },
      // Center dot
      { x: 7, y: 7, width: 2, height: 2, fill: BANNER_COLORS.stone.dark },
    ],
  },
  
  east: {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    rects: [
      // Outer ring
      { x: 0, y: 0, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      { x: 2, y: 2, width: 12, height: 12, fill: BANNER_COLORS.white },
      // Cardinal directions
      { x: 7, y: 1, width: 2, height: 2, fill: BANNER_COLORS.red },
      { x: 1, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 13, y: 7, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 7, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Needle (pointing east)
      { x: 4, y: 7, width: 8, height: 2, fill: BANNER_COLORS.red },
      // Center dot
      { x: 7, y: 7, width: 2, height: 2, fill: BANNER_COLORS.stone.dark },
    ],
  },
};

/**
 * COMPASS ELEMENT
 */
export const COMPASS_ELEMENT: ObjectElement = {
  id: 'navigation-compass',
  type: 'object',
  name: 'Navigation Compass',
  layer: 'foreground',
  zIndex: 26,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 16,
    height: 16,
  },
  position: {
    x: 75, // Right side
    y: 50, // Middle area
  },
  frames: [
    {
      id: 'north',
      data: 'COMPASS_SPRITES.north',
      duration: 1000,
    },
    {
      id: 'northeast',
      data: 'COMPASS_SPRITES.northeast',
      duration: 1000,
    },
    {
      id: 'east',
      data: 'COMPASS_SPRITES.east',
      duration: 1000,
    },
    {
      id: 'northeast',
      data: 'COMPASS_SPRITES.northeast',
      duration: 1000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 1,
    duration: 4000,
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.white,
    accent: BANNER_COLORS.red,
  },
  physics: {
    gravity: false,
    sway: false,
  },
  spawn: {
    chance: 0.4,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * SCROLL SPRITE DEFINITIONS
 * 
 * Method: SVG with unrolling animation
 * Size: 20x16px
 * Features: Parchment scroll with text
 */
export const SCROLL_SPRITES: Record<string, SVGRectSprite> = {
  closed: {
    width: 20,
    height: 16,
    viewBox: '0 0 20 16',
    rects: [
      // Scroll body (rolled)
      { x: 4, y: 4, width: 12, height: 8, fill: BANNER_COLORS.white },
      // Scroll edges
      { x: 2, y: 2, width: 16, height: 12, fill: BANNER_COLORS.brown },
      // Rolled ends
      { x: 0, y: 6, width: 4, height: 4, fill: BANNER_COLORS.brown },
      { x: 16, y: 6, width: 4, height: 4, fill: BANNER_COLORS.brown },
    ],
  },
  
  open: {
    width: 20,
    height: 16,
    viewBox: '0 0 20 16',
    rects: [
      // Scroll body (open)
      { x: 2, y: 2, width: 16, height: 12, fill: BANNER_COLORS.white },
      // Scroll edges
      { x: 0, y: 0, width: 20, height: 16, fill: BANNER_COLORS.brown },
      // Text lines
      { x: 4, y: 4, width: 12, height: 1, fill: BANNER_COLORS.black },
      { x: 4, y: 6, width: 10, height: 1, fill: BANNER_COLORS.black },
      { x: 4, y: 8, width: 12, height: 1, fill: BANNER_COLORS.black },
      { x: 4, y: 10, width: 8, height: 1, fill: BANNER_COLORS.black },
    ],
  },
};

/**
 * SCROLL ELEMENT
 */
export const SCROLL_ELEMENT: ObjectElement = {
  id: 'ancient-scroll',
  type: 'object',
  name: 'Ancient Scroll',
  layer: 'foreground',
  zIndex: 24,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 20,
    height: 16,
  },
  position: {
    x: 60, // Castle area
    y: 60, // Lower area
  },
  frames: [
    {
      id: 'closed',
      data: 'SCROLL_SPRITES.closed',
      duration: 2000,
    },
    {
      id: 'open',
      data: 'SCROLL_SPRITES.open',
      duration: 3000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 0.4,
    duration: 5000,
  },
  colors: {
    primary: BANNER_COLORS.white,
    secondary: BANNER_COLORS.brown,
    accent: BANNER_COLORS.black,
  },
  physics: {
    gravity: false,
    sway: false,
  },
  spawn: {
    chance: 0.3,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * Export all object elements
 */
export const ALL_OBJECT_ELEMENTS: ObjectElement[] = [
  LANTERN_ELEMENT,
  FLAG_ELEMENT,
  CANDLE_ELEMENT,
  HOURGLASS_ELEMENT,
  COMPASS_ELEMENT,
  SCROLL_ELEMENT,
];
