/**
 * VoxelSpriteEngine.ts
 * Renders RuneScape-style isometric voxel sprites on HTML5 Canvas
 */

export interface VoxelBlock {
  x: number;      // Voxel grid position
  y: number;      // Voxel grid position (height)
  z: number;      // Voxel grid position
  color: string;  // Hex color
  shade?: number; // 0-1, darkness multiplier for depth
}

export interface VoxelSprite {
  name: string;
  blocks: VoxelBlock[];
  width: number;   // Voxel grid width
  height: number;  // Voxel grid height
  depth: number;   // Voxel grid depth
  anchorX: number; // Pivot point for positioning
  anchorY: number;
}

export class VoxelSpriteEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private spriteCache: Map<string, ImageData> = new Map();
  
  // Isometric projection constants (RuneScape style)
  private readonly ISO_ANGLE = Math.atan(0.5); // 26.565 degrees
  private readonly VOXEL_SIZE = 8; // pixels per voxel face
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { 
      alpha: true,
      willReadFrequently: false // Performance optimization
    })!;
    
    // Disable anti-aliasing for pixel-perfect rendering
    this.ctx.imageSmoothingEnabled = false;
  }
  
  /**
   * Convert 3D voxel coordinates to 2D isometric screen coordinates
   */
  private voxelToIso(x: number, y: number, z: number): { x: number; y: number } {
    const isoX = (x - z) * this.VOXEL_SIZE;
    const isoY = (x + z) * (this.VOXEL_SIZE / 2) - (y * this.VOXEL_SIZE);
    return { x: isoX, y: isoY };
  }
  
  /**
   * Draw a single voxel face (cube side)
   */
  private drawVoxelFace(
    x: number, 
    y: number, 
    width: number, 
    height: number, 
    color: string,
    faceType: 'top' | 'left' | 'right'
  ): void {
    this.ctx.fillStyle = color;
    this.ctx.strokeStyle = '#000000';
    this.ctx.lineWidth = 1;
    
    this.ctx.beginPath();
    
    if (faceType === 'top') {
      // Draw diamond shape (top of cube)
      this.ctx.moveTo(x, y);
      this.ctx.lineTo(x + width / 2, y + height / 2);
      this.ctx.lineTo(x, y + height);
      this.ctx.lineTo(x - width / 2, y + height / 2);
      this.ctx.closePath();
    } else if (faceType === 'left') {
      // Draw left parallelogram
      this.ctx.moveTo(x, y);
      this.ctx.lineTo(x - width / 2, y + height / 2);
      this.ctx.lineTo(x - width / 2, y + height / 2 + height);
      this.ctx.lineTo(x, y + height);
      this.ctx.closePath();
    } else if (faceType === 'right') {
      // Draw right parallelogram
      this.ctx.moveTo(x, y);
      this.ctx.lineTo(x + width / 2, y + height / 2);
      this.ctx.lineTo(x + width / 2, y + height / 2 + height);
      this.ctx.lineTo(x, y + height);
      this.ctx.closePath();
    }
    
    this.ctx.fill();
    this.ctx.stroke();
  }
  
  /**
   * Shade color based on face orientation (RuneScape lighting)
   */
  private shadeColor(color: string, face: 'top' | 'left' | 'right'): string {
    const multipliers = {
      top: 1.0,      // Brightest (facing up)
      left: 0.7,     // Medium (facing left)
      right: 0.85,   // Light (facing right)
    };
    
    const multiplier = multipliers[face];
    const hex = color.replace('#', '');
    const r = Math.floor(parseInt(hex.substr(0, 2), 16) * multiplier);
    const g = Math.floor(parseInt(hex.substr(2, 2), 16) * multiplier);
    const b = Math.floor(parseInt(hex.substr(4, 2), 16) * multiplier);
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }
  
  /**
   * Render a complete voxel sprite
   */
  public renderSprite(sprite: VoxelSprite, offsetX = 0, offsetY = 0): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Sort blocks back-to-front for proper isometric rendering
    const sortedBlocks = [...sprite.blocks].sort((a, b) => {
      // Sort by: z (back to front), then y (bottom to top), then x (left to right)
      if (a.z !== b.z) return a.z - b.z;
      if (a.y !== b.y) return a.y - b.y;
      return a.x - b.x;
    });
    
    // Draw each voxel
    sortedBlocks.forEach(block => {
      const iso = this.voxelToIso(block.x, block.y, block.z);
      const screenX = iso.x + offsetX + this.canvas.width / 2;
      const screenY = iso.y + offsetY + this.canvas.height / 2;
      
      const baseColor = block.color;
      const shade = block.shade || 1;
      
      // Draw three visible faces of the cube
      // Top face
      this.drawVoxelFace(
        screenX, 
        screenY, 
        this.VOXEL_SIZE, 
        this.VOXEL_SIZE / 2,
        this.shadeColor(baseColor, 'top'),
        'top'
      );
      
      // Left face
      this.drawVoxelFace(
        screenX,
        screenY + this.VOXEL_SIZE / 2,
        this.VOXEL_SIZE,
        this.VOXEL_SIZE,
        this.shadeColor(baseColor, 'left'),
        'left'
      );
      
      // Right face
      this.drawVoxelFace(
        screenX,
        screenY + this.VOXEL_SIZE / 2,
        this.VOXEL_SIZE,
        this.VOXEL_SIZE,
        this.shadeColor(baseColor, 'right'),
        'right'
      );
    });
    
    // Draw drop shadow (RuneScape style)
    this.drawDropShadow(sprite, offsetX, offsetY);
  }
  
  /**
   * Draw drop shadow beneath sprite
   */
  private drawDropShadow(sprite: VoxelSprite, offsetX: number, offsetY: number): void {
    // Find bottom-most blocks to calculate shadow position
    const maxY = Math.max(...sprite.blocks.map(b => b.y));
    
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    this.ctx.beginPath();
    
    // Simple ellipse shadow at base
    const shadowCenterX = this.canvas.width / 2 + offsetX;
    const shadowCenterY = this.canvas.height / 2 + offsetY + (maxY + 1) * this.VOXEL_SIZE;
    
    this.ctx.ellipse(
      shadowCenterX,
      shadowCenterY,
      sprite.width * 4,
      sprite.depth * 2,
      0,
      0,
      Math.PI * 2
    );
    
    this.ctx.fill();
  }
  
  /**
   * Cache rendered sprite as ImageData for performance
   */
  public cacheSprite(sprite: VoxelSprite, key: string): void {
    this.renderSprite(sprite);
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    this.spriteCache.set(key, imageData);
  }
  
  /**
   * Draw cached sprite (much faster than re-rendering)
   */
  public drawCachedSprite(key: string, x: number, y: number): void {
    const imageData = this.spriteCache.get(key);
    if (imageData) {
      this.ctx.putImageData(imageData, x, y);
    }
  }
  
  /**
   * Clear canvas
   */
  public clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  
  /**
   * Dispose of engine resources
   */
  public dispose(): void {
    // Clear canvas
    this.clear();
    
    // Clear sprite cache
    this.spriteCache.clear();
    
    // Nullify context (helps garbage collection)
    this.ctx = null as any;
    this.canvas = null as any;
    
    console.log('VoxelSpriteEngine disposed');
  }
}
