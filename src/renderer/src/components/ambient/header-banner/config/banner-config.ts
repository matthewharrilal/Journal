// ============================================================================
// HEADER BANNER CONFIGURATION
// ============================================================================

// import type { SceneConfig } from '../types';

/**
 * Banner dimensions
 */
export const BANNER_CONFIG = {
  /** Height of banner in pixels */
  height: 200,
  
  /** Minimum height for responsive design */
  minHeight: 120,
  
  /** Maximum height */
  maxHeight: 220,
  
  /** Responsive breakpoints */
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },
  
  /** Performance settings */
  performance: {
    maxElementsConcurrent: 30,
    targetFPS: 60,
    enableCulling: true, // Hide off-screen elements
    useRAF: true, // Use requestAnimationFrame
  },
  
  /** Layer z-index base values */
  layerZIndex: {
    background: 1,
    midground: 10,
    atmospheric: 20,
    character: 30,
    foreground: 40,
  },
} as const;

/**
 * Animation timing configurations
 */
export const ANIMATION_CONFIG = {
  /** Ambient loop speeds (slow animations) */
  ambient: {
    slow: 2, // FPS
    medium: 4,
    fast: 8,
  },
  
  /** Character animation speeds */
  character: {
    walk: 8, // FPS
    run: 12,
    fly: 10,
    idle: 2,
  },
  
  /** Environmental effect speeds */
  environmental: {
    clouds: 1, // Pixels per second
    rain: 100,
    snow: 30,
    fog: 5,
  },
} as const;

/**
 * Color palette - CGA/VGA inspired
 */
export const BANNER_COLORS = {
  // Base CGA palette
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
  
  // Extended palette for specific elements
  sky: {
    morning: '#87CEEB',
    afternoon: '#5FA8D3',
    evening: '#FF6B35',
    night: '#191970',
  },
  
  stone: {
    dark: '#333333',
    medium: '#666666',
    light: '#999999',
  },
  
  nature: {
    grass: '#228B22',
    tree: '#2D5016',
    leaf: '#90EE90',
  },
} as const;

/**
 * Pixel art rendering settings
 */
export const RENDERING_CONFIG = {
  /** Pixel size multiplier for scaling */
  pixelScale: 2,
  
  /** Enable crisp pixel rendering */
  crispRendering: true,
  
  /** CSS for crisp pixels */
  crispCSS: `
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
    -ms-interpolation-mode: nearest-neighbor;
  `,
} as const;
