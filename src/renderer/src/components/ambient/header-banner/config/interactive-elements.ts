// ============================================================================
// INTERACTIVE ELEMENTS LIBRARY
// ============================================================================

import type { InteractiveElement, SVGRectSprite } from '../types';
import { BANNER_COLORS } from './banner-config';

/**
 * CLOCK TOWER SPRITE DEFINITIONS
 * 
 * Method: SVG with animated hands
 * Size: 24x32px
 * Features: Tower with clock face and moving hands
 */
export const CLOCK_TOWER_SPRITES: Record<string, SVGRectSprite> = {
  hour1: {
    width: 24,
    height: 32,
    viewBox: '0 0 24 32',
    rects: [
      // Tower base
      { x: 4, y: 16, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      // Tower top
      { x: 6, y: 8, width: 12, height: 8, fill: BANNER_COLORS.stone.medium },
      // Clock face
      { x: 8, y: 10, width: 8, height: 8, fill: BANNER_COLORS.white },
      // Clock border
      { x: 7, y: 9, width: 10, height: 10, fill: BANNER_COLORS.stone.dark },
      // Hour markers
      { x: 11, y: 9, width: 2, height: 1, fill: BANNER_COLORS.black }, // 12
      { x: 15, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black }, // 3
      { x: 11, y: 17, width: 2, height: 1, fill: BANNER_COLORS.black }, // 6
      { x: 8, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black }, // 9
      // Hour hand (pointing to 1)
      { x: 12, y: 12, width: 1, height: 3, fill: BANNER_COLORS.black },
      // Minute hand
      { x: 12, y: 12, width: 1, height: 2, fill: BANNER_COLORS.red },
      // Center dot
      { x: 11, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black },
    ],
  },
  
  hour2: {
    width: 24,
    height: 32,
    viewBox: '0 0 24 32',
    rects: [
      // Tower base
      { x: 4, y: 16, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      // Tower top
      { x: 6, y: 8, width: 12, height: 8, fill: BANNER_COLORS.stone.medium },
      // Clock face
      { x: 8, y: 10, width: 8, height: 8, fill: BANNER_COLORS.white },
      // Clock border
      { x: 7, y: 9, width: 10, height: 10, fill: BANNER_COLORS.stone.dark },
      // Hour markers
      { x: 11, y: 9, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 15, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 11, y: 17, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 8, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black },
      // Hour hand (pointing to 2)
      { x: 12, y: 12, width: 2, height: 1, fill: BANNER_COLORS.black },
      // Minute hand
      { x: 12, y: 12, width: 1, height: 2, fill: BANNER_COLORS.red },
      // Center dot
      { x: 11, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black },
    ],
  },
  
  hour3: {
    width: 24,
    height: 32,
    viewBox: '0 0 24 32',
    rects: [
      // Tower base
      { x: 4, y: 16, width: 16, height: 16, fill: BANNER_COLORS.stone.dark },
      // Tower top
      { x: 6, y: 8, width: 12, height: 8, fill: BANNER_COLORS.stone.medium },
      // Clock face
      { x: 8, y: 10, width: 8, height: 8, fill: BANNER_COLORS.white },
      // Clock border
      { x: 7, y: 9, width: 10, height: 10, fill: BANNER_COLORS.stone.dark },
      // Hour markers
      { x: 11, y: 9, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 15, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 11, y: 17, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 8, y: 11, width: 1, height: 2, fill: BANNER_COLORS.black },
      // Hour hand (pointing to 3)
      { x: 12, y: 12, width: 3, height: 1, fill: BANNER_COLORS.black },
      // Minute hand
      { x: 12, y: 12, width: 1, height: 2, fill: BANNER_COLORS.red },
      // Center dot
      { x: 11, y: 13, width: 2, height: 2, fill: BANNER_COLORS.black },
    ],
  },
};

/**
 * CLOCK TOWER ELEMENT
 */
export const CLOCK_TOWER_ELEMENT: InteractiveElement = {
  id: 'clock-tower',
  type: 'interactive',
  name: 'Clock Tower',
  layer: 'foreground',
  zIndex: 40,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 24,
    height: 32,
  },
  position: {
    x: 15, // Left side
    y: 40, // Middle area
  },
  frames: [
    {
      id: 'hour-1',
      data: 'CLOCK_TOWER_SPRITES.hour1',
      duration: 1000,
    },
    {
      id: 'hour-2',
      data: 'CLOCK_TOWER_SPRITES.hour2',
      duration: 1000,
    },
    {
      id: 'hour-3',
      data: 'CLOCK_TOWER_SPRITES.hour3',
      duration: 1000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 1,
    duration: 3000,
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.white,
    accent: BANNER_COLORS.red,
  },
  functionality: {
    type: 'clock',
    updateInterval: 1000, // Update every second
    dataSource: 'current-time',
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
 * WEATHER VANE SPRITE DEFINITIONS
 * 
 * Method: SVG with rotating arrow
 * Size: 16x20px
 * Features: Weather vane with directional arrow
 */
export const WEATHER_VANE_SPRITES: Record<string, SVGRectSprite> = {
  north: {
    width: 16,
    height: 20,
    viewBox: '0 0 16 20',
    rects: [
      // Pole
      { x: 7, y: 4, width: 2, height: 16, fill: BANNER_COLORS.brown },
      // Base
      { x: 4, y: 18, width: 8, height: 2, fill: BANNER_COLORS.stone.dark },
      // Arrow (pointing north)
      { x: 6, y: 2, width: 4, height: 2, fill: BANNER_COLORS.red },
      { x: 7, y: 0, width: 2, height: 4, fill: BANNER_COLORS.red },
      // Cardinal direction markers
      { x: 6, y: 6, width: 4, height: 1, fill: BANNER_COLORS.black }, // N
      { x: 1, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black }, // W
      { x: 14, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black }, // E
      { x: 6, y: 12, width: 4, height: 1, fill: BANNER_COLORS.black }, // S
    ],
  },
  
  northeast: {
    width: 16,
    height: 20,
    viewBox: '0 0 16 20',
    rects: [
      // Pole
      { x: 7, y: 4, width: 2, height: 16, fill: BANNER_COLORS.brown },
      // Base
      { x: 4, y: 18, width: 8, height: 2, fill: BANNER_COLORS.stone.dark },
      // Arrow (pointing northeast)
      { x: 7, y: 1, width: 3, height: 2, fill: BANNER_COLORS.red },
      { x: 8, y: 0, width: 2, height: 3, fill: BANNER_COLORS.red },
      // Cardinal direction markers
      { x: 6, y: 6, width: 4, height: 1, fill: BANNER_COLORS.black },
      { x: 1, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 14, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 6, y: 12, width: 4, height: 1, fill: BANNER_COLORS.black },
    ],
  },
  
  east: {
    width: 16,
    height: 20,
    viewBox: '0 0 16 20',
    rects: [
      // Pole
      { x: 7, y: 4, width: 2, height: 16, fill: BANNER_COLORS.brown },
      // Base
      { x: 4, y: 18, width: 8, height: 2, fill: BANNER_COLORS.stone.dark },
      // Arrow (pointing east)
      { x: 8, y: 2, width: 4, height: 2, fill: BANNER_COLORS.red },
      { x: 10, y: 1, width: 2, height: 4, fill: BANNER_COLORS.red },
      // Cardinal direction markers
      { x: 6, y: 6, width: 4, height: 1, fill: BANNER_COLORS.black },
      { x: 1, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 14, y: 9, width: 1, height: 2, fill: BANNER_COLORS.black },
      { x: 6, y: 12, width: 4, height: 1, fill: BANNER_COLORS.black },
    ],
  },
};

/**
 * WEATHER VANE ELEMENT
 */
export const WEATHER_VANE_ELEMENT: InteractiveElement = {
  id: 'weather-vane',
  type: 'interactive',
  name: 'Weather Vane',
  layer: 'foreground',
  zIndex: 38,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 16,
    height: 20,
  },
  position: {
    x: 80, // Right side
    y: 25, // Upper area
  },
  frames: [
    {
      id: 'north',
      data: 'WEATHER_VANE_SPRITES.north',
      duration: 2000,
    },
    {
      id: 'northeast',
      data: 'WEATHER_VANE_SPRITES.northeast',
      duration: 2000,
    },
    {
      id: 'east',
      data: 'WEATHER_VANE_SPRITES.east',
      duration: 2000,
    },
    {
      id: 'northeast',
      data: 'WEATHER_VANE_SPRITES.northeast',
      duration: 2000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 0.5,
    duration: 8000,
  },
  colors: {
    primary: BANNER_COLORS.red,
    secondary: BANNER_COLORS.brown,
    accent: BANNER_COLORS.stone.dark,
  },
  functionality: {
    type: 'indicator',
    updateInterval: 2000, // Update every 2 seconds
    dataSource: 'wind-direction',
  },
  spawn: {
    chance: 0.7,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy', 'rainy'],
};

/**
 * WORD COUNTER SPRITE DEFINITIONS
 * 
 * Method: SVG with changing numbers
 * Size: 32x16px
 * Features: Digital-style counter display
 */
export const WORD_COUNTER_SPRITES: Record<string, SVGRectSprite> = {
  display: {
    width: 32,
    height: 16,
    viewBox: '0 0 32 16',
    rects: [
      // Display frame
      { x: 0, y: 0, width: 32, height: 16, fill: BANNER_COLORS.black },
      { x: 2, y: 2, width: 28, height: 12, fill: BANNER_COLORS.green },
      // Seven-segment display segments (for "1234")
      // Top segments
      { x: 4, y: 3, width: 4, height: 1, fill: BANNER_COLORS.black }, // 1 top
      { x: 10, y: 3, width: 4, height: 1, fill: BANNER_COLORS.black }, // 2 top
      { x: 16, y: 3, width: 4, height: 1, fill: BANNER_COLORS.black }, // 3 top
      { x: 22, y: 3, width: 4, height: 1, fill: BANNER_COLORS.black }, // 4 top
      // Middle segments
      { x: 4, y: 7, width: 4, height: 1, fill: BANNER_COLORS.black }, // 1 middle
      { x: 10, y: 7, width: 4, height: 1, fill: BANNER_COLORS.black }, // 2 middle
      { x: 16, y: 7, width: 4, height: 1, fill: BANNER_COLORS.black }, // 3 middle
      { x: 22, y: 7, width: 4, height: 1, fill: BANNER_COLORS.black }, // 4 middle
      // Bottom segments
      { x: 4, y: 11, width: 4, height: 1, fill: BANNER_COLORS.black }, // 1 bottom
      { x: 10, y: 11, width: 4, height: 1, fill: BANNER_COLORS.black }, // 2 bottom
      { x: 16, y: 11, width: 4, height: 1, fill: BANNER_COLORS.black }, // 3 bottom
      { x: 22, y: 11, width: 4, height: 1, fill: BANNER_COLORS.black }, // 4 bottom
    ],
  },
};

/**
 * WORD COUNTER ELEMENT
 */
export const WORD_COUNTER_ELEMENT: InteractiveElement = {
  id: 'word-counter',
  type: 'interactive',
  name: 'Word Counter',
  layer: 'foreground',
  zIndex: 36,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 32,
    height: 16,
  },
  position: {
    x: 5, // Left side
    y: 10, // Upper area
  },
  frames: [
    {
      id: 'display',
      data: 'WORD_COUNTER_SPRITES.display',
      duration: 1000,
    },
  ],
  animation: {
    type: 'idle',
    fps: 1,
    duration: 1000,
  },
  colors: {
    primary: BANNER_COLORS.green,
    secondary: BANNER_COLORS.black,
    accent: BANNER_COLORS.white,
  },
  functionality: {
    type: 'counter',
    updateInterval: 500, // Update every 500ms
    dataSource: 'word-count',
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy', 'rainy', 'snowy', 'stormy'],
};

/**
 * MOOD INDICATOR SPRITE DEFINITIONS
 * 
 * Method: SVG with changing expressions
 * Size: 20x20px
 * Features: Face with different moods
 */
export const MOOD_INDICATOR_SPRITES: Record<string, SVGRectSprite> = {
  happy: {
    width: 20,
    height: 20,
    viewBox: '0 0 20 20',
    rects: [
      // Face circle
      { x: 2, y: 2, width: 16, height: 16, fill: BANNER_COLORS.yellow },
      // Eyes
      { x: 5, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 13, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Happy mouth
      { x: 6, y: 12, width: 8, height: 2, fill: BANNER_COLORS.black },
      { x: 5, y: 14, width: 2, height: 1, fill: BANNER_COLORS.black },
      { x: 13, y: 14, width: 2, height: 1, fill: BANNER_COLORS.black },
    ],
  },
  
  neutral: {
    width: 20,
    height: 20,
    viewBox: '0 0 20 20',
    rects: [
      // Face circle
      { x: 2, y: 2, width: 16, height: 16, fill: BANNER_COLORS.yellow },
      // Eyes
      { x: 5, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 13, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Neutral mouth
      { x: 7, y: 12, width: 6, height: 1, fill: BANNER_COLORS.black },
    ],
  },
  
  focused: {
    width: 20,
    height: 20,
    viewBox: '0 0 20 20',
    rects: [
      // Face circle
      { x: 2, y: 2, width: 16, height: 16, fill: BANNER_COLORS.yellow },
      // Eyes (focused)
      { x: 5, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      { x: 13, y: 5, width: 2, height: 2, fill: BANNER_COLORS.black },
      // Focused mouth (slight smile)
      { x: 7, y: 12, width: 6, height: 1, fill: BANNER_COLORS.black },
      { x: 6, y: 13, width: 1, height: 1, fill: BANNER_COLORS.black },
      { x: 13, y: 13, width: 1, height: 1, fill: BANNER_COLORS.black },
    ],
  },
};

/**
 * MOOD INDICATOR ELEMENT
 */
export const MOOD_INDICATOR_ELEMENT: InteractiveElement = {
  id: 'mood-indicator',
  type: 'interactive',
  name: 'Mood Indicator',
  layer: 'foreground',
  zIndex: 34,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 20,
    height: 20,
  },
  position: {
    x: 90, // Right side
    y: 10, // Upper area
  },
  frames: [
    {
      id: 'happy',
      data: 'MOOD_INDICATOR_SPRITES.happy',
      duration: 2000,
    },
    {
      id: 'neutral',
      data: 'MOOD_INDICATOR_SPRITES.neutral',
      duration: 1500,
    },
    {
      id: 'focused',
      data: 'MOOD_INDICATOR_SPRITES.focused',
      duration: 2000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 0.5,
    duration: 5500,
  },
  colors: {
    primary: BANNER_COLORS.yellow,
    secondary: BANNER_COLORS.black,
    accent: BANNER_COLORS.white,
  },
  functionality: {
    type: 'indicator',
    updateInterval: 1000, // Update every second
    dataSource: 'user-mood',
  },
  spawn: {
    chance: 0.8,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy', 'rainy', 'snowy', 'stormy'],
};

/**
 * PROGRESS BAR SPRITE DEFINITIONS
 * 
 * Method: SVG with filling animation
 * Size: 40x8px
 * Features: Progress bar showing writing progress
 */
export const PROGRESS_BAR_SPRITES: Record<string, SVGRectSprite> = {
  empty: {
    width: 40,
    height: 8,
    viewBox: '0 0 40 8',
    rects: [
      // Background
      { x: 0, y: 0, width: 40, height: 8, fill: BANNER_COLORS.darkGray },
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.black },
    ],
  },
  
  quarter: {
    width: 40,
    height: 8,
    viewBox: '0 0 40 8',
    rects: [
      // Background
      { x: 0, y: 0, width: 40, height: 8, fill: BANNER_COLORS.darkGray },
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.black },
      // Progress (25%)
      { x: 1, y: 1, width: 10, height: 6, fill: BANNER_COLORS.green },
    ],
  },
  
  half: {
    width: 40,
    height: 8,
    viewBox: '0 0 40 8',
    rects: [
      // Background
      { x: 0, y: 0, width: 40, height: 8, fill: BANNER_COLORS.darkGray },
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.black },
      // Progress (50%)
      { x: 1, y: 1, width: 20, height: 6, fill: BANNER_COLORS.green },
    ],
  },
  
  threeQuarter: {
    width: 40,
    height: 8,
    viewBox: '0 0 40 8',
    rects: [
      // Background
      { x: 0, y: 0, width: 40, height: 8, fill: BANNER_COLORS.darkGray },
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.black },
      // Progress (75%)
      { x: 1, y: 1, width: 30, height: 6, fill: BANNER_COLORS.green },
    ],
  },
  
  full: {
    width: 40,
    height: 8,
    viewBox: '0 0 40 8',
    rects: [
      // Background
      { x: 0, y: 0, width: 40, height: 8, fill: BANNER_COLORS.darkGray },
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.black },
      // Progress (100%)
      { x: 1, y: 1, width: 38, height: 6, fill: BANNER_COLORS.green },
    ],
  },
};

/**
 * PROGRESS BAR ELEMENT
 */
export const PROGRESS_BAR_ELEMENT: InteractiveElement = {
  id: 'progress-bar',
  type: 'interactive',
  name: 'Progress Bar',
  layer: 'foreground',
  zIndex: 32,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 40,
    height: 8,
  },
  position: {
    x: 30, // Center area
    y: 5, // Top area
  },
  frames: [
    {
      id: 'empty',
      data: 'PROGRESS_BAR_SPRITES.empty',
      duration: 500,
    },
    {
      id: 'quarter',
      data: 'PROGRESS_BAR_SPRITES.quarter',
      duration: 500,
    },
    {
      id: 'half',
      data: 'PROGRESS_BAR_SPRITES.half',
      duration: 500,
    },
    {
      id: 'three-quarter',
      data: 'PROGRESS_BAR_SPRITES.threeQuarter',
      duration: 500,
    },
    {
      id: 'full',
      data: 'PROGRESS_BAR_SPRITES.full',
      duration: 500,
    },
  ],
  animation: {
    type: 'idle',
    fps: 2,
    duration: 1000,
  },
  colors: {
    primary: BANNER_COLORS.green,
    secondary: BANNER_COLORS.darkGray,
    accent: BANNER_COLORS.black,
  },
  functionality: {
    type: 'indicator',
    updateInterval: 1000, // Update every second
    dataSource: 'writing-progress',
  },
  spawn: {
    chance: 0.9,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
  weatherPreference: ['clear', 'cloudy', 'rainy', 'snowy', 'stormy'],
};

/**
 * Export all interactive elements
 */
export const ALL_INTERACTIVE_ELEMENTS: InteractiveElement[] = [
  CLOCK_TOWER_ELEMENT,
  WEATHER_VANE_ELEMENT,
  WORD_COUNTER_ELEMENT,
  MOOD_INDICATOR_ELEMENT,
  PROGRESS_BAR_ELEMENT,
];
