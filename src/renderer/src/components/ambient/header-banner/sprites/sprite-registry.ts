// ============================================================================
// SPRITE REGISTRY - Maps element IDs to actual sprite data
// ============================================================================

import type { SVGRectSprite, CSSBoxShadowSprite } from '../types';
import { 
  CASTLE_SPRITE, 
  MOUNTAIN_SPRITE, 
  CITY_SKYLINE_SPRITE,
  RUINS_SPRITE,
  FOREST_SPRITE,
  TOWER_SPRITE,
  BRIDGE_SPRITE,
  COLUMNS_SPRITE
} from '../config/architectural-elements';

import {
  CLOUD_SPRITES,
  STAR_SPRITES,
  // Note: These individual sprites don't exist yet, we'll need to create them or use the multi-sprite versions
} from '../config/environmental-elements';

import {
  DRAGON_SPRITES,
  KNIGHT_SPRITES,
  WIZARD_SPRITES,
  BIRD_SPRITES,
  CAT_SPRITES,
  GHOST_SPRITES,
  MERCHANT_SPRITES,
  BARD_SPRITES
} from '../config/character-elements';

import {
  LANTERN_SPRITES,
  FLAG_SPRITES,
  CANDLE_SPRITES,
  HOURGLASS_SPRITES,
  COMPASS_SPRITES,
  SCROLL_SPRITES
} from '../config/object-elements';

import {
  CLOCK_TOWER_SPRITES,
  WEATHER_VANE_SPRITES,
  WORD_COUNTER_SPRITES,
  MOOD_INDICATOR_SPRITES,
  PROGRESS_BAR_SPRITES
} from '../config/interactive-elements';

/**
 * Sprite Registry
 * Maps element IDs to their actual sprite data
 */
