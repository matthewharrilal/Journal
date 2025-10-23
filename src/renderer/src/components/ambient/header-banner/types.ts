// ============================================================================
// CORE TYPE DEFINITIONS FOR HEADER BANNER SYSTEM
// ============================================================================

/**
 * Pixel art rendering method
 */
export type RenderMethod = 'css-shadow' | 'svg-rect' | 'png-sprite' | 'css-shape';

/**
 * Animation frame definition
 */
export interface AnimationFrame {
  /** Frame identifier */
  id: string;
  /** Frame data (depends on render method) */
  data: string | SVGElement | { x: number; y: number }[];
  /** Frame duration in milliseconds */
  duration: number;
}

/**
 * Base element interface - all banner elements extend this
 */
export interface BannerElement {
  /** Unique identifier */
  id: string;
  /** Element type */
  type: 'environmental' | 'architectural' | 'character' | 'object' | 'interactive';
  /** Display name */
  name: string;
  /** Which layer this element belongs to */
  layer: 'background' | 'midground' | 'atmospheric' | 'character' | 'foreground';
  /** Z-index within layer (higher = front) */
  zIndex: number;
  /** Rendering method */
  renderMethod: RenderMethod;
  /** Pixel dimensions */
  dimensions: {
    width: number;
    height: number;
  };
  /** Initial position (percentage based for responsiveness) */
  position: {
    x: number; // 0-100 (percentage of banner width)
    y: number; // 0-100 (percentage of banner height)
  };
  /** Animation frames (if animated) */
  frames?: AnimationFrame[];
  /** Animation configuration */
  animation?: {
    type: 'loop' | 'once' | 'idle' | 'triggered';
    fps: number;
    duration?: number; // Total duration in ms (for non-loop)
  };
  /** Color palette for this element */
  colors: {
    primary: string;
    secondary?: string;
    accent?: string;
    outline?: string;
  };
  /** Spawn configuration */
  spawn?: {
    chance: number; // 0-1
    maxConcurrent: number;
    respawnDelay: number; // milliseconds
  };
  /** Time of day preference */
  timePreference?: ('morning' | 'afternoon' | 'evening' | 'night')[];
  /** Weather preference */
  weatherPreference?: ('clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy')[];
  /** Season preference */
  seasonPreference?: ('spring' | 'summer' | 'autumn' | 'winter')[];
}

/**
 * Environmental element (clouds, fog, rain, etc.)
 */
export interface EnvironmentalElement extends BannerElement {
  type: 'environmental';
  /** Movement configuration */
  movement: {
    type: 'horizontal' | 'vertical' | 'diagonal' | 'floating' | 'stationary';
    speed: number; // pixels per second
    pattern?: 'linear' | 'sine-wave' | 'random-drift';
    amplitude?: number; // for sine-wave patterns
  };
  /** Particle system configuration (if applicable) */
  particleSystem?: {
    particleCount: number;
    particleLifespan: number; // milliseconds
    emissionRate: number; // particles per second
    particleSize: { min: number; max: number };
  };
}

/**
 * Architectural element (castle, mountains, buildings, etc.)
 */
export interface ArchitecturalElement extends BannerElement {
  type: 'architectural';
  /** Whether this element has parallax scrolling */
  parallax?: {
    enabled: boolean;
    factor: number; // 0-1 (0 = no movement, 1 = full speed)
  };
  /** Sub-elements (windows, doors, flags, etc.) */
  subElements?: {
    id: string;
    type: string;
    position: { x: number; y: number }; // relative to parent
    animation?: AnimationFrame[];
  }[];
}

/**
 * Character element (dragons, knights, creatures, etc.)
 */
export interface CharacterElement extends BannerElement {
  type: 'character';
  /** Movement behavior */
  behavior: {
    type: 'walk-across' | 'fly-across' | 'patrol' | 'wander' | 'stationary';
    speed: number;
    direction: 'left' | 'right' | 'up' | 'down' | 'random';
    pathEdge?: 'top' | 'bottom' | 'left' | 'right' | 'middle';
  };
  /** Interaction triggers */
  interactions?: {
    onHover?: string; // animation to play
    onClick?: string; // action to perform
    onIdle?: string; // animation after X seconds
  };
}

/**
 * Object element (lanterns, flags, props, etc.)
 */
export interface ObjectElement extends BannerElement {
  type: 'object';
  /** Physics properties (if applicable) */
  physics?: {
    gravity: boolean;
    sway: boolean;
    swayAmplitude?: number;
    swayFrequency?: number;
  };
}

/**
 * Interactive element (clock, weather vane, functional items)
 */
export interface InteractiveElement extends BannerElement {
  type: 'interactive';
  /** Functional properties */
  functionality: {
    type: 'clock' | 'counter' | 'indicator' | 'display';
    updateInterval: number; // milliseconds
    dataSource?: string; // what data to display
  };
}

/**
 * Layer configuration
 */
export interface LayerConfig {
  id: string;
  name: string;
  zIndex: number;
  opacity: number;
  blendMode?: string;
  elements: BannerElement[];
}

/**
 * Scene configuration - defines entire banner state
 */
export interface SceneConfig {
  id: string;
  name: string;
  /** Active layers in this scene */
  layers: LayerConfig[];
  /** Environmental conditions */
  conditions: {
    timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
    weather: 'clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
    season: 'spring' | 'summer' | 'autumn' | 'winter';
  };
  /** Background gradient/color */
  background: {
    type: 'solid' | 'gradient';
    colors: string[];
  };
  /** Transition configuration */
  transitions?: {
    enabled: boolean;
    duration: number; // milliseconds
    easing: string;
  };
}

/**
 * Sprite data structure for CSS box-shadow rendering
 */
export interface CSSBoxShadowSprite {
  width: number;
  height: number;
  pixels: {
    x: number;
    y: number;
    color: string;
  }[];
}

/**
 * Sprite data structure for SVG rendering
 */
export interface SVGRectSprite {
  width: number;
  height: number;
  viewBox: string;
  rects: {
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
  }[];
}

/**
 * Banner state management
 */
export interface BannerState {
  isActive: boolean;
  currentScene: SceneConfig;
  activeElements: Map<string, BannerElement>;
  performanceMetrics: {
    fps: number;
    elementCount: number;
    renderTime: number;
  };
}
