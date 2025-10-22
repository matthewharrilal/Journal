import React, { useState, useEffect, useRef } from 'react';
import { randomInt, randomFloat, randomChoice, randomCGAColor, generateId, randomInterval } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

interface Sprite {
  id: string;
  type: 'circle' | 'rect' | 'triangle' | 'cross' | 'diamond';
  x: number;        // Start position (0-100% viewport)
  y: number;        // Start position (0-100% viewport)
  size: number;     // 8-32px
  color: string;    // CGA color
  velocity: {
    x: number;      // -2 to 2 pixels per frame
    y: number;      // -2 to 2 pixels per frame
  };
  rotation: number; // 0-360 degrees
  rotationSpeed: number; // -5 to 5 degrees per frame
  opacity: number;  // 0.3-0.8
  lifetime: number; // 10-60 seconds
  createdAt: number;
}

const TempleOsSprites: React.FC = () => {
  const [sprites, setSprites] = useState<Sprite[]>([]);
  const animationRef = useRef<number>();
  const spawnTimeoutRef = useRef<NodeJS.Timeout>();

  // Create a random sprite
  const createRandomSprite = (): Sprite => {
    const config = AMBIENT_CONFIG.sprites;
    
    return {
      id: generateId(),
      type: randomChoice(config.types) as Sprite['type'],
      x: randomFloat(0, window.innerWidth),
      y: randomFloat(0, window.innerHeight),
      size: randomInt(config.sizeRange[0], config.sizeRange[1]),
      color: randomCGAColor(),
      velocity: {
        x: randomFloat(config.velocityRange[0], config.velocityRange[1]),
        y: randomFloat(config.velocityRange[0], config.velocityRange[1]),
      },
      rotation: randomFloat(0, 360),
      rotationSpeed: randomFloat(config.rotationSpeedRange[0], config.rotationSpeedRange[1]),
      opacity: randomFloat(config.opacityRange[0], config.opacityRange[1]),
      lifetime: randomInt(config.lifetimeMs[0], config.lifetimeMs[1]),
      createdAt: Date.now(),
    };
  };

  // Spawn logic
  useEffect(() => {
    const scheduleNextSpawn = () => {
      if (sprites.length < AMBIENT_CONFIG.sprites.maxActive) {
        const newSprite = createRandomSprite();
        setSprites(prev => [...prev, newSprite]);
      }
      
      // Schedule next spawn
      const nextSpawnDelay = randomInterval(
        AMBIENT_CONFIG.sprites.spawnIntervalMs[0],
        AMBIENT_CONFIG.sprites.spawnIntervalMs[1]
      );
      
      spawnTimeoutRef.current = setTimeout(scheduleNextSpawn, nextSpawnDelay);
    };

    // Start spawning
    scheduleNextSpawn();

    return () => {
      if (spawnTimeoutRef.current) {
        clearTimeout(spawnTimeoutRef.current);
      }
    };
  }, [sprites.length]);

  // Animation loop
  useEffect(() => {
    const updateSprites = () => {
      const now = Date.now();
      
      setSprites(prev => 
        prev
          .map(sprite => ({
            ...sprite,
            x: sprite.x + sprite.velocity.x,
            y: sprite.y + sprite.velocity.y,
            rotation: sprite.rotation + sprite.rotationSpeed,
          }))
          .filter(sprite => {
            const age = now - sprite.createdAt;
            const isOffScreen = sprite.x < -100 || sprite.x > window.innerWidth + 100 ||
                               sprite.y < -100 || sprite.y > window.innerHeight + 100;
            
            return age < sprite.lifetime && !isOffScreen;
          })
      );
      
      animationRef.current = requestAnimationFrame(updateSprites);
    };

    animationRef.current = requestAnimationFrame(updateSprites);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="temple-sprites-overlay">
      {sprites.map(sprite => (
        <div
          key={sprite.id}
          className={`temple-sprite sprite-${sprite.type}`}
          style={{
            left: `${sprite.x}px`,
            top: `${sprite.y}px`,
            width: `${sprite.size}px`,
            height: `${sprite.size}px`,
            backgroundColor: sprite.type !== 'triangle' ? sprite.color : 'transparent',
            '--sprite-color': sprite.color,
            transform: `rotate(${sprite.rotation}deg)`,
            opacity: sprite.opacity,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default TempleOsSprites;
