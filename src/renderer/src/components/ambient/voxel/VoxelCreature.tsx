/**
 * VoxelCreature.tsx
 * React component for rendering RuneScape-style voxel creatures
 */

import React, { useEffect, useRef } from 'react';
import { VoxelSpriteEngine } from './VoxelSpriteEngine';
import { RUNESCAPE_SPRITE_LIBRARY } from './RuneScapeSpriteLibrary';

interface Props {
  spriteType: string;
  x: number;
  y: number;
  direction: 'left' | 'right';
  frameIndex: number;
  scale?: number;
}

const CANVAS_SIZE = 64; // REDUCE FROM 128 TO 64 for performance

export const VoxelCreature: React.FC<Props> = ({
  spriteType,
  x,
  y,
  direction,
  frameIndex,
  scale = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<VoxelSpriteEngine | null>(null);
  const prevFrameRef = useRef<number>(-1);

  // Initialize engine
  useEffect(() => {
    if (canvasRef.current && !engineRef.current) {
      engineRef.current = new VoxelSpriteEngine(canvasRef.current);
    }
    
    // CLEANUP ON UNMOUNT
    return () => {
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
    };
  }, []);

  // Render sprite when props change
  useEffect(() => {
    if (!engineRef.current || !canvasRef.current) return;

    const sprite = RUNESCAPE_SPRITE_LIBRARY[spriteType];
    if (!sprite) {
      console.warn(`Sprite type "${spriteType}" not found in library`);
      return;
    }

    // Only re-render if frame actually changed (performance optimization)
    if (prevFrameRef.current !== frameIndex) {
      engineRef.current.clear();
      engineRef.current.renderSprite(sprite, 0, 0);
      prevFrameRef.current = frameIndex;
    }
  }, [spriteType, frameIndex]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${CANVAS_SIZE * scale}px`,
        height: `${CANVAS_SIZE * scale}px`,
        transform: direction === 'left' ? 'scaleX(-1)' : 'none',
        imageRendering: 'pixelated',
        pointerEvents: 'none',
        willChange: 'transform', // GPU acceleration hint
      }}
    />
  );
};