export const SPRITE_REGISTRY: Record<string, SVGRectSprite | CSSBoxShadowSprite> = {
  // Architectural Elements
  'medieval-castle': CASTLE_SPRITE,
  'mountain-range': MOUNTAIN_SPRITE,
  'city-skyline': CITY_SKYLINE_SPRITE,
  'ancient-ruins': RUINS_SPRITE,
  'forest-treeline': FOREST_SPRITE,
  'stone-tower': TOWER_SPRITE,
  'stone-bridge': BRIDGE_SPRITE,
  'stone-columns': COLUMNS_SPRITE,
  
  // Environmental Elements (using first frame of multi-sprite versions)
  'fluffy-cloud': CLOUD_SPRITES.small,
  'twinkling-star': STAR_SPRITES.small,
  'rain-drop': CLOUD_SPRITES.small, // Placeholder - will need to create rain sprite
  'snowflake': CLOUD_SPRITES.small, // Placeholder - will need to create snow sprite
  'fog-patch': CLOUD_SPRITES.small, // Placeholder - will need to create fog sprite
  'firefly': STAR_SPRITES.small, // Placeholder - will need to create firefly sprite
  'aurora-borealis': STAR_SPRITES.small, // Placeholder - will need to create aurora sprite
  'lightning-bolt': STAR_SPRITES.small, // Placeholder - will need to create lightning sprite
  'falling-leaf': STAR_SPRITES.small, // Placeholder - will need to create leaf sprite
  'cherry-blossom': STAR_SPRITES.small, // Placeholder - will need to create blossom sprite
  
  // Character Elements (using first frame of multi-sprite versions)
  'flying-dragon': DRAGON_SPRITES.flying,
  'marching-knight': KNIGHT_SPRITES.walk1,
  'floating-wizard': WIZARD_SPRITES.float1,
  'flying-bird': BIRD_SPRITES.wingsUp,
  'walking-cat': CAT_SPRITES.walk1,
  'floating-ghost': GHOST_SPRITES,
  'traveling-merchant': MERCHANT_SPRITES,
  'wandering-bard': BARD_SPRITES,
  
  // Object Elements (using first frame of multi-sprite versions)
  'hanging-lantern': LANTERN_SPRITES.frame,
  'castle-flag': FLAG_SPRITES.wave1,
  'window-candle': CANDLE_SPRITES.flame1,
  'time-hourglass': HOURGLASS_SPRITES.full,
  'navigation-compass': COMPASS_SPRITES.north,
  'ancient-scroll': SCROLL_SPRITES.closed,
  
  // Interactive Elements (using first frame of multi-sprite versions)
  'clock-tower': CLOCK_TOWER_SPRITES.hour1,
  'weather-vane': WEATHER_VANE_SPRITES.north,
  'word-counter': WORD_COUNTER_SPRITES.display,
  'mood-indicator': MOOD_INDICATOR_SPRITES.happy,
  'progress-bar': PROGRESS_BAR_SPRITES.empty,
  
  // === NEW FRAME ID ENTRIES (add these) ===
  // Ghost frames
  'ghost-sprite-1': GHOST_SPRITES,
  'ghost-sprite-2': GHOST_SPRITES,
  'ghost-float-1': GHOST_SPRITES,
  'ghost-float-2': GHOST_SPRITES,
  
  // Merchant frames
  'merchant-sprite-1': MERCHANT_SPRITES,
  'merchant-sprite-2': MERCHANT_SPRITES,
  'merchant-walk-1': MERCHANT_SPRITES,
  'merchant-walk-2': MERCHANT_SPRITES,
  
  // Bard frames
  'bard-sprite-1': BARD_SPRITES,
  'bard-sprite-2': BARD_SPRITES,
  'bard-play-1': BARD_SPRITES,
  'bard-play-2': BARD_SPRITES,
  
  // Dragon frames
  'dragon-sprite-1': DRAGON_SPRITES.flying,
  'dragon-sprite-2': DRAGON_SPRITES.flying,
  'dragon-sprite-3': DRAGON_SPRITES.flying,
  'dragon-sprite-4': DRAGON_SPRITES.flying,
  'dragon-fly-1': DRAGON_SPRITES.flying,
  'dragon-fly-2': DRAGON_SPRITES.flying,
  'dragon-fly-3': DRAGON_SPRITES.flying,
  'dragon-fly-4': DRAGON_SPRITES.flying,
  
  // Knight frames
  'knight-sprite-1': KNIGHT_SPRITES.walk1,
  'knight-sprite-2': KNIGHT_SPRITES.walk2,
  'knight-march-1': KNIGHT_SPRITES.walk1,
  'knight-march-2': KNIGHT_SPRITES.walk2,
  
  // Wizard frames
  'wizard-sprite-1': WIZARD_SPRITES.float1,
  'wizard-sprite-2': WIZARD_SPRITES.float2,
  'wizard-float-1': WIZARD_SPRITES.float1,
  'wizard-float-2': WIZARD_SPRITES.float2,
  
  // Bird frames
  'bird-sprite-1': BIRD_SPRITES.wingsUp,
  'bird-sprite-2': BIRD_SPRITES.wingsDown,
  'bird-fly-1': BIRD_SPRITES.wingsUp,
  'bird-fly-2': BIRD_SPRITES.wingsDown,
  
  // Cat frames
  'cat-sprite-1': CAT_SPRITES.walk1,
  'cat-sprite-2': CAT_SPRITES.walk2,
  'cat-walk-1': CAT_SPRITES.walk1,
  'cat-walk-2': CAT_SPRITES.walk2,
  
  // Flag frames
  'flag-wave-1': FLAG_SPRITES.wave1,
  'flag-wave-2': FLAG_SPRITES.wave2,
  'flag-frame-1': FLAG_SPRITES.frame,
  'flag-frame-2': FLAG_SPRITES.frame,
  
  // Lantern frames
  'lantern-glow-1': LANTERN_SPRITES.glow1,
  'lantern-glow-2': LANTERN_SPRITES.glow2,
  'lantern-glow-3': LANTERN_SPRITES.glow3,
  'lantern-flicker-1': LANTERN_SPRITES.flicker1,
  'lantern-flicker-2': LANTERN_SPRITES.flicker2,
  'lantern-flicker-3': LANTERN_SPRITES.flicker3,
  
  // Candle frames
  'candle-flicker-1': CANDLE_SPRITES.flame1,
  'candle-flicker-2': CANDLE_SPRITES.flame2,
  'candle-flicker-3': CANDLE_SPRITES.flame3,
  'candle-bright': CANDLE_SPRITES.bright,
  'candle-medium': CANDLE_SPRITES.medium,
  'candle-dim': CANDLE_SPRITES.dim,
  
  // Hourglass frames
  'hourglass-full': HOURGLASS_SPRITES.full,
  'hourglass-half': HOURGLASS_SPRITES.half,
  'hourglass-empty': HOURGLASS_SPRITES.empty,
  'hourglass-flip': HOURGLASS_SPRITES.flip,
  
  // Compass frames
  'compass-north': COMPASS_SPRITES.north,
  'compass-east': COMPASS_SPRITES.east,
  'compass-south': COMPASS_SPRITES.south,
  'compass-west': COMPASS_SPRITES.west,
  'compass-spin-1': COMPASS_SPRITES.spin1,
  'compass-spin-2': COMPASS_SPRITES.spin2,
  'compass-spin-3': COMPASS_SPRITES.spin3,
  'compass-spin-4': COMPASS_SPRITES.spin4,
  
  // Scroll frames
  'scroll-closed': SCROLL_SPRITES.closed,
  'scroll-opening': SCROLL_SPRITES.opening,
  'scroll-open': SCROLL_SPRITES.open,
  'scroll-unfurl-1': SCROLL_SPRITES.unfurl1,
  'scroll-unfurl-2': SCROLL_SPRITES.unfurl2,
  'scroll-unfurl-3': SCROLL_SPRITES.unfurl3,
};

