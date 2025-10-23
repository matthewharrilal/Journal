import React from 'react';
import type { CSSBoxShadowSprite, SVGRectSprite, RenderMethod, BannerElement } from '../types';
import { getSpriteData, getFrameSpriteData } from './sprite-registry';

export const CSSBoxShadowRenderer: React.FC<{
  sprite: CSSBoxShadowSprite;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ sprite, scale = 1, style }) => {
  // Safety check for undefined sprite data
  if (!sprite || !sprite.pixels) {
    console.warn('CSSBoxShadowRenderer: Invalid sprite data', sprite);
    return <div style={{ width: 32, height: 32, backgroundColor: 'red' }}>ERROR</div>;
  }

  // Generate box-shadow string from pixel data
  const boxShadow = sprite.pixels
    .map(pixel => `${pixel.x * scale}px ${pixel.y * scale}px ${pixel.color}`)
    .join(', ');

  return (
    <div
      style={{
        ...style,
        width: sprite.width * scale,
        height: sprite.height * scale,
        boxShadow: boxShadow,
        imageRendering: 'pixelated',
      }}
    />
  );
};

export const SVGRectRenderer: React.FC<{
  sprite: SVGRectSprite;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ sprite, scale = 1, style }) => {
  // Safety check for undefined sprite data
  if (!sprite || !sprite.rects) {
    console.warn('SVGRectRenderer: Invalid sprite data', sprite);
    return <div style={{ width: 32, height: 32, backgroundColor: 'red' }}>ERROR</div>;
  }

  return (
    <svg
      width={sprite.width * scale}
      height={sprite.height * scale}
      viewBox={sprite.viewBox}
      style={{
        ...style,
        imageRendering: 'pixelated',
      }}
    >
      {sprite.rects.map((rect, index) => (
        <rect key={index} {...rect} />
      ))}
    </svg>
  );
};

export const CSSShapeRenderer: React.FC<{
  shape: 'circle' | 'rect' | 'line';
  size: { width: number; height: number };
  color: string;
  opacity?: number;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ shape, size, color, opacity = 1, scale = 1, style }) => {
  const getShapeStyles = () => {
    switch (shape) {
      case 'circle':
        return {
          width: size.width * scale,
          height: size.height * scale,
          borderRadius: '50%',
          background: color,
          opacity,
        };
      case 'rect':
        return {
          width: size.width * scale,
          height: size.height * scale,
          background: color,
          opacity,
        };
      case 'line':
        return {
          width: size.width * scale,
          height: size.height * scale,
          background: color,
          opacity,
        };
      default:
        return {
          width: size.width * scale,
          height: size.height * scale,
          background: color,
          opacity,
        };
    }
  };

  return (
    <div
      style={{
        ...style,
        ...getShapeStyles(),
        imageRendering: 'pixelated',
      }}
    />
  );
};

export const PNGSpriteRenderer: React.FC<{
  src: string;
  width: number;
  height: number;
  scale?: number;
  frameX?: number;
  frameY?: number;
  frameWidth?: number;
  frameHeight?: number;
  style?: React.CSSProperties;
}> = ({ 
  src, 
  width, 
  height, 
  scale = 1, 
  frameX = 0, 
  frameY = 0, 
  frameWidth = width, 
  frameHeight = height,
  style
}) => {
  return (
    <div
      style={{
        ...style,
        width: frameWidth * scale,
        height: frameHeight * scale,
        backgroundImage: `url(${src})`,
        backgroundPosition: `-${frameX}px -${frameY}px`,
        backgroundSize: `${width}px ${height}px`,
        imageRendering: 'pixelated',
      }}
    />
  );
};

// New interface for SpriteRenderer props
interface SpriteRendererProps {
  element: BannerElement;
  currentAnimationFrameDataId?: string;
  scale?: number;
  style?: React.CSSProperties;
}

