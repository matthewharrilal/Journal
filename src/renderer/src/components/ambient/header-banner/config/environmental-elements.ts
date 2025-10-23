// ============================================================================
// ENVIRONMENTAL ELEMENTS LIBRARY
// ============================================================================

import type { EnvironmentalElement, CSSBoxShadowSprite, SVGRectSprite } from '../types';
import { BANNER_COLORS } from './banner-config';

/**
 * PIXEL CLOUD SPRITE DEFINITIONS
 * 
 * Method: CSS box-shadow for procedural generation
 * Size: 32x16px base, scalable
 * Frames: 3-frame animation for subtle morphing
 */
export const CLOUD_SPRITES: Record<string, CSSBoxShadowSprite> = {
  small: {
    width: 32,
    height: 16,
    pixels: [
      // Frame 1 - Base cloud shape
      // Row 1
      { x: 8, y: 0, color: BANNER_COLORS.white },
      { x: 12, y: 0, color: BANNER_COLORS.white },
      { x: 16, y: 0, color: BANNER_COLORS.white },
      // Row 2
      { x: 4, y: 4, color: BANNER_COLORS.white },
      { x: 8, y: 4, color: BANNER_COLORS.lightGray },
      { x: 12, y: 4, color: BANNER_COLORS.lightGray },
      { x: 16, y: 4, color: BANNER_COLORS.white },
      { x: 20, y: 4, color: BANNER_COLORS.white },
      // Row 3
      { x: 0, y: 8, color: BANNER_COLORS.white },
      { x: 4, y: 8, color: BANNER_COLORS.lightGray },
      { x: 8, y: 8, color: '#DDDDDD' },
      { x: 12, y: 8, color: '#DDDDDD' },
      { x: 16, y: 8, color: BANNER_COLORS.lightGray },
      { x: 20, y: 8, color: BANNER_COLORS.white },
      { x: 24, y: 8, color: BANNER_COLORS.white },
      // Row 4
      { x: 4, y: 12, color: BANNER_COLORS.white },
      { x: 8, y: 12, color: BANNER_COLORS.lightGray },
      { x: 12, y: 12, color: BANNER_COLORS.lightGray },
      { x: 16, y: 12, color: BANNER_COLORS.white },
      { x: 20, y: 12, color: BANNER_COLORS.white },
      // Row 5 (bottom)
      { x: 8, y: 16, color: BANNER_COLORS.white },
      { x: 12, y: 16, color: BANNER_COLORS.white },
      { x: 16, y: 16, color: BANNER_COLORS.white },
    ],
  },
  
  medium: {
    width: 48,
    height: 24,
    pixels: [
      // Larger cloud with more detail
      // Row 1
      { x: 12, y: 0, color: BANNER_COLORS.white },
      { x: 16, y: 0, color: BANNER_COLORS.white },
      { x: 20, y: 0, color: BANNER_COLORS.white },
      { x: 24, y: 0, color: BANNER_COLORS.white },
      { x: 28, y: 0, color: BANNER_COLORS.white },
      // Row 2
      { x: 8, y: 4, color: BANNER_COLORS.white },
      { x: 12, y: 4, color: BANNER_COLORS.lightGray },
      { x: 16, y: 4, color: BANNER_COLORS.lightGray },
      { x: 20, y: 4, color: BANNER_COLORS.lightGray },
      { x: 24, y: 4, color: BANNER_COLORS.lightGray },
      { x: 28, y: 4, color: BANNER_COLORS.white },
      { x: 32, y: 4, color: BANNER_COLORS.white },
      // Row 3
      { x: 4, y: 8, color: BANNER_COLORS.white },
      { x: 8, y: 8, color: BANNER_COLORS.lightGray },
      { x: 12, y: 8, color: '#DDDDDD' },
      { x: 16, y: 8, color: '#DDDDDD' },
      { x: 20, y: 8, color: '#DDDDDD' },
      { x: 24, y: 8, color: '#DDDDDD' },
      { x: 28, y: 8, color: BANNER_COLORS.lightGray },
      { x: 32, y: 8, color: BANNER_COLORS.white },
      { x: 36, y: 8, color: BANNER_COLORS.white },
      // Row 4
      { x: 0, y: 12, color: BANNER_COLORS.white },
      { x: 4, y: 12, color: BANNER_COLORS.lightGray },
      { x: 8, y: 12, color: '#DDDDDD' },
      { x: 12, y: 12, color: '#DDDDDD' },
      { x: 16, y: 12, color: '#DDDDDD' },
      { x: 20, y: 12, color: '#DDDDDD' },
      { x: 24, y: 12, color: '#DDDDDD' },
      { x: 28, y: 12, color: BANNER_COLORS.lightGray },
      { x: 32, y: 12, color: BANNER_COLORS.white },
      { x: 36, y: 12, color: BANNER_COLORS.white },
      { x: 40, y: 12, color: BANNER_COLORS.white },
      // Row 5
      { x: 4, y: 16, color: BANNER_COLORS.white },
      { x: 8, y: 16, color: BANNER_COLORS.lightGray },
      { x: 12, y: 16, color: BANNER_COLORS.lightGray },
      { x: 16, y: 16, color: BANNER_COLORS.lightGray },
      { x: 20, y: 16, color: BANNER_COLORS.lightGray },
      { x: 24, y: 16, color: BANNER_COLORS.lightGray },
      { x: 28, y: 16, color: BANNER_COLORS.lightGray },
      { x: 32, y: 16, color: BANNER_COLORS.white },
      { x: 36, y: 16, color: BANNER_COLORS.white },
      // Row 6
      { x: 8, y: 20, color: BANNER_COLORS.white },
      { x: 12, y: 20, color: BANNER_COLORS.white },
      { x: 16, y: 20, color: BANNER_COLORS.white },
      { x: 20, y: 20, color: BANNER_COLORS.white },
      { x: 24, y: 20, color: BANNER_COLORS.white },
      { x: 28, y: 20, color: BANNER_COLORS.white },
    ],
  },
  
  large: {
    width: 64,
    height: 32,
    pixels: [
      // Largest cloud with full detail
      // Row 1
      { x: 16, y: 0, color: BANNER_COLORS.white },
      { x: 20, y: 0, color: BANNER_COLORS.white },
      { x: 24, y: 0, color: BANNER_COLORS.white },
      { x: 28, y: 0, color: BANNER_COLORS.white },
      { x: 32, y: 0, color: BANNER_COLORS.white },
      { x: 36, y: 0, color: BANNER_COLORS.white },
      { x: 40, y: 0, color: BANNER_COLORS.white },
      // Row 2
      { x: 12, y: 4, color: BANNER_COLORS.white },
      { x: 16, y: 4, color: BANNER_COLORS.lightGray },
      { x: 20, y: 4, color: BANNER_COLORS.lightGray },
      { x: 24, y: 4, color: BANNER_COLORS.lightGray },
      { x: 28, y: 4, color: BANNER_COLORS.lightGray },
      { x: 32, y: 4, color: BANNER_COLORS.lightGray },
      { x: 36, y: 4, color: BANNER_COLORS.lightGray },
      { x: 40, y: 4, color: BANNER_COLORS.white },
      { x: 44, y: 4, color: BANNER_COLORS.white },
      // Row 3
      { x: 8, y: 8, color: BANNER_COLORS.white },
      { x: 12, y: 8, color: BANNER_COLORS.lightGray },
      { x: 16, y: 8, color: '#DDDDDD' },
      { x: 20, y: 8, color: '#DDDDDD' },
      { x: 24, y: 8, color: '#DDDDDD' },
      { x: 28, y: 8, color: '#DDDDDD' },
      { x: 32, y: 8, color: '#DDDDDD' },
      { x: 36, y: 8, color: '#DDDDDD' },
      { x: 40, y: 8, color: BANNER_COLORS.lightGray },
      { x: 44, y: 8, color: BANNER_COLORS.white },
      { x: 48, y: 8, color: BANNER_COLORS.white },
      // Row 4
      { x: 4, y: 12, color: BANNER_COLORS.white },
      { x: 8, y: 12, color: BANNER_COLORS.lightGray },
      { x: 12, y: 12, color: '#DDDDDD' },
      { x: 16, y: 12, color: '#DDDDDD' },
      { x: 20, y: 12, color: '#DDDDDD' },
      { x: 24, y: 12, color: '#DDDDDD' },
      { x: 28, y: 12, color: '#DDDDDD' },
      { x: 32, y: 12, color: '#DDDDDD' },
      { x: 36, y: 12, color: '#DDDDDD' },
      { x: 40, y: 12, color: '#DDDDDD' },
      { x: 44, y: 12, color: BANNER_COLORS.lightGray },
      { x: 48, y: 12, color: BANNER_COLORS.white },
      { x: 52, y: 12, color: BANNER_COLORS.white },
      // Row 5
      { x: 0, y: 16, color: BANNER_COLORS.white },
      { x: 4, y: 16, color: BANNER_COLORS.lightGray },
      { x: 8, y: 16, color: '#DDDDDD' },
      { x: 12, y: 16, color: '#DDDDDD' },
      { x: 16, y: 16, color: '#DDDDDD' },
      { x: 20, y: 16, color: '#DDDDDD' },
      { x: 24, y: 16, color: '#DDDDDD' },
      { x: 28, y: 16, color: '#DDDDDD' },
      { x: 32, y: 16, color: '#DDDDDD' },
      { x: 36, y: 16, color: '#DDDDDD' },
      { x: 40, y: 16, color: '#DDDDDD' },
      { x: 44, y: 16, color: '#DDDDDD' },
      { x: 48, y: 16, color: BANNER_COLORS.lightGray },
      { x: 52, y: 16, color: BANNER_COLORS.white },
      { x: 56, y: 16, color: BANNER_COLORS.white },
      { x: 60, y: 16, color: BANNER_COLORS.white },
      // Row 6
      { x: 4, y: 20, color: BANNER_COLORS.white },
      { x: 8, y: 20, color: BANNER_COLORS.lightGray },
      { x: 12, y: 20, color: BANNER_COLORS.lightGray },
      { x: 16, y: 20, color: BANNER_COLORS.lightGray },
      { x: 20, y: 20, color: BANNER_COLORS.lightGray },
      { x: 24, y: 20, color: BANNER_COLORS.lightGray },
      { x: 28, y: 20, color: BANNER_COLORS.lightGray },
      { x: 32, y: 20, color: BANNER_COLORS.lightGray },
      { x: 36, y: 20, color: BANNER_COLORS.lightGray },
      { x: 40, y: 20, color: BANNER_COLORS.lightGray },
      { x: 44, y: 20, color: BANNER_COLORS.lightGray },
      { x: 48, y: 20, color: BANNER_COLORS.lightGray },
      { x: 52, y: 20, color: BANNER_COLORS.white },
      { x: 56, y: 20, color: BANNER_COLORS.white },
      // Row 7
      { x: 8, y: 24, color: BANNER_COLORS.white },
      { x: 12, y: 24, color: BANNER_COLORS.white },
      { x: 16, y: 24, color: BANNER_COLORS.white },
      { x: 20, y: 24, color: BANNER_COLORS.white },
      { x: 24, y: 24, color: BANNER_COLORS.white },
      { x: 28, y: 24, color: BANNER_COLORS.white },
      { x: 32, y: 24, color: BANNER_COLORS.white },
      { x: 36, y: 24, color: BANNER_COLORS.white },
      { x: 40, y: 24, color: BANNER_COLORS.white },
      { x: 44, y: 24, color: BANNER_COLORS.white },
      { x: 48, y: 24, color: BANNER_COLORS.white },
      // Row 8
      { x: 12, y: 28, color: BANNER_COLORS.white },
      { x: 16, y: 28, color: BANNER_COLORS.white },
      { x: 20, y: 28, color: BANNER_COLORS.white },
      { x: 24, y: 28, color: BANNER_COLORS.white },
      { x: 28, y: 28, color: BANNER_COLORS.white },
      { x: 32, y: 28, color: BANNER_COLORS.white },
      { x: 36, y: 28, color: BANNER_COLORS.white },
      { x: 40, y: 28, color: BANNER_COLORS.white },
    ],
  },
};

