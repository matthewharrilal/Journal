// ============================================================================
// BACKGROUND LAYER - Mountains, sky gradient, far elements
// ============================================================================

import React, { useMemo } from 'react';
import type { LayerConfig, SceneConfig } from '../types';
import { SpriteRenderer } from '../sprites/sprite-renderer';
import { BANNER_CONFIG } from '../config/banner-config';

interface BackgroundLayerProps {
  scene: SceneConfig;
  layerConfig: LayerConfig;
}

export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({
  scene,
  layerConfig,
}) => {
  // Generate background gradient based on time of day
  const backgroundGradient = useMemo(() => {
    const { timeOfDay } = scene.conditions;
    
    switch (timeOfDay) {
      case 'morning':
        return 'linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 100%)';
      case 'afternoon':
        return 'linear-gradient(to bottom, #5FA8D3 0%, #B8D8E8 100%)';
      case 'evening':
        return 'linear-gradient(to bottom, #FF6B35 0%, #FFB88C 100%)';
      case 'night':
        return 'linear-gradient(to bottom, #191970 0%, #000033 100%)';
      default:
        return 'linear-gradient(to bottom, #87CEEB 0%, #E0F6FF 100%)';
    }
  }, [scene.conditions.timeOfDay]);
  
  // Generate aurora effect for night time
  const auroraEffect = useMemo(() => {
    if (scene.conditions.timeOfDay === 'night' && Math.random() > 0.95) {
      return {
        opacity: 0.6,
        colors: ['rgba(0,255,127,0.3)', 'rgba(0,255,255,0.2)', 'rgba(255,0,255,0.1)'],
      };
    }
    return null;
  }, [scene.conditions.timeOfDay]);
  
  return (
    <div
      className="background-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${BANNER_CONFIG.height}px`,
        background: backgroundGradient,
        zIndex: BANNER_CONFIG.layerZIndex.background,
        opacity: layerConfig.opacity,
        overflow: 'hidden',
        imageRendering: 'pixelated',
      }}
    >
      {/* Render all background elements */}
      {layerConfig.elements.map(element => (
        <div
          key={element.id}
          className="background-element"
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
      
      {/* Aurora effect (if spawned) */}
      {auroraEffect && (
        <div
          className="aurora-effect"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '60%',
            background: `linear-gradient(to bottom, ${auroraEffect.colors.join(', ')})`,
            opacity: auroraEffect.opacity,
            animation: 'aurora-wave 6s ease-in-out infinite',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
      )}
      
      {/* Parallax scrolling effect */}
      <div
        className="parallax-container"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          transform: 'translateZ(0)',
        }}
      >
        {/* Additional parallax elements can be added here */}
      </div>
    </div>
  );
};

export default BackgroundLayer;
