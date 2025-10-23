// ============================================================================
// MIDGROUND LAYER - Buildings, trees, structures
// ============================================================================

import React, { useMemo } from 'react';
import type { LayerConfig } from '../types';
import { SpriteRenderer } from '../sprites/sprite-renderer';
import { BANNER_CONFIG } from '../config/banner-config';

interface MidgroundLayerProps {
  layerConfig: LayerConfig;
}

export const MidgroundLayer: React.FC<MidgroundLayerProps> = ({
  layerConfig,
}) => {
  // Filter elements for this layer
  const midgroundElements = useMemo(() => {
    return layerConfig.elements.filter(element => 
      element.layer === 'midground'
    );
  }, [layerConfig.elements]);
  
  return (
    <div
      className="midground-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${BANNER_CONFIG.height}px`,
        zIndex: BANNER_CONFIG.layerZIndex.midground,
        opacity: layerConfig.opacity,
        overflow: 'hidden',
        imageRendering: 'pixelated',
      }}
    >
      {/* Render all midground elements */}
      {midgroundElements.map(element => (
        <div
          key={element.id}
          className="midground-element"
          style={{
            position: 'absolute',
            left: `${element.position.x}%`,
            top: `${element.position.y}%`,
            zIndex: element.zIndex,
            transform: 'translateZ(0)', // Hardware acceleration
          }}
        >
          <SpriteRenderer
            element={element}
            scale={2}
          />
        </div>
      ))}
    </div>
  );
};

export default MidgroundLayer;