/**
 * CLOUD ELEMENT DEFINITIONS
 */
export const CLOUD_ELEMENTS: EnvironmentalElement[] = [
  {
    id: 'cloud-small-1',
    type: 'environmental',
    name: 'Small Cloud',
    layer: 'atmospheric',
    zIndex: 5,
    renderMethod: 'css-shadow',
    dimensions: {
      width: 32,
      height: 16,
    },
    position: {
      x: 0, // Will spawn off-screen left
      y: 20, // 20% from top
    },
    frames: [
      {
        id: 'cloud-frame-1',
        data: 'CLOUD_SPRITES.small', // Reference to sprite data
        duration: 1000,
      },
      {
        id: 'cloud-frame-2',
        data: 'CLOUD_SPRITES.small', // Slightly morphed
        duration: 1000,
      },
      {
        id: 'cloud-frame-3',
        data: 'CLOUD_SPRITES.small', // Return to base
        duration: 1000,
      },
    ],
    animation: {
      type: 'loop',
      fps: 1, // Very slow morph
      duration: 3000,
    },
    colors: {
      primary: BANNER_COLORS.white,
      secondary: BANNER_COLORS.lightGray,
      outline: '#DDDDDD',
    },
    movement: {
      type: 'horizontal',
      speed: 15, // Slow drift across screen
      pattern: 'sine-wave',
      amplitude: 5, // Gentle vertical bobbing
    },
    spawn: {
      chance: 0.3,
      maxConcurrent: 5,
      respawnDelay: 10000, // 10 seconds between spawns
    },
    timePreference: ['morning', 'afternoon'],
    weatherPreference: ['clear', 'cloudy'],
  },
  
  {
    id: 'cloud-medium-1',
    type: 'environmental',
    name: 'Medium Cloud',
    layer: 'atmospheric',
    zIndex: 4,
    renderMethod: 'css-shadow',
    dimensions: {
      width: 48,
      height: 24,
    },
    position: {
      x: 0,
      y: 15,
    },
    frames: [
      {
        id: 'cloud-frame-1',
        data: 'CLOUD_SPRITES.medium',
        duration: 1500,
      },
      {
        id: 'cloud-frame-2',
        data: 'CLOUD_SPRITES.medium',
        duration: 1500,
      },
    ],
    animation: {
      type: 'loop',
      fps: 0.7,
      duration: 3000,
    },
    colors: {
      primary: BANNER_COLORS.white,
      secondary: BANNER_COLORS.lightGray,
      outline: '#DDDDDD',
    },
    movement: {
      type: 'horizontal',
      speed: 10,
      pattern: 'sine-wave',
      amplitude: 8,
    },
    spawn: {
      chance: 0.2,
      maxConcurrent: 3,
      respawnDelay: 15000,
    },
    timePreference: ['morning', 'afternoon', 'evening'],
    weatherPreference: ['clear', 'cloudy'],
  },
  
  {
    id: 'cloud-large-1',
    type: 'environmental',
    name: 'Large Cloud',
    layer: 'atmospheric',
    zIndex: 3,
    renderMethod: 'css-shadow',
    dimensions: {
      width: 64,
      height: 32,
    },
    position: {
      x: 0,
      y: 10,
    },
    frames: [
      {
        id: 'cloud-frame-1',
        data: 'CLOUD_SPRITES.large',
        duration: 2000,
      },
      {
        id: 'cloud-frame-2',
        data: 'CLOUD_SPRITES.large',
        duration: 2000,
      },
    ],
    animation: {
      type: 'loop',
      fps: 0.5,
      duration: 4000,
    },
    colors: {
      primary: BANNER_COLORS.white,
      secondary: BANNER_COLORS.lightGray,
      outline: '#DDDDDD',
    },
    movement: {
      type: 'horizontal',
      speed: 5,
      pattern: 'sine-wave',
      amplitude: 12,
    },
    spawn: {
      chance: 0.1,
      maxConcurrent: 2,
      respawnDelay: 30000,
    },
    timePreference: ['morning', 'afternoon'],
    weatherPreference: ['clear', 'cloudy'],
  },
];

