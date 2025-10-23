import React, { useMemo } from 'react';
import { PIXEL_CREATURES } from './creatures-library';

interface Props {
  creature: {
    id: string;
    creatureType: string;
    x: number;
    y: number;
    direction: 'left' | 'right';
    frameIndex: number;
    size: number;
    color: string;
    behaviorState: {
      interacting?: boolean;
      interactionEnd?: number;
      greeting?: boolean;
      following?: string | null;
      baseSpeed?: number;
    };
  };
  containerHeight: number;
}

export function HeaderPixelCreature({ creature, containerHeight }: Props) {
  const creatureDef = useMemo(
    () => PIXEL_CREATURES.find(c => c.name === creature.creatureType),
    [creature.creatureType]
  );

  if (!creatureDef) return null;

  const currentFrame = creatureDef.frames[creature.frameIndex] || creatureDef.frames[0];

  // Visual effects based on behavior state
  const getVisualEffects = () => {
    const effects: React.CSSProperties = {};
    
    if (creature.behaviorState.greeting) {
      effects.opacity = 0.8;
      effects.textShadow = `0 0 4px ${creature.color}`;
      effects.filter = 'brightness(1.2)';
    } else if (creature.behaviorState.interacting) {
      effects.opacity = 0.9;
      effects.textShadow = `0 0 2px ${creature.color}`;
    } else if (creature.behaviorState.following) {
      effects.opacity = 0.85;
      effects.filter = 'contrast(1.1)';
    }
    
    return effects;
  };

  return (
    <div
      className="header-pixel-creature"
      style={{
        position: 'absolute',
        left: `${creature.x}px`,
        top: `${creature.y}px`,
        transform: creature.direction === 'left' ? 'scaleX(-1)' : 'none',
        color: creature.color,
        fontSize: `${12 * creature.size}px`, // LARGER for white background
        fontFamily: 'VT323, monospace',
        lineHeight: 1,
        whiteSpace: 'pre',
        pointerEvents: 'none',
        zIndex: 1,
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)', // STRONGER shadow for white background
        opacity: 0.95, // MORE VISIBLE
        ...getVisualEffects(),
      }}
    >
      {currentFrame}
    </div>
  );
}
