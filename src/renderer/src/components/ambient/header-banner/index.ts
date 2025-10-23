// ============================================================================
// HEADER BANNER SYSTEM - Main Export
// ============================================================================

export { default as HeaderBannerManager } from './HeaderBannerManager';

// Layer components
export { default as BackgroundLayer } from './layers/BackgroundLayer';
export { default as MidgroundLayer } from './layers/MidgroundLayer';
export { default as AtmosphericLayer } from './layers/AtmosphericLayer';
export { default as CharacterLayer } from './layers/CharacterLayer';
export { default as ForegroundLayer } from './layers/ForegroundLayer';

// Sprite renderers
export { default as SpriteRenderer } from './sprites/sprite-renderer';
export { CSSBoxShadowRenderer } from './sprites/sprite-renderer';
export { SVGRectRenderer } from './sprites/sprite-renderer';
export { CSSShapeRenderer } from './sprites/sprite-renderer';
export { PNGSpriteRenderer } from './sprites/sprite-renderer';
export { ParticleRenderer } from './sprites/sprite-renderer';
export { AnimatedSpriteRenderer } from './sprites/sprite-renderer';
export { MultiSpriteRenderer } from './sprites/sprite-renderer';

// Configuration
export { BANNER_CONFIG } from './config/banner-config';
export { ANIMATION_CONFIG } from './config/banner-config';
export { BANNER_COLORS } from './config/banner-config';
export { RENDERING_CONFIG } from './config/banner-config';

// Element libraries
export { ALL_ENVIRONMENTAL_ELEMENTS } from './config/environmental-elements';
export { ALL_ARCHITECTURAL_ELEMENTS } from './config/architectural-elements';
export { ALL_CHARACTER_ELEMENTS } from './config/character-elements';
export { ALL_OBJECT_ELEMENTS } from './config/object-elements';
export { ALL_INTERACTIVE_ELEMENTS } from './config/interactive-elements';

// Types
export type {
  BannerElement,
  EnvironmentalElement,
  ArchitecturalElement,
  CharacterElement,
  ObjectElement,
  InteractiveElement,
  LayerConfig,
  SceneConfig,
  BannerState,
  AnimationFrame,
  RenderMethod,
  CSSBoxShadowSprite,
  SVGRectSprite,
} from './types';