/**
 * STAR SPRITE DEFINITIONS
 * 
 * Method: SVG for clean rendering
 * Size: 8x8px, 12x12px, 16x16px
 * Animation: Twinkle (opacity fade)
 */
export const STAR_SPRITES: Record<string, SVGRectSprite> = {
  tiny: {
    width: 8,
    height: 8,
    viewBox: '0 0 8 8',
    rects: [
      // Cross pattern
      { x: 3, y: 0, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 0, y: 3, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 3, y: 3, width: 2, height: 2, fill: BANNER_COLORS.yellow },
      { x: 6, y: 3, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 3, y: 6, width: 2, height: 2, fill: BANNER_COLORS.white },
    ],
  },
  
  small: {
    width: 12,
    height: 12,
    viewBox: '0 0 12 12',
    rects: [
      // Larger cross with center glow
      { x: 5, y: 0, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 0, y: 5, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 4, y: 4, width: 4, height: 4, fill: BANNER_COLORS.yellow },
      { x: 10, y: 5, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 5, y: 10, width: 2, height: 2, fill: BANNER_COLORS.white },
    ],
  },
  
  medium: {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    rects: [
      // 8-pointed star
      { x: 7, y: 0, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 0, y: 7, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 6, y: 6, width: 4, height: 4, fill: BANNER_COLORS.yellow },
      { x: 14, y: 7, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 7, y: 14, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 2, y: 2, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 12, y: 2, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 2, y: 12, width: 2, height: 2, fill: BANNER_COLORS.white },
      { x: 12, y: 12, width: 2, height: 2, fill: BANNER_COLORS.white },
    ],
  },
};

