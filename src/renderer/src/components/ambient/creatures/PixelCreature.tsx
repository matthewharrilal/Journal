import React, { useState, useEffect, useRef } from 'react';
import { PixelCreature as CreatureType, BEHAVIOR_CONFIGS } from './creatures-library';

interface PixelCreatureProps {
  creature: CreatureType;
  startX: number;
  startY: number;
  onDestroy: () => void;
  viewportWidth: number;
  viewportHeight: number;
}

interface CreatureState {
  x: number;
  y: number;
  direction: 'left' | 'right';
  currentFrame: number;
  isPaused: boolean;
  pauseEndTime: number;
  behaviorState: 'walking' | 'paused' | 'peeking' | 'bouncing';
  bounceVelocity: { x: number; y: number };
}

const PixelCreature: React.FC<PixelCreatureProps> = ({
  creature,
  startX,
  startY,
  onDestroy,
  viewportWidth,
  viewportHeight,
}) => {
  const [state, setState] = useState<CreatureState>({
    x: startX,
    y: startY,
    direction: creature.direction === 'random' ? (Math.random() > 0.5 ? 'right' : 'left') : creature.direction,
    currentFrame: 0,
    isPaused: false,
    pauseEndTime: 0,
    behaviorState: 'walking',
    bounceVelocity: { x: creature.speed, y: 0 },
  });

  const frameIntervalRef = useRef<NodeJS.Timeout>();
  const animationFrameRef = useRef<number>();
  const lastUpdateRef = useRef<number>(Date.now());

  // Calculate creature dimensions from sprite
  const getCreatureDimensions = (sprite: string) => {
    const lines = sprite.split('\n');
    const width = Math.max(...lines.map(line => line.length));
    const height = lines.length;
    return { width, height };
  };

  const dimensions = getCreatureDimensions(creature.frames[0]);

  // Frame animation
  useEffect(() => {
    const animateFrame = () => {
      setState(prev => ({
        ...prev,
        currentFrame: (prev.currentFrame + 1) % creature.frames.length,
      }));
    };

    frameIntervalRef.current = setInterval(animateFrame, 1000 / creature.frameRate);
    return () => {
      if (frameIntervalRef.current) {
        clearInterval(frameIntervalRef.current);
      }
    };
  }, [creature.frameRate, creature.frames.length]);

  // Movement and behavior
  useEffect(() => {
    const updatePosition = () => {
      const now = Date.now();
      const deltaTime = (now - lastUpdateRef.current) / 1000;
      lastUpdateRef.current = now;

      setState(prev => {
        const config = BEHAVIOR_CONFIGS[creature.behavior];
        let newState = { ...prev };

        // Handle pause behavior
        if (prev.isPaused) {
          if (now >= prev.pauseEndTime) {
            newState.isPaused = false;
            newState.behaviorState = 'walking';
          }
          return newState;
        }

        // Handle different behaviors
        switch (creature.behavior) {
          case 'walk-across-bottom':
          case 'walk-across-top':
            newState.x += (prev.direction === 'right' ? 1 : -1) * creature.speed * deltaTime;
            
            // Check if out of bounds
            if (newState.x < -dimensions.width || newState.x > viewportWidth) {
              onDestroy();
              return prev;
            }
            break;

          case 'walk-pause-walk':
            newState.x += (prev.direction === 'right' ? 1 : -1) * creature.speed * deltaTime;
            
            // Random pause
            if (!prev.isPaused && Math.random() < 0.01) {
              newState.isPaused = true;
              newState.pauseEndTime = now + config.pauseDuration;
              newState.behaviorState = 'paused';
            }
            
            // Check if out of bounds
            if (newState.x < -dimensions.width || newState.x > viewportWidth) {
              onDestroy();
              return prev;
            }
            break;

          case 'wander-with-stops':
            newState.x += (prev.direction === 'right' ? 1 : -1) * creature.speed * deltaTime;
            
            // Random direction change
            if (Math.random() < config.directionChangeChance * deltaTime) {
              newState.direction = prev.direction === 'right' ? 'left' : 'right';
            }
            
            // Random pause
            if (!prev.isPaused && Math.random() < 0.005) {
              newState.isPaused = true;
              newState.pauseEndTime = now + config.pauseDuration;
              newState.behaviorState = 'paused';
            }
            
            // Keep within bounds
            if (newState.x < 0) {
              newState.x = 0;
              newState.direction = 'right';
            } else if (newState.x > viewportWidth - dimensions.width) {
              newState.x = viewportWidth - dimensions.width;
              newState.direction = 'left';
            }
            break;

          case 'fly-across-top':
            newState.x += (prev.direction === 'right' ? 1 : -1) * creature.speed * deltaTime;
            
            // Check if out of bounds
            if (newState.x < -dimensions.width || newState.x > viewportWidth) {
              onDestroy();
              return prev;
            }
            break;

          case 'shamble-slowly':
            newState.x += (prev.direction === 'right' ? 1 : -1) * creature.speed * deltaTime;
            
            // Very slow direction changes
            if (Math.random() < config.directionChangeChance * deltaTime) {
              newState.direction = prev.direction === 'right' ? 'left' : 'right';
            }
            
            // Long pauses
            if (!prev.isPaused && Math.random() < 0.002) {
              newState.isPaused = true;
              newState.pauseEndTime = now + config.pauseDuration;
              newState.behaviorState = 'paused';
            }
            
            // Keep within bounds
            if (newState.x < 0) {
              newState.x = 0;
              newState.direction = 'right';
            } else if (newState.x > viewportWidth - dimensions.width) {
              newState.x = viewportWidth - dimensions.width;
              newState.direction = 'left';
            }
            break;

          case 'bounce-around':
            newState.x += newState.bounceVelocity.x * deltaTime;
            newState.y += newState.bounceVelocity.y * deltaTime;
            
            // Bounce off walls
            if (newState.x <= 0 || newState.x >= viewportWidth - dimensions.width) {
              newState.bounceVelocity.x *= -1;
              newState.x = Math.max(0, Math.min(viewportWidth - dimensions.width, newState.x));
            }
            if (newState.y <= 0 || newState.y >= viewportHeight - dimensions.height) {
              newState.bounceVelocity.y *= -1;
              newState.y = Math.max(0, Math.min(viewportHeight - dimensions.height, newState.y));
            }
            
            // Random direction changes
            if (Math.random() < config.directionChangeChance * deltaTime) {
              newState.bounceVelocity.x = (Math.random() - 0.5) * creature.speed * 2;
              newState.bounceVelocity.y = (Math.random() - 0.5) * creature.speed * 2;
            }
            break;

          case 'peek-from-edge':
            // This behavior is handled by the manager
            break;
        }

        return newState;
      });
    };

    animationFrameRef.current = requestAnimationFrame(function animate() {
      updatePosition();
      animationFrameRef.current = requestAnimationFrame(animate);
    });

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [creature, dimensions, viewportWidth, viewportHeight, onDestroy]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (frameIntervalRef.current) {
        clearInterval(frameIntervalRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const currentSprite = creature.frames[state.currentFrame];
  const lines = currentSprite.split('\n');

  // Size multipliers - MUCH LARGER!
  const sizeMultipliers = {
    tiny: 1.5,
    small: 2.0,
    medium: 3.0,
    large: 4.0,
    xlarge: 5.0,
    xxlarge: 6.0,
  };

  const sizeMultiplier = sizeMultipliers[creature.size] || 2.0;

  return (
    <div
      style={{
        position: 'fixed',
        left: state.x,
        top: state.y,
        fontFamily: 'VT323, monospace',
        fontSize: `${12 * sizeMultiplier}px`, // MUCH LARGER!
        lineHeight: 1,
        color: creature.color,
        whiteSpace: 'pre',
        pointerEvents: 'none',
        zIndex: 1,
        imageRendering: 'pixelated',
        imageRendering: '-moz-crisp-edges',
        imageRendering: 'crisp-edges',
        opacity: state.behaviorState === 'peeking' ? 0.8 : 0.95, // MORE VISIBLE!
        transform: state.direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        transition: state.behaviorState === 'peeking' ? 'opacity 0.3s ease' : 'none',
        textShadow: `0 0 ${sizeMultiplier * 2}px ${creature.color}`, // GLOW EFFECT!
        filter: 'contrast(1.2) brightness(1.1)', // MORE CONTRAST!
      }}
    >
      {lines.map((line, index) => (
        <div key={index} style={{ margin: 0, padding: 0 }}>
          {line}
        </div>
      ))}
    </div>
  );
};

export default PixelCreature;
