// ============================================================================
// ARCHITECTURAL ELEMENTS LIBRARY
// ============================================================================

import type { ArchitecturalElement, SVGRectSprite } from '../types';
import { BANNER_COLORS } from './banner-config';

/**
 * MEDIEVAL CASTLE SPRITE
 * 
 * Method: SVG rect-based pixel art
 * Size: 128x64px
 * Features: Towers, walls, windows with candle glow, animated flags
 */
export const CASTLE_SPRITE: SVGRectSprite = {
  width: 128,
  height: 64,
  viewBox: '0 0 128 64',
  rects: [
    // === LEFT TOWER ===
    // Tower base
    { x: 0, y: 20, width: 20, height: 44, fill: BANNER_COLORS.stone.dark },
    // Tower top
    { x: 0, y: 16, width: 20, height: 4, fill: BANNER_COLORS.stone.medium },
    // Battlements (top)
    { x: 0, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 8, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 16, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    // Windows (3 small)
    { x: 6, y: 28, width: 8, height: 6, fill: BANNER_COLORS.brown },
    { x: 6, y: 38, width: 8, height: 6, fill: BANNER_COLORS.brown },
    { x: 6, y: 48, width: 8, height: 6, fill: BANNER_COLORS.brown },
    
    // === RIGHT TOWER (mirrored) ===
    { x: 108, y: 20, width: 20, height: 44, fill: BANNER_COLORS.stone.dark },
    { x: 108, y: 16, width: 20, height: 4, fill: BANNER_COLORS.stone.medium },
    { x: 108, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 116, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 124, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 114, y: 28, width: 8, height: 6, fill: BANNER_COLORS.brown },
    { x: 114, y: 38, width: 8, height: 6, fill: BANNER_COLORS.brown },
    { x: 114, y: 48, width: 8, height: 6, fill: BANNER_COLORS.brown },
    
    // === MAIN BUILDING ===
    { x: 20, y: 30, width: 88, height: 34, fill: BANNER_COLORS.stone.medium },
    // Main building windows (row 1)
    { x: 28, y: 38, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 44, y: 38, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 60, y: 38, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 76, y: 38, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 92, y: 38, width: 8, height: 8, fill: BANNER_COLORS.brown },
    // Main building windows (row 2)
    { x: 28, y: 50, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 44, y: 50, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 76, y: 50, width: 8, height: 8, fill: BANNER_COLORS.brown },
    { x: 92, y: 50, width: 8, height: 8, fill: BANNER_COLORS.brown },
    
    // === GATE (center) ===
    { x: 56, y: 50, width: 16, height: 14, fill: BANNER_COLORS.black },
    
    // === ROOF/TOP ===
    { x: 20, y: 26, width: 88, height: 4, fill: BANNER_COLORS.stone.dark },
  ],
};

/**
 * MEDIEVAL CASTLE ELEMENT
 */
export const CASTLE_ELEMENT: ArchitecturalElement = {
  id: 'medieval-castle',
  type: 'architectural',
  name: 'Medieval Castle',
  layer: 'background',
  zIndex: 5,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 128,
    height: 64,
  },
  position: {
    x: 40, // Centered-ish
    y: 35, // Lower third of banner
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.brown,
  },
  parallax: {
    enabled: true,
    factor: 0.3, // Moves slowly with scroll
  },
  subElements: [
    {
      id: 'flag-left',
      type: 'flag',
      position: { x: 8, y: 0 }, // Top of left tower
      animation: [
        {
          id: 'flag-wave-1',
          data: 'flag-frame-1',
          duration: 300,
        },
        {
          id: 'flag-wave-2',
          data: 'flag-frame-2',
          duration: 300,
        },
      ],
    },
    {
      id: 'flag-right',
      type: 'flag',
      position: { x: 116, y: 0 }, // Top of right tower
      animation: [
        {
          id: 'flag-wave-1',
          data: 'flag-frame-1',
          duration: 300,
        },
        {
          id: 'flag-wave-2',
          data: 'flag-frame-2',
          duration: 300,
        },
      ],
    },
    // Windows that flicker (candle glow)
    {
      id: 'window-glow',
      type: 'light',
      position: { x: 0, y: 0 }, // Overlay on all windows
      animation: [
        {
          id: 'glow-bright',
          data: 'orange-glow',
          duration: 1000,
        },
        {
          id: 'glow-dim',
          data: 'orange-glow-dim',
          duration: 1500,
        },
      ],
    },
  ],
  spawn: {
    chance: 1.0, // Always present
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
};

/**
 * MOUNTAIN RANGE SPRITE
 * 
 * Method: SVG with layered triangular shapes
 * Size: 256x48px
 * Features: Multiple layers for parallax depth
 */
export const MOUNTAIN_SPRITE: SVGRectSprite = {
  width: 256,
  height: 48,
  viewBox: '0 0 256 48',
  rects: [
    // === BACK MOUNTAINS (lightest, furthest) ===
    // Mountain 1
    { x: 0, y: 24, width: 4, height: 4, fill: BANNER_COLORS.stone.light },
    { x: 4, y: 20, width: 4, height: 8, fill: BANNER_COLORS.stone.light },
    { x: 8, y: 16, width: 4, height: 12, fill: BANNER_COLORS.stone.light },
    { x: 12, y: 12, width: 4, height: 16, fill: BANNER_COLORS.stone.light },
    { x: 16, y: 8, width: 4, height: 20, fill: BANNER_COLORS.stone.light },
    { x: 20, y: 12, width: 4, height: 16, fill: BANNER_COLORS.stone.light },
    { x: 24, y: 16, width: 4, height: 12, fill: BANNER_COLORS.stone.light },
    { x: 28, y: 20, width: 4, height: 8, fill: BANNER_COLORS.stone.light },
    { x: 32, y: 24, width: 4, height: 4, fill: BANNER_COLORS.stone.light },
    
    // === MIDDLE MOUNTAINS (medium, middle distance) ===
    // Mountain 2
    { x: 60, y: 28, width: 4, height: 4, fill: BANNER_COLORS.stone.medium },
    { x: 64, y: 24, width: 4, height: 8, fill: BANNER_COLORS.stone.medium },
    { x: 68, y: 20, width: 4, height: 12, fill: BANNER_COLORS.stone.medium },
    { x: 72, y: 16, width: 4, height: 16, fill: BANNER_COLORS.stone.medium },
    { x: 76, y: 12, width: 4, height: 20, fill: BANNER_COLORS.stone.medium },
    { x: 80, y: 8, width: 4, height: 24, fill: BANNER_COLORS.stone.medium },
    { x: 84, y: 12, width: 4, height: 20, fill: BANNER_COLORS.stone.medium },
    { x: 88, y: 16, width: 4, height: 16, fill: BANNER_COLORS.stone.medium },
    { x: 92, y: 20, width: 4, height: 12, fill: BANNER_COLORS.stone.medium },
    { x: 96, y: 24, width: 4, height: 8, fill: BANNER_COLORS.stone.medium },
    { x: 100, y: 28, width: 4, height: 4, fill: BANNER_COLORS.stone.medium },
    
    // === FRONT MOUNTAINS (darkest, closest) ===
    // Mountain 3
    { x: 140, y: 32, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 144, y: 28, width: 4, height: 8, fill: BANNER_COLORS.stone.dark },
    { x: 148, y: 24, width: 4, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 152, y: 20, width: 4, height: 16, fill: BANNER_COLORS.stone.dark },
    { x: 156, y: 16, width: 4, height: 20, fill: BANNER_COLORS.stone.dark },
    { x: 160, y: 12, width: 4, height: 24, fill: BANNER_COLORS.stone.dark },
    { x: 164, y: 8, width: 4, height: 28, fill: BANNER_COLORS.stone.dark },
    { x: 168, y: 4, width: 4, height: 32, fill: BANNER_COLORS.stone.dark },
    { x: 172, y: 8, width: 4, height: 28, fill: BANNER_COLORS.stone.dark },
    { x: 176, y: 12, width: 4, height: 24, fill: BANNER_COLORS.stone.dark },
    { x: 180, y: 16, width: 4, height: 20, fill: BANNER_COLORS.stone.dark },
    { x: 184, y: 20, width: 4, height: 16, fill: BANNER_COLORS.stone.dark },
    { x: 188, y: 24, width: 4, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 192, y: 28, width: 4, height: 8, fill: BANNER_COLORS.stone.dark },
    { x: 196, y: 32, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
  ],
};

/**
 * MOUNTAIN RANGE ELEMENT
 */
export const MOUNTAIN_ELEMENT: ArchitecturalElement = {
  id: 'mountain-range',
  type: 'architectural',
  name: 'Mountain Range',
  layer: 'background',
  zIndex: 1, // Very far back
  renderMethod: 'svg-rect',
  dimensions: {
    width: 256,
    height: 48,
  },
  position: {
    x: 0,
    y: 50, // Bottom half of banner
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.stone.light,
  },
  parallax: {
    enabled: true,
    factor: 0.1, // Moves very slowly (far distance)
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
};

/**
 * CITY SKYLINE SPRITE
 * 
 * Method: SVG with DOS-style pixel buildings
 * Size: 320x40px
 * Features: Various building heights, windows, smoke
 */
export const CITY_SKYLINE_SPRITE: SVGRectSprite = {
  width: 320,
  height: 40,
  viewBox: '0 0 320 40',
  rects: [
    // Building 1 - Short
    { x: 0, y: 20, width: 16, height: 20, fill: BANNER_COLORS.darkGray },
    { x: 2, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 6, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 10, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 2, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 6, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 10, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    
    // Building 2 - Medium
    { x: 16, y: 12, width: 20, height: 28, fill: BANNER_COLORS.stone.medium },
    { x: 18, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 22, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 26, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 30, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 18, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 22, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 26, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 30, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 18, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 22, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 26, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 30, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    
    // Building 3 - Tall
    { x: 36, y: 4, width: 24, height: 36, fill: BANNER_COLORS.stone.dark },
    { x: 38, y: 6, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 42, y: 6, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 46, y: 6, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 50, y: 6, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 54, y: 6, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 38, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 42, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 46, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 50, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 54, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 38, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 42, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 46, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 50, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 54, y: 14, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    
    // Building 4 - Medium with antenna
    { x: 60, y: 16, width: 18, height: 24, fill: BANNER_COLORS.stone.medium },
    { x: 62, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 66, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 70, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 74, y: 18, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 62, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 66, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 70, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 74, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    // Antenna
    { x: 68, y: 12, width: 2, height: 4, fill: BANNER_COLORS.darkGray },
    { x: 67, y: 8, width: 4, height: 4, fill: BANNER_COLORS.red },
    
    // Building 5 - Short with smoke
    { x: 78, y: 24, width: 14, height: 16, fill: BANNER_COLORS.stone.light },
    { x: 80, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 84, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 88, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 80, y: 30, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 84, y: 30, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 88, y: 30, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    // Smoke
    { x: 84, y: 20, width: 2, height: 2, fill: BANNER_COLORS.lightGray },
    { x: 86, y: 18, width: 2, height: 2, fill: BANNER_COLORS.lightGray },
    { x: 88, y: 16, width: 2, height: 2, fill: BANNER_COLORS.lightGray },
    
    // Continue with more buildings...
    // Building 6
    { x: 92, y: 8, width: 22, height: 32, fill: BANNER_COLORS.stone.dark },
    { x: 94, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 98, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 102, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 106, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 110, y: 10, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    
    // Building 7
    { x: 114, y: 20, width: 16, height: 20, fill: BANNER_COLORS.stone.medium },
    { x: 116, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 120, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 124, y: 22, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 116, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 120, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
    { x: 124, y: 26, width: 3, height: 3, fill: BANNER_COLORS.yellow },
  ],
};

/**
 * CITY SKYLINE ELEMENT
 */
export const CITY_SKYLINE_ELEMENT: ArchitecturalElement = {
  id: 'city-skyline',
  type: 'architectural',
  name: 'City Skyline',
  layer: 'midground',
  zIndex: 8,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 320,
    height: 40,
  },
  position: {
    x: 0,
    y: 60, // Bottom of banner
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.yellow,
  },
  parallax: {
    enabled: true,
    factor: 0.5, // Medium parallax
  },
  spawn: {
    chance: 0.7,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear', 'cloudy'],
};

/**
 * ANCIENT RUINS SPRITE
 * 
 * Method: SVG with weathered stone
 * Size: 96x32px
 * Features: Broken columns, overgrown with vines
 */
export const RUINS_SPRITE: SVGRectSprite = {
  width: 96,
  height: 32,
  viewBox: '0 0 96 32',
  rects: [
    // Column 1 - Broken
    { x: 0, y: 16, width: 8, height: 16, fill: BANNER_COLORS.stone.medium },
    { x: 2, y: 12, width: 4, height: 4, fill: BANNER_COLORS.stone.light },
    
    // Column 2 - Intact
    { x: 12, y: 8, width: 8, height: 24, fill: BANNER_COLORS.stone.dark },
    { x: 14, y: 4, width: 4, height: 4, fill: BANNER_COLORS.stone.light },
    
    // Column 3 - Partially broken
    { x: 24, y: 12, width: 8, height: 20, fill: BANNER_COLORS.stone.medium },
    { x: 26, y: 8, width: 4, height: 4, fill: BANNER_COLORS.stone.light },
    
    // Archway
    { x: 36, y: 20, width: 24, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 40, y: 16, width: 16, height: 4, fill: BANNER_COLORS.stone.light },
    
    // Vines
    { x: 4, y: 20, width: 2, height: 8, fill: BANNER_COLORS.nature.grass },
    { x: 16, y: 12, width: 2, height: 12, fill: BANNER_COLORS.nature.grass },
    { x: 28, y: 16, width: 2, height: 8, fill: BANNER_COLORS.nature.grass },
    
    // Fallen stones
    { x: 64, y: 24, width: 8, height: 8, fill: BANNER_COLORS.stone.medium },
    { x: 72, y: 20, width: 6, height: 6, fill: BANNER_COLORS.stone.light },
    { x: 80, y: 22, width: 4, height: 4, fill: BANNER_COLORS.stone.medium },
  ],
};

/**
 * ANCIENT RUINS ELEMENT
 */
export const RUINS_ELEMENT: ArchitecturalElement = {
  id: 'ancient-ruins',
  type: 'architectural',
  name: 'Ancient Ruins',
  layer: 'midground',
  zIndex: 6,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 96,
    height: 32,
  },
  position: {
    x: 20,
    y: 70, // Near bottom
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.nature.grass,
  },
  parallax: {
    enabled: true,
    factor: 0.4,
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
 * FOREST TREELINE SPRITE
 * 
 * Method: SVG with layered trees
 * Size: 200x32px
 * Features: Various tree heights, swaying animation
 */
export const FOREST_SPRITE: SVGRectSprite = {
  width: 200,
  height: 32,
  viewBox: '0 0 200 32',
  rects: [
    // Tree 1 - Small
    { x: 0, y: 20, width: 4, height: 12, fill: BANNER_COLORS.brown },
    { x: -2, y: 16, width: 8, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 0, y: 12, width: 4, height: 4, fill: BANNER_COLORS.nature.tree },
    
    // Tree 2 - Medium
    { x: 8, y: 16, width: 6, height: 16, fill: BANNER_COLORS.brown },
    { x: 4, y: 12, width: 14, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 6, y: 8, width: 10, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 8, y: 4, width: 6, height: 4, fill: BANNER_COLORS.nature.tree },
    
    // Tree 3 - Large
    { x: 20, y: 8, width: 8, height: 24, fill: BANNER_COLORS.brown },
    { x: 14, y: 4, width: 20, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 16, y: 0, width: 16, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 18, y: -4, width: 12, height: 4, fill: BANNER_COLORS.nature.tree },
    
    // Continue with more trees...
    // Tree 4
    { x: 32, y: 12, width: 6, height: 20, fill: BANNER_COLORS.brown },
    { x: 28, y: 8, width: 14, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 30, y: 4, width: 10, height: 4, fill: BANNER_COLORS.nature.tree },
    
    // Tree 5
    { x: 44, y: 18, width: 4, height: 14, fill: BANNER_COLORS.brown },
    { x: 42, y: 14, width: 8, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 44, y: 10, width: 4, height: 4, fill: BANNER_COLORS.nature.tree },
    
    // Tree 6 - Large
    { x: 52, y: 4, width: 10, height: 28, fill: BANNER_COLORS.brown },
    { x: 46, y: 0, width: 22, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 48, y: -4, width: 18, height: 4, fill: BANNER_COLORS.nature.tree },
    { x: 50, y: -8, width: 14, height: 4, fill: BANNER_COLORS.nature.tree },
  ],
};

/**
 * FOREST TREELINE ELEMENT
 */
export const FOREST_ELEMENT: ArchitecturalElement = {
  id: 'forest-treeline',
  type: 'architectural',
  name: 'Forest Treeline',
  layer: 'midground',
  zIndex: 7,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 200,
    height: 32,
  },
  position: {
    x: 0,
    y: 70, // Near bottom
  },
  colors: {
    primary: BANNER_COLORS.nature.tree,
    secondary: BANNER_COLORS.brown,
    accent: BANNER_COLORS.nature.grass,
  },
  parallax: {
    enabled: true,
    factor: 0.6,
  },
  spawn: {
    chance: 0.6,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening'],
  weatherPreference: ['clear', 'cloudy'],
  seasonPreference: ['spring', 'summer', 'autumn'],
};

/**
 * STONE TOWER SPRITE
 */
export const TOWER_SPRITE: SVGRectSprite = {
  width: 32,
  height: 64,
  viewBox: '0 0 32 64',
  rects: [
    // Tower base
    { x: 8, y: 20, width: 16, height: 44, fill: BANNER_COLORS.stone.dark },
    // Tower top
    { x: 4, y: 12, width: 24, height: 8, fill: BANNER_COLORS.stone.medium },
    // Battlements
    { x: 4, y: 8, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 12, y: 8, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    { x: 20, y: 8, width: 4, height: 4, fill: BANNER_COLORS.stone.dark },
    // Window 1
    { x: 12, y: 28, width: 8, height: 8, fill: BANNER_COLORS.brown },
    // Window 2
    { x: 12, y: 40, width: 8, height: 8, fill: BANNER_COLORS.brown },
    // Window 3
    { x: 12, y: 52, width: 8, height: 8, fill: BANNER_COLORS.brown },
    // Flag pole
    { x: 15, y: 0, width: 2, height: 8, fill: BANNER_COLORS.brown },
  ],
};

/**
 * STONE TOWER ELEMENT
 */
export const TOWER_ELEMENT: ArchitecturalElement = {
  id: 'stone-tower',
  type: 'architectural',
  name: 'Stone Tower',
  layer: 'midground',
  zIndex: 8,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 32,
    height: 64,
  },
  position: {
    x: 15,
    y: 30,
  },
  colors: {
    primary: BANNER_COLORS.stone.dark,
    secondary: BANNER_COLORS.stone.medium,
    accent: BANNER_COLORS.brown,
  },
  parallax: {
    enabled: true,
    factor: 0.5,
  },
  subElements: [
    {
      id: 'tower-flag',
      type: 'flag',
      position: { x: 14, y: 0 },
      animation: [
        {
          id: 'flag-wave-1',
          data: 'flag-frame-1',
          duration: 300,
        },
        {
          id: 'flag-wave-2',
          data: 'flag-frame-2',
          duration: 300,
        },
      ],
    },
  ],
  spawn: {
    chance: 0.7,
    maxConcurrent: 2,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
};

/**
 * STONE BRIDGE SPRITE
 */
export const BRIDGE_SPRITE: SVGRectSprite = {
  width: 96,
  height: 32,
  viewBox: '0 0 96 32',
  rects: [
    // Bridge deck
    { x: 0, y: 16, width: 96, height: 8, fill: BANNER_COLORS.stone.medium },
    // Left arch
    { x: 8, y: 20, width: 4, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 12, y: 24, width: 4, height: 8, fill: BANNER_COLORS.stone.dark },
    { x: 16, y: 26, width: 4, height: 6, fill: BANNER_COLORS.stone.dark },
    { x: 20, y: 27, width: 4, height: 5, fill: BANNER_COLORS.stone.dark },
    // Center arch
    { x: 40, y: 20, width: 4, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 44, y: 24, width: 4, height: 8, fill: BANNER_COLORS.stone.dark },
    { x: 48, y: 26, width: 4, height: 6, fill: BANNER_COLORS.stone.dark },
    { x: 52, y: 27, width: 4, height: 5, fill: BANNER_COLORS.stone.dark },
    // Right arch
    { x: 72, y: 20, width: 4, height: 12, fill: BANNER_COLORS.stone.dark },
    { x: 76, y: 24, width: 4, height: 8, fill: BANNER_COLORS.stone.dark },
    { x: 80, y: 26, width: 4, height: 6, fill: BANNER_COLORS.stone.dark },
    { x: 84, y: 27, width: 4, height: 5, fill: BANNER_COLORS.stone.dark },
    // Railings
    { x: 0, y: 14, width: 96, height: 2, fill: BANNER_COLORS.stone.light },
  ],
};

/**
 * STONE BRIDGE ELEMENT
 */
export const BRIDGE_ELEMENT: ArchitecturalElement = {
  id: 'stone-bridge',
  type: 'architectural',
  name: 'Stone Bridge',
  layer: 'midground',
  zIndex: 6,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 96,
    height: 32,
  },
  position: {
    x: 30,
    y: 60,
  },
  colors: {
    primary: BANNER_COLORS.stone.medium,
    secondary: BANNER_COLORS.stone.dark,
    accent: BANNER_COLORS.stone.light,
  },
  parallax: {
    enabled: true,
    factor: 0.4,
  },
  spawn: {
    chance: 0.5,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
};

/**
 * STONE COLUMNS SPRITE
 */
export const COLUMNS_SPRITE: SVGRectSprite = {
  width: 64,
  height: 64,
  viewBox: '0 0 64 64',
  rects: [
    // Left column
    { x: 8, y: 8, width: 12, height: 4, fill: BANNER_COLORS.stone.light }, // Capital
    { x: 10, y: 12, width: 8, height: 48, fill: BANNER_COLORS.stone.medium }, // Shaft
    { x: 8, y: 60, width: 12, height: 4, fill: BANNER_COLORS.stone.light }, // Base
    // Right column
    { x: 44, y: 8, width: 12, height: 4, fill: BANNER_COLORS.stone.light }, // Capital
    { x: 46, y: 12, width: 8, height: 48, fill: BANNER_COLORS.stone.medium }, // Shaft
    { x: 44, y: 60, width: 12, height: 4, fill: BANNER_COLORS.stone.light }, // Base
  ],
};

/**
 * STONE COLUMNS ELEMENT
 */
export const COLUMNS_ELEMENT: ArchitecturalElement = {
  id: 'stone-columns',
  type: 'architectural',
  name: 'Stone Columns',
  layer: 'midground',
  zIndex: 7,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 64,
    height: 64,
  },
  position: {
    x: 70,
    y: 30,
  },
  colors: {
    primary: BANNER_COLORS.stone.medium,
    secondary: BANNER_COLORS.stone.light,
  },
  parallax: {
    enabled: true,
    factor: 0.45,
  },
  spawn: {
    chance: 0.6,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['morning', 'afternoon', 'evening', 'night'],
};

/**
 * Export all architectural elements
 */
export const ALL_ARCHITECTURAL_ELEMENTS: ArchitecturalElement[] = [
  CASTLE_ELEMENT,
  MOUNTAIN_ELEMENT,
  CITY_SKYLINE_ELEMENT,
  RUINS_ELEMENT,
  FOREST_ELEMENT,
  TOWER_ELEMENT,
  BRIDGE_ELEMENT,
  COLUMNS_ELEMENT,
];