/**
 * STAR ELEMENT DEFINITIONS
 */
export const STAR_ELEMENTS: EnvironmentalElement[] = [
  {
    id: 'star-tiny-1',
    type: 'environmental',
    name: 'Tiny Twinkling Star',
    layer: 'atmospheric',
    zIndex: 3,
    renderMethod: 'svg-rect',
    dimensions: {
      width: 8,
      height: 8,
    },
    position: {
      x: Math.random() * 100, // Random position
      y: Math.random() * 40, // Upper 40% of banner
    },
    frames: [
      {
        id: 'star-bright',
        data: 'STAR_SPRITES.tiny',
        duration: 1000,
      },
      {
        id: 'star-dim',
        data: 'STAR_SPRITES.tiny', // Same but with opacity change
        duration: 1500,
      },
    ],
    animation: {
      type: 'loop',
      fps: 1,
      duration: 2500,
    },
    colors: {
      primary: BANNER_COLORS.yellow,
      secondary: BANNER_COLORS.white,
    },
    movement: {
      type: 'stationary',
      speed: 0,
    },
    spawn: {
      chance: 1.0, // Always spawn
      maxConcurrent: 15,
      respawnDelay: 0,
    },
    timePreference: ['evening', 'night'],
    weatherPreference: ['clear'],
  },
  
  {
    id: 'star-small-1',
    type: 'environmental',
    name: 'Small Twinkling Star',
    layer: 'atmospheric',
    zIndex: 4,
    renderMethod: 'svg-rect',
    dimensions: {
      width: 12,
      height: 12,
    },
    position: {
      x: Math.random() * 100,
      y: Math.random() * 30,
    },
    frames: [
      {
        id: 'star-bright',
        data: 'STAR_SPRITES.small',
        duration: 800,
      },
      {
        id: 'star-dim',
        data: 'STAR_SPRITES.small',
        duration: 1200,
      },
    ],
    animation: {
      type: 'loop',
      fps: 1.2,
      duration: 2000,
    },
    colors: {
      primary: BANNER_COLORS.yellow,
      secondary: BANNER_COLORS.white,
    },
    movement: {
      type: 'stationary',
      speed: 0,
    },
    spawn: {
      chance: 0.8,
      maxConcurrent: 8,
      respawnDelay: 0,
    },
    timePreference: ['evening', 'night'],
    weatherPreference: ['clear'],
  },
  
  {
    id: 'star-medium-1',
    type: 'environmental',
    name: 'Medium Twinkling Star',
    layer: 'atmospheric',
    zIndex: 5,
    renderMethod: 'svg-rect',
    dimensions: {
      width: 16,
      height: 16,
    },
    position: {
      x: Math.random() * 100,
      y: Math.random() * 25,
    },
    frames: [
      {
        id: 'star-bright',
        data: 'STAR_SPRITES.medium',
        duration: 600,
      },
      {
        id: 'star-dim',
        data: 'STAR_SPRITES.medium',
        duration: 1000,
      },
    ],
    animation: {
      type: 'loop',
      fps: 1.5,
      duration: 1600,
    },
    colors: {
      primary: BANNER_COLORS.yellow,
      secondary: BANNER_COLORS.white,
    },
    movement: {
      type: 'stationary',
      speed: 0,
    },
    spawn: {
      chance: 0.5,
      maxConcurrent: 4,
      respawnDelay: 0,
    },
    timePreference: ['evening', 'night'],
    weatherPreference: ['clear'],
  },
];