export const SpriteRenderer: React.FC<SpriteRendererProps> = ({
  element,
  currentAnimationFrameDataId,
  scale = 1,
  style,
}) => {
  // Add safety check for undefined element
  if (!element) {
    console.warn('SpriteRenderer: element is undefined');
    return (
      <div
        style={{
          ...style,
          padding: '8px 12px',
          background: 'rgba(255, 0, 0, 0.9)',
          color: 'white',
          fontSize: '11px',
          fontWeight: 'bold',
          border: '2px solid darkred',
          borderRadius: '4px',
          fontFamily: 'monospace',
          boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
          width: 32 * scale,
          height: 32 * scale,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        ⚠️ NO ELEMENT
      </div>
    );
  }

  const { renderMethod, id } = element;

  // Determine the actual sprite data to render
  const spriteData = currentAnimationFrameDataId
    ? getFrameSpriteData(currentAnimationFrameDataId)  // ✅ CORRECT - handles dot notation
    : getSpriteData(id);  // ✅ CORRECT - handles direct IDs

  if (!spriteData) {
    console.warn('SpriteRenderer: No sprite data found for element or frame ID', { elementId: id, currentAnimationFrameDataId });
    return (
      <div
        style={{
          ...style,
          padding: '8px 12px',
          background: 'rgba(255, 165, 0, 0.9)',
          color: 'white',
          fontSize: '11px',
          fontWeight: 'bold',
          border: '2px solid darkorange',
          borderRadius: '4px',
          fontFamily: 'monospace',
          boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
          width: 32 * scale,
          height: 32 * scale,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        ⚠️ NO SPRITE: {id}
        {currentAnimationFrameDataId && ` (frame: ${currentAnimationFrameDataId})`}
      </div>
    );
  }

  switch (renderMethod) {
    case 'css-shadow':
      return <CSSBoxShadowRenderer sprite={spriteData as CSSBoxShadowSprite} scale={scale} style={style} />;
    case 'svg-rect':
      return <SVGRectRenderer sprite={spriteData as SVGRectSprite} scale={scale} style={style} />;
    case 'css-shape':
      const shapeData = spriteData as any;
      return (
        <CSSShapeRenderer
          shape={shapeData.shape || 'rect'}
          size={shapeData.size || { width: 16, height: 16 }}
          color={shapeData.color || '#FFFFFF'}
          opacity={shapeData.opacity || 1}
          scale={scale}
          style={style}
        />
      );
    case 'png-sprite':
      const pngData = spriteData as any;
      return (
        <PNGSpriteRenderer
          src={pngData.src || ''}
          width={pngData.width || 32}
          height={pngData.height || 32}
          frameX={pngData.frameX || 0}
          frameY={pngData.frameY || 0}
          frameWidth={pngData.frameWidth || pngData.width || 32}
          frameHeight={pngData.frameHeight || pngData.height || 32}
          scale={scale}
          style={style}
        />
      );
    default:
      return (
        <div style={{ ...style, width: 32 * scale, height: 32 * scale, backgroundColor: 'purple', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '8px' }}>
          UNKNOWN
        </div>
      );
  }
};

export const AnimatedSpriteRenderer: React.FC<{
  element: BannerElement; // ✅ ADDED ELEMENT PROP
  renderMethod: RenderMethod;
  frames: Array<{
    id: string;
    data: any;
    duration: number;
  }>;
  currentFrame: number;
  scale?: number;
  opacity?: number;
}> = ({
  element, // ✅ ADDED ELEMENT PARAMETER
  frames,
  currentFrame,
  scale = 1,
  opacity = 1
}) => {
  // Get the current frame
  const frame = frames[currentFrame] || frames[0];
  
  if (!frame) {
    return (
      <div
        style={{
          padding: '4px 8px',
          background: 'orange',
          color: 'white',
          fontSize: '10px',
          fontWeight: 'bold',
          border: '2px solid red',
        }}
      >
        NO FRAME - Element: {element.id}
      </div>
    );
  }

  // ✅ CORRECT: Pass frame ID as string to SpriteRenderer
  // SpriteRenderer will handle the sprite data resolution
  return (
    <SpriteRenderer
      element={element} // ✅ PASS ELEMENT
      currentAnimationFrameDataId={frame.data as string} // ✅ PASS FRAME ID AS STRING
      scale={scale}
      style={{ opacity }}
    />
  );
};

export const MultiSpriteRenderer: React.FC<{
  sprites: Array<{
    id: string;
    renderMethod: RenderMethod;
    data: any;
    position: { x: number; y: number };
    scale?: number;
    opacity?: number;
    zIndex?: number;
  }>;
  containerScale?: number;
}> = ({ sprites, containerScale = 1 }) => {
  return (
    <>
      {sprites.map(sprite => (
        <div
          key={sprite.id}
          style={{
            position: 'absolute',
            left: sprite.position.x * containerScale,
            top: sprite.position.y * containerScale,
            zIndex: sprite.zIndex || 0,
            opacity: sprite.opacity || 1,
          }}
        >
          <SpriteRenderer
            element={sprite.data}
            scale={sprite.scale || 1}
          />
        </div>
      ))}
    </>
  );
};

export const ParticleRenderer: React.FC<{
  particles: Array<{
    id: string;
    x: number;
    y: number;
    size: number;
    color: string;
    opacity: number;
    shape: 'circle' | 'rect' | 'star';
  }>;
  scale?: number;
}> = ({ particles, scale = 1 }) => {
  return (
    <>
      {particles.map(particle => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            left: particle.x,
            top: particle.y,
            width: particle.size * scale,
            height: particle.size * scale,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            borderRadius: particle.shape === 'circle' ? '50%' : particle.shape === 'star' ? '0%' : '0%',
            imageRendering: 'pixelated',
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  );
};

// Default export for compatibility
export default SpriteRenderer;