/**
 * Get sprite data by element ID
 */
export function getSpriteData(elementId: string): SVGRectSprite | CSSBoxShadowSprite | null {
  const spriteData = SPRITE_REGISTRY[elementId];
  if (spriteData) {
    return spriteData;
  } else {
    console.warn('getSpriteData: No sprite found for', elementId);
    return null;
  }
}

/**
 * Get sprite data by frame ID (for animations)
 */
/**
 * Get sprite data for a specific frame ID
 * Handles multiple frame ID formats:
 * 1. Direct lookup: "floating-ghost"
 * 2. Dot notation: "FLAG_SPRITES.wave1"
 * 3. Dash notation: "ghost-sprite-1"
 */
export function getFrameSpriteData(frameId: string): SVGRectSprite | CSSBoxShadowSprite | null {
  // STEP 1: Try direct lookup in registry
  let spriteData = SPRITE_REGISTRY[frameId];
  if (spriteData) {
    return spriteData;
  }
  
  // STEP 2: Handle dot notation (FLAG_SPRITES.wave1, HOURGLASS_SPRITES.full)
  if (frameId.includes('.')) {
    const [spriteName, frameName] = frameId.split('.');
    
    // Map sprite constant names to sprite data
    const spriteNameMap: Record<string, any> = {
      'FLAG_SPRITES': FLAG_SPRITES,
      'LANTERN_SPRITES': LANTERN_SPRITES,
      'CANDLE_SPRITES': CANDLE_SPRITES,
      'HOURGLASS_SPRITES': HOURGLASS_SPRITES,
      'COMPASS_SPRITES': COMPASS_SPRITES,
      'SCROLL_SPRITES': SCROLL_SPRITES,
      'DRAGON_SPRITES': DRAGON_SPRITES,
      'KNIGHT_SPRITES': KNIGHT_SPRITES,
      'WIZARD_SPRITES': WIZARD_SPRITES,
      'BIRD_SPRITES': BIRD_SPRITES,
      'CAT_SPRITES': CAT_SPRITES,
      'GHOST_SPRITES': GHOST_SPRITES,
      'MERCHANT_SPRITES': MERCHANT_SPRITES,
      'BARD_SPRITES': BARD_SPRITES,
      'CLOUD_SPRITES': CLOUD_SPRITES,
      'STAR_SPRITES': STAR_SPRITES,
      'CLOCK_TOWER_SPRITES': CLOCK_TOWER_SPRITES,
      'WEATHER_VANE_SPRITES': WEATHER_VANE_SPRITES,
      'WORD_COUNTER_SPRITES': WORD_COUNTER_SPRITES,
      'MOOD_INDICATOR_SPRITES': MOOD_INDICATOR_SPRITES,
      'PROGRESS_BAR_SPRITES': PROGRESS_BAR_SPRITES,
    };
    
    const spriteCollection = spriteNameMap[spriteName];
    if (spriteCollection) {
      // If it's an object with frame properties (like FLAG_SPRITES.wave1)
      if (typeof spriteCollection === 'object' && frameName in spriteCollection) {
        spriteData = spriteCollection[frameName];
        return spriteData;
      }
      // If the sprite collection itself is the sprite data (single frame)
      if ('width' in spriteCollection && 'height' in spriteCollection) {
        return spriteCollection;
      }
    }
  }

  // STEP 3: Handle dash notation (ghost-sprite-1, merchant-sprite-2)
  // Try to map to base element ID
  const elementIdMap: Record<string, string> = {
    // Ghost character frames
    'ghost-sprite-1': 'floating-ghost',
    'ghost-sprite-2': 'floating-ghost',
    'ghost-float-1': 'floating-ghost',
    'ghost-float-2': 'floating-ghost',
    
    // Merchant character frames
    'merchant-sprite-1': 'traveling-merchant',
    'merchant-sprite-2': 'traveling-merchant',
    'merchant-walk-1': 'traveling-merchant',
    'merchant-walk-2': 'traveling-merchant',
    
    // Bard character frames
    'bard-sprite-1': 'wandering-bard',
    'bard-sprite-2': 'wandering-bard',
    'bard-play-1': 'wandering-bard',
    'bard-play-2': 'wandering-bard',
    
    // Dragon character frames
    'dragon-sprite-1': 'flying-dragon',
    'dragon-sprite-2': 'flying-dragon',
    'dragon-sprite-3': 'flying-dragon',
    'dragon-sprite-4': 'flying-dragon',
    'dragon-fly-1': 'flying-dragon',
    'dragon-fly-2': 'flying-dragon',
    'dragon-fly-3': 'flying-dragon',
    'dragon-fly-4': 'flying-dragon',
    
    // Knight character frames
    'knight-sprite-1': 'marching-knight',
    'knight-sprite-2': 'marching-knight',
    'knight-march-1': 'marching-knight',
    'knight-march-2': 'marching-knight',
    
    // Wizard character frames
    'wizard-sprite-1': 'floating-wizard',
    'wizard-sprite-2': 'floating-wizard',
    'wizard-float-1': 'floating-wizard',
    'wizard-float-2': 'floating-wizard',
    
    // Bird character frames
    'bird-sprite-1': 'flying-bird',
    'bird-sprite-2': 'flying-bird',
    'bird-fly-1': 'flying-bird',
    'bird-fly-2': 'flying-bird',
    
    // Cat character frames
    'cat-sprite-1': 'walking-cat',
    'cat-sprite-2': 'walking-cat',
    'cat-walk-1': 'walking-cat',
    'cat-walk-2': 'walking-cat',
    
    // Flag object frames
    'flag-wave-1': 'castle-flag',
    'flag-wave-2': 'castle-flag',
    'flag-frame-1': 'castle-flag',
    'flag-frame-2': 'castle-flag',
    
    // Lantern object frames
    'lantern-glow-1': 'hanging-lantern',
    'lantern-glow-2': 'hanging-lantern',
    'lantern-glow-3': 'hanging-lantern',
    'lantern-flicker-1': 'hanging-lantern',
    'lantern-flicker-2': 'hanging-lantern',
    'lantern-flicker-3': 'hanging-lantern',
    
    // Candle object frames
    'candle-flicker-1': 'window-candle',
    'candle-flicker-2': 'window-candle',
    'candle-flicker-3': 'window-candle',
    'candle-bright': 'window-candle',
    'candle-medium': 'window-candle',
    'candle-dim': 'window-candle',
    
    // Hourglass object frames
    'hourglass-full': 'time-hourglass',
    'hourglass-half': 'time-hourglass',
    'hourglass-empty': 'time-hourglass',
    'hourglass-flip': 'time-hourglass',
    
    // Compass object frames
    'compass-north': 'navigation-compass',
    'compass-east': 'navigation-compass',
    'compass-south': 'navigation-compass',
    'compass-west': 'navigation-compass',
    'compass-spin-1': 'navigation-compass',
    'compass-spin-2': 'navigation-compass',
    'compass-spin-3': 'navigation-compass',
    'compass-spin-4': 'navigation-compass',
    
    // Scroll object frames
    'scroll-closed': 'ancient-scroll',
    'scroll-opening': 'ancient-scroll',
    'scroll-open': 'ancient-scroll',
    'scroll-unfurl-1': 'ancient-scroll',
    'scroll-unfurl-2': 'ancient-scroll',
    'scroll-unfurl-3': 'ancient-scroll',
  };
  
  const baseElementId = elementIdMap[frameId];
  if (baseElementId) {
    spriteData = SPRITE_REGISTRY[baseElementId];
    if (spriteData) {
      return spriteData;
    }
  }
  
  // STEP 4: Try looking up the frame ID with common prefixes removed
  // e.g., "sprite-1" -> try base element
  const dashParts = frameId.split('-');
  if (dashParts.length > 2) {
    // Try without the last part: "ghost-sprite-1" -> "ghost-sprite"
    const withoutFrame = dashParts.slice(0, -1).join('-');
    spriteData = SPRITE_REGISTRY[withoutFrame];
    if (spriteData) {
      return spriteData;
    }
    
    // Try just the first part: "ghost-sprite-1" -> "ghost"
    const firstPart = dashParts[0];
    spriteData = SPRITE_REGISTRY[firstPart];
    if (spriteData) {
      return spriteData;
    }
  }
  
  console.warn(`getFrameSpriteData: No sprite found for frame ID: ${frameId}`);
  return null;
}

/**
 * Check if element has sprite data
 */
export function hasSpriteData(elementId: string): boolean {
  return elementId in SPRITE_REGISTRY;
}
