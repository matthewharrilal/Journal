// ============================================================================
// FOREGROUND LAYER - Hanging objects, UI elements, interactive items
// ============================================================================

import React, { useState, useEffect, useMemo } from 'react';
import type { LayerConfig } from '../types';
import { SpriteRenderer, AnimatedSpriteRenderer } from '../sprites/sprite-renderer';
import { BANNER_CONFIG } from '../config/banner-config';

interface ForegroundLayerProps {
  layerConfig: LayerConfig;
}

export const ForegroundLayer: React.FC<ForegroundLayerProps> = ({
  layerConfig,
}) => {
  const [animationId, setAnimationId] = useState<number | null>(null);
  
  // Filter elements for this layer
  const foregroundElements = useMemo(() => {
    return layerConfig.elements.filter(element => 
      element.layer === 'foreground'
    );
  }, [layerConfig.elements]);
  
  // Animation loop for foreground elements (swaying, flickering, etc.)
  useEffect(() => {
    let animationFrame: number | undefined;
    
    const updateForegroundElements = () => {
      // Update any animated foreground elements here
      // This could include swaying lanterns, flickering candles, etc.
      
      animationFrame = requestAnimationFrame(updateForegroundElements);
    };
    
    updateForegroundElements();
    if (animationFrame) {
      setAnimationId(animationFrame);
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [animationId]);
  
  return (
    <div
      className="foreground-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${BANNER_CONFIG.height}px`,
        zIndex: BANNER_CONFIG.layerZIndex.foreground,
        opacity: layerConfig.opacity,
        overflow: 'hidden',
        imageRendering: 'pixelated',
      }}
    >
      {/* Render all foreground elements */}
      {foregroundElements.map(element => (
        <div
          key={element.id}
          className="foreground-element"
          style={{
            position: 'absolute',
            left: `${element.position.x}%`,
            top: `${element.position.y}%`,
            zIndex: element.zIndex,
            transform: 'translateZ(0)', // Hardware acceleration
            // Add swaying animation for certain elements
            animation: element.id.includes('lantern') ? 'lantern-sway 3s ease-in-out infinite' : 
                      element.id.includes('flag') ? 'flag-flutter 2s ease-in-out infinite' :
                      element.id.includes('candle') ? 'candle-flicker 1.5s ease-in-out infinite' : 'none',
          }}
        >
          {element.frames && element.frames.length > 1 ? (
            <AnimatedSpriteRenderer
              renderMethod={element.renderMethod}
              frames={element.frames}
              currentFrame={0} // Will be managed by animation system
              scale={2}
              element={element}
            />
          ) : (
            <SpriteRenderer
              element={element}
              scale={2}
            />
          )}
        </div>
      ))}
      
      {/* Interactive elements overlay */}
      <div
        className="interactive-overlay"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 100,
          pointerEvents: 'auto',
        }}
      >
        {/* Interactive elements can be added here */}
      </div>
    </div>
  );
};

export default ForegroundLayer;