/**
 * RAIN DROPLET CONFIGURATION
 * 
 * Method: Procedural CSS particles
 * Character: | (vertical line)
 * Color: Cyan
 */
export const RAIN_ELEMENT: EnvironmentalElement = {
  id: 'rain-system',
  type: 'environmental',
  name: 'Rain',
  layer: 'atmospheric',
  zIndex: 25,
  renderMethod: 'css-shape',
  dimensions: {
    width: 2,
    height: 8,
  },
  position: {
    x: 0,
    y: 0,
  },
  colors: {
    primary: BANNER_COLORS.cyan,
  },
  movement: {
    type: 'vertical',
    speed: 120, // Fast falling
    pattern: 'linear',
  },
  particleSystem: {
    particleCount: 50,
    particleLifespan: 3000,
    emissionRate: 20, // 20 drops per second
    particleSize: { min: 1, max: 3 },
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1, // Only one rain system
    respawnDelay: 0,
  },
  weatherPreference: ['rainy', 'stormy'],
};

/**
 * SNOW FLAKE CONFIGURATION
 */
export const SNOW_ELEMENT: EnvironmentalElement = {
  id: 'snow-system',
  type: 'environmental',
  name: 'Snow',
  layer: 'atmospheric',
  zIndex: 25,
  renderMethod: 'css-shape',
  dimensions: {
    width: 4,
    height: 4,
  },
  position: {
    x: 0,
    y: 0,
  },
  colors: {
    primary: BANNER_COLORS.white,
  },
  movement: {
    type: 'diagonal',
    speed: 30, // Slow drift
    pattern: 'random-drift',
    amplitude: 20, // Horizontal drift range
  },
  particleSystem: {
    particleCount: 30,
    particleLifespan: 5000,
    emissionRate: 10,
    particleSize: { min: 2, max: 6 },
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  weatherPreference: ['snowy'],
  seasonPreference: ['winter'],
};

/**
 * FOG/MIST CONFIGURATION
 */
export const FOG_ELEMENT: EnvironmentalElement = {
  id: 'fog-system',
  type: 'environmental',
  name: 'Fog',
  layer: 'atmospheric',
  zIndex: 2,
  renderMethod: 'css-shape',
  dimensions: {
    width: 200,
    height: 60,
  },
  position: {
    x: 0,
    y: 60, // Bottom 40% of banner
  },
  colors: {
    primary: '#FFFFFF', // White with low opacity
  },
  movement: {
    type: 'horizontal',
    speed: 5, // Very slow
    pattern: 'linear',
  },
  spawn: {
    chance: 0.5,
    maxConcurrent: 3,
    respawnDelay: 15000,
  },
  timePreference: ['morning', 'evening'],
  weatherPreference: ['cloudy', 'rainy'],
};

/**
 * FIREFLY CONFIGURATION (for evening/night)
 */
export const FIREFLY_ELEMENT: EnvironmentalElement = {
  id: 'firefly-system',
  type: 'environmental',
  name: 'Fireflies',
  layer: 'atmospheric',
  zIndex: 15,
  renderMethod: 'css-shape',
  dimensions: {
    width: 3,
    height: 3,
  },
  position: {
    x: 0,
    y: 0,
  },
  frames: [
    {
      id: 'glow-on',
      data: 'circle',
      duration: 500,
    },
    {
      id: 'glow-off',
      data: 'circle',
      duration: 800,
    },
  ],
  animation: {
    type: 'loop',
    fps: 2,
    duration: 1300,
  },
  colors: {
    primary: BANNER_COLORS.yellow,
  },
  movement: {
    type: 'floating',
    speed: 15,
    pattern: 'random-drift',
    amplitude: 30,
  },
  particleSystem: {
    particleCount: 10,
    particleLifespan: 8000,
    emissionRate: 2,
    particleSize: { min: 2, max: 4 },
  },
  spawn: {
    chance: 0.7,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  timePreference: ['evening', 'night'],
  weatherPreference: ['clear'],
  seasonPreference: ['summer'],
};

/**
 * AURORA BOREALIS CONFIGURATION (rare, night only)
 */
export const AURORA_ELEMENT: EnvironmentalElement = {
  id: 'aurora',
  type: 'environmental',
  name: 'Aurora Borealis',
  layer: 'background',
  zIndex: 1,
  renderMethod: 'css-shape',
  dimensions: {
    width: 400,
    height: 80,
  },
  position: {
    x: 0,
    y: 0,
  },
  frames: [
    {
      id: 'aurora-wave-1',
      data: 'gradient-wave',
      duration: 2000,
    },
    {
      id: 'aurora-wave-2',
      data: 'gradient-wave',
      duration: 2000,
    },
    {
      id: 'aurora-wave-3',
      data: 'gradient-wave',
      duration: 2000,
    },
  ],
  animation: {
    type: 'loop',
    fps: 0.5, // Very slow
    duration: 6000,
  },
  colors: {
    primary: BANNER_COLORS.lightGreen,
    secondary: BANNER_COLORS.lightBlue,
    accent: BANNER_COLORS.lightMagenta,
  },
  movement: {
    type: 'stationary',
    speed: 0,
  },
  spawn: {
    chance: 0.05, // Very rare - 5% chance
    maxConcurrent: 1,
    respawnDelay: 300000, // 5 minutes
  },
  timePreference: ['night'],
  weatherPreference: ['clear'],
  seasonPreference: ['winter'],
};

/**
 * LIGHTNING FLASH CONFIGURATION
 */
export const LIGHTNING_ELEMENT: EnvironmentalElement = {
  id: 'lightning',
  type: 'environmental',
  name: 'Lightning',
  layer: 'atmospheric',
  zIndex: 50, // Very high
  renderMethod: 'css-shape',
  dimensions: {
    width: 400,
    height: 120,
  },
  position: {
    x: 0,
    y: 0,
  },
  frames: [
    {
      id: 'flash',
      data: 'screen-overlay',
      duration: 100,
    },
  ],
  animation: {
    type: 'once',
    fps: 10,
    duration: 100,
  },
  colors: {
    primary: BANNER_COLORS.white,
  },
  movement: {
    type: 'stationary',
    speed: 0,
  },
  spawn: {
    chance: 0.1, // 10% chance when stormy
    maxConcurrent: 1,
    respawnDelay: 5000, // At least 5 seconds between strikes
  },
  weatherPreference: ['stormy'],
};

/**
 * FLOATING LEAVES (AUTUMN)
 */
export const LEAF_ELEMENT: EnvironmentalElement = {
  id: 'falling-leaves',
  type: 'environmental',
  name: 'Autumn Leaves',
  layer: 'atmospheric',
  zIndex: 20,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 8,
    height: 8,
  },
  position: {
    x: 0,
    y: 0,
  },
  colors: {
    primary: BANNER_COLORS.brown,
    secondary: '#FF8C00', // Orange
    accent: BANNER_COLORS.red,
  },
  movement: {
    type: 'diagonal',
    speed: 25,
    pattern: 'sine-wave',
    amplitude: 15,
  },
  particleSystem: {
    particleCount: 15,
    particleLifespan: 6000,
    emissionRate: 3,
    particleSize: { min: 6, max: 10 },
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  seasonPreference: ['autumn'],
};

/**
 * CHERRY BLOSSOMS (SPRING)
 */
export const CHERRY_BLOSSOM_ELEMENT: EnvironmentalElement = {
  id: 'cherry-blossoms',
  type: 'environmental',
  name: 'Cherry Blossoms',
  layer: 'atmospheric',
  zIndex: 20,
  renderMethod: 'svg-rect',
  dimensions: {
    width: 6,
    height: 6,
  },
  position: {
    x: 0,
    y: 0,
  },
  colors: {
    primary: '#FFB7C5', // Light pink
    secondary: BANNER_COLORS.white,
  },
  movement: {
    type: 'diagonal',
    speed: 20,
    pattern: 'sine-wave',
    amplitude: 20,
  },
  particleSystem: {
    particleCount: 20,
    particleLifespan: 7000,
    emissionRate: 4,
    particleSize: { min: 4, max: 8 },
  },
  spawn: {
    chance: 1.0,
    maxConcurrent: 1,
    respawnDelay: 0,
  },
  seasonPreference: ['spring'],
};

/**
 * Export all environmental elements
 */
export const ALL_ENVIRONMENTAL_ELEMENTS: EnvironmentalElement[] = [
  ...CLOUD_ELEMENTS,
  ...STAR_ELEMENTS,
  RAIN_ELEMENT,
  SNOW_ELEMENT,
  FOG_ELEMENT,
  FIREFLY_ELEMENT,
  AURORA_ELEMENT,
  LIGHTNING_ELEMENT,
  LEAF_ELEMENT,
  CHERRY_BLOSSOM_ELEMENT,
];
