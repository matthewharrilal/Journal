import React, { useState, useEffect, useRef } from 'react';

interface RainDrop {
  id: string;
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
}

interface RainEffectProps {
  intensity: 'light' | 'medium' | 'heavy';
  isActive: boolean;
  viewportWidth: number;
  viewportHeight: number;
}

const RainEffect: React.FC<RainEffectProps> = ({
  intensity,
  isActive,
  viewportWidth,
  viewportHeight,
}) => {
  const [drops, setDrops] = useState<RainDrop[]>([]);
  const animationFrameRef = useRef<number>();
  const lastSpawnRef = useRef<number>(0);

  // Rain intensity settings
  const intensitySettings = {
    light: {
      spawnRate: 0.3, // drops per second
      maxDrops: 20,
      speed: 80,
      length: 15,
      opacity: 0.6,
    },
    medium: {
      spawnRate: 0.6,
      maxDrops: 40,
      speed: 120,
      length: 25,
      opacity: 0.8,
    },
    heavy: {
      spawnRate: 1.2,
      maxDrops: 60,
      speed: 160,
      length: 35,
      opacity: 1.0,
    },
  };

  const settings = intensitySettings[intensity];

  // Create a new rain drop
  const createRainDrop = (): RainDrop => ({
    id: `rain-${Date.now()}-${Math.random()}`,
    x: Math.random() * viewportWidth,
    y: -20,
    speed: settings.speed + (Math.random() - 0.5) * 20,
    length: settings.length + Math.random() * 10,
    opacity: settings.opacity * (0.7 + Math.random() * 0.3),
  });

  // Update rain drops
  const updateDrops = (deltaTime: number) => {
    setDrops(prevDrops => {
      const now = Date.now();
      
      // Spawn new drops
      if (isActive && now - lastSpawnRef.current > 1000 / settings.spawnRate) {
        lastSpawnRef.current = now;
        if (prevDrops.length < settings.maxDrops) {
          return [...prevDrops, createRainDrop()];
        }
      }

      // Update existing drops
      return prevDrops
        .map(drop => ({
          ...drop,
          y: drop.y + drop.speed * deltaTime,
        }))
        .filter(drop => drop.y < viewportHeight + 50); // Remove drops that are off screen
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setDrops([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateDrops(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, intensity, viewportWidth, viewportHeight]);

  if (!isActive || drops.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {drops.map(drop => (
        <div
          key={drop.id}
          style={{
            position: 'absolute',
            left: drop.x,
            top: drop.y,
            width: '1px',
            height: `${drop.length}px`,
            background: `linear-gradient(to bottom, 
              rgba(0, 170, 170, ${drop.opacity}) 0%, 
              rgba(0, 170, 170, ${drop.opacity * 0.3}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  );
};

export default RainEffect;
