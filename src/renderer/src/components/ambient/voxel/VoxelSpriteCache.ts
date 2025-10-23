/**
 * VoxelSpriteCache.ts
 * High-performance sprite caching system for voxel creatures
 */

import { VoxelSpriteEngine, VoxelSprite } from './VoxelSpriteEngine';
import { RUNESCAPE_SPRITE_LIBRARY } from './RuneScapeSpriteLibrary';

export class VoxelSpriteCache {
  private static instance: VoxelSpriteCache;
  private cache: Map<string, HTMLCanvasElement> = new Map();
  private offscreenCanvas: HTMLCanvasElement;
  private engine: VoxelSpriteEngine;
  
  private constructor() {
    // Create offscreen canvas for pre-rendering
    this.offscreenCanvas = document.createElement('canvas');
    this.offscreenCanvas.width = 128;
    this.offscreenCanvas.height = 128;
    
    // Initialize engine with offscreen canvas
    this.engine = new VoxelSpriteEngine(this.offscreenCanvas);
  }
  
  public static getInstance(): VoxelSpriteCache {
    if (!VoxelSpriteCache.instance) {
      VoxelSpriteCache.instance = new VoxelSpriteCache();
    }
    return VoxelSpriteCache.instance;
  }
  
  /**
   * Get or create cached sprite
   */
  public getSprite(spriteType: string, frameIndex: number = 0): HTMLCanvasElement {
    const key = `${spriteType}_${frameIndex}`;
    
    if (this.cache.has(key)) {
      return this.cache.get(key)!;
    }
    
    // Render sprite to offscreen canvas
    const sprite = RUNESCAPE_SPRITE_LIBRARY[spriteType];
    if (!sprite) {
      console.warn(`Sprite type "${spriteType}" not found in library`);
      return this.createEmptyCanvas();
    }
    
    this.engine.clear();
    this.engine.renderSprite(sprite, 0, 0);
    
    // Clone canvas for cache
    const cached = document.createElement('canvas');
    cached.width = this.offscreenCanvas.width;
    cached.height = this.offscreenCanvas.height;
    const ctx = cached.getContext('2d')!;
    ctx.drawImage(this.offscreenCanvas, 0, 0);
    
    this.cache.set(key, cached);
    return cached;
  }
  
  /**
   * Pre-cache all sprites at startup
   */
  public preCacheAll(): void {
    const spriteTypes = Object.keys(RUNESCAPE_SPRITE_LIBRARY);
    
    spriteTypes.forEach(spriteType => {
      // Cache both frames (0 and 1) for walk cycles
      this.getSprite(spriteType, 0);
      this.getSprite(spriteType, 1);
    });
    
    console.log(`Pre-cached ${spriteTypes.length * 2} voxel sprites`);
  }
  
  /**
   * Create empty canvas for missing sprites
   */
  private createEmptyCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    return canvas;
  }
  
  /**
   * Clear cache (use when switching themes)
   */
  public clear(): void {
    this.cache.clear();
  }
  
  /**
   * Get cache statistics
   */
  public getStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}
