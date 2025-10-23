// ============================================================================
// CHARACTER LAYER - Dragons, knights, creatures, walking/flying characters
// ============================================================================

import React, { useState, useEffect, useMemo } from 'react';
import type { LayerConfig, CharacterElement } from '../types';
import { SpriteRenderer, AnimatedSpriteRenderer } from '../sprites/sprite-renderer';
import { BANNER_CONFIG } from '../config/banner-config';

interface CharacterLayerProps {
  layerConfig: LayerConfig;
}

interface ActiveCharacter {
  id: string;
  element: CharacterElement;
  x: number;
  y: number;
  currentFrame: number;
  direction: 'left' | 'right' | 'up' | 'down' | 'random';
  isActive: boolean;
}

export const CharacterLayer: React.FC<CharacterLayerProps> = ({
  layerConfig,
}) => {
  const [activeCharacters, setActiveCharacters] = useState<ActiveCharacter[]>([]);
  const [animationId, setAnimationId] = useState<number | null>(null);
  const [characterCounter, setCharacterCounter] = useState(0);
  
  // Filter character elements for this layer
  const characterElements = useMemo(() => {
    return layerConfig.elements.filter(element => 
      element.type === 'character'
    ) as CharacterElement[];
  }, [layerConfig.elements]);
  
  // Spawn characters based on their spawn configuration
  useEffect(() => {
    const spawnCharacters = () => {
      const newCharacters: ActiveCharacter[] = [];
      
      characterElements.forEach(element => {
        if (element.spawn && Math.random() < element.spawn.chance) {
          const startX = element.behavior.direction === 'right' ? -50 : window.innerWidth + 50;
          const startY = Math.max(0, Math.min(BANNER_CONFIG.height - element.dimensions.height, element.position.y * BANNER_CONFIG.height / 100));
          
          setCharacterCounter(prev => prev + 1);
          newCharacters.push({
            id: `${element.id}-${Date.now()}-${characterCounter}`,
            element,
            x: startX,
            y: startY,
            currentFrame: 0,
            direction: element.behavior.direction,
            isActive: true,
          });
        }
      });
      
      setActiveCharacters(prev => [...prev, ...newCharacters]);
    };
    
    // Initial spawn
    spawnCharacters();
    
    // Set up respawn intervals
    const intervals = characterElements.map(element => {
      if (element.spawn && element.spawn.respawnDelay > 0) {
        return setInterval(spawnCharacters, element.spawn.respawnDelay);
      }
      return null;
    }).filter(Boolean) as NodeJS.Timeout[];
    
    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, [characterElements]);
  
  // Animation loop for character movement and frame updates
  useEffect(() => {
    let animationFrame: number | undefined;
    
    const updateCharacters = () => {
      setActiveCharacters(prevCharacters => {
        return prevCharacters
          .map(character => {
            if (!character.isActive) return character;
            
            const { element } = character;
            const speed = element.behavior.speed * 0.016; // 60 FPS
            
            // Update position based on behavior type
            let newX = character.x;
            let newY = character.y;
            
            switch (element.behavior.type) {
              case 'walk-across':
                newX = character.direction === 'right' 
                  ? character.x + speed 
                  : character.x - speed;
                break;
              case 'fly-across':
                newX = character.direction === 'right' 
                  ? character.x + speed 
                  : character.x - speed;
                // Add some vertical movement for flying
                newY = character.y + Math.sin(Date.now() * 0.001) * 0.5;
                break;
              case 'patrol':
                // Simple patrol behavior
                if (character.x > window.innerWidth + 50) {
                  newX = -50;
                } else {
                  newX = character.x + speed;
                }
                break;
              case 'wander':
                // Random wandering
                newX = character.x + (Math.random() - 0.5) * speed;
                newY = character.y + (Math.random() - 0.5) * speed * 0.5;
                break;
              case 'stationary':
                // No movement
                break;
            }
            
            // Update animation frame
            let newFrame = character.currentFrame;
            if (element.frames && element.frames.length > 0) {
              newFrame = (character.currentFrame + 1) % element.frames.length;
            }
            
            // Check if character should be removed (off-screen)
            const shouldRemove = 
              (character.direction === 'right' && newX > window.innerWidth + 100) ||
              (character.direction === 'left' && newX < -100) ||
              newY < 0 || // Remove if above banner
              newY > BANNER_CONFIG.height; // Remove if below banner
            
            return {
              ...character,
              x: newX,
              y: newY,
              currentFrame: newFrame,
              isActive: !shouldRemove,
            };
          })
          .filter(character => character.isActive);
      });
      
      animationFrame = requestAnimationFrame(updateCharacters);
    };
    
    updateCharacters();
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
      className="character-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${BANNER_CONFIG.height}px`,
        zIndex: BANNER_CONFIG.layerZIndex.character,
        opacity: layerConfig.opacity,
        overflow: 'hidden',
        pointerEvents: 'none',
        imageRendering: 'pixelated',
      }}
    >
      {/* Render active characters */}
      {activeCharacters.map(character => (
        <div
          key={character.id}
          className="character"
          style={{
            position: 'absolute',
            left: character.x,
            top: character.y,
            zIndex: character.element.zIndex,
            transform: `translateZ(0) ${character.direction === 'left' ? 'scaleX(-1)' : ''}`,
          }}
        >
          {character.element.frames && character.element.frames.length > 0 ? (
            <AnimatedSpriteRenderer
              renderMethod={character.element.renderMethod}
              frames={character.element.frames}
              currentFrame={character.currentFrame}
              scale={2}
              element={character.element}
            />
          ) : (
            <SpriteRenderer
              element={character.element}
              scale={2}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default CharacterLayer;
