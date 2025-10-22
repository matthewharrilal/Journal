import React, { useState, useEffect, useRef } from 'react';

interface Snowflake {
  id: string;
  x: number;
  y: number;
  speed: number;
  drift: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  character: string;
}

interface SnowEffectProps {
  intensity: 'light' | 'medium' | 'heavy';
  isActive: boolean;
  viewportWidth: number;
  viewportHeight: number;
}

const SnowEffect: React.FC<SnowEffectProps> = ({
  intensity,
  isActive,
  viewportWidth,
  viewportHeight,
}) => {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const animationFrameRef = useRef<number>();
  const lastSpawnRef = useRef<number>(0);

  // Snowflake characters
  const snowflakeChars = ['❄', '✻', '✼', '*', '·', '✦'];

  // Snow intensity settings
  const intensitySettings = {
    light: {
      spawnRate: 0.2, // snowflakes per second
      maxSnowflakes: 15,
      speed: 20,
      drift: 5,
      size: 12,
      opacity: 0.7,
    },
    medium: {
      spawnRate: 0.4,
      maxSnowflakes: 25,
      speed: 30,
      drift: 8,
      size: 14,
      opacity: 0.8,
    },
    heavy: {
      spawnRate: 0.8,
      maxSnowflakes: 40,
      speed: 40,
      drift: 12,
      size: 16,
      opacity: 0.9,
    },
  };

  const settings = intensitySettings[intensity];

  // Create a new snowflake
  const createSnowflake = (): Snowflake => ({
    id: `snow-${Date.now()}-${Math.random()}`,
    x: Math.random() * viewportWidth,
    y: -20,
    speed: settings.speed + (Math.random() - 0.5) * 10,
    drift: (Math.random() - 0.5) * settings.drift,
    size: settings.size + Math.random() * 4,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2,
    opacity: settings.opacity * (0.6 + Math.random() * 0.4),
    character: snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)],
  });

  // Update snowflakes
  const updateSnowflakes = (deltaTime: number) => {
    setSnowflakes(prevSnowflakes => {
      const now = Date.now();
      
      // Spawn new snowflakes
      if (isActive && now - lastSpawnRef.current > 1000 / settings.spawnRate) {
        lastSpawnRef.current = now;
        if (prevSnowflakes.length < settings.maxSnowflakes) {
          return [...prevSnowflakes, createSnowflake()];
        }
      }

      // Update existing snowflakes
      return prevSnowflakes
        .map(snowflake => ({
          ...snowflake,
          y: snowflake.y + snowflake.speed * deltaTime,
          x: snowflake.x + snowflake.drift * deltaTime,
          rotation: snowflake.rotation + snowflake.rotationSpeed * deltaTime,
        }))
        .filter(snowflake => 
          snowflake.y < viewportHeight + 50 && 
          snowflake.x > -50 && 
          snowflake.x < viewportWidth + 50
        ); // Remove snowflakes that are off screen
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setSnowflakes([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateSnowflakes(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, intensity, viewportWidth, viewportHeight]);

  if (!isActive || snowflakes.length === 0) return null;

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
      {snowflakes.map(snowflake => (
        <div
          key={snowflake.id}
          style={{
            position: 'absolute',
            left: snowflake.x,
            top: snowflake.y,
            fontSize: `${snowflake.size}px`,
            color: `rgba(255, 255, 255, ${snowflake.opacity})`,
            fontFamily: 'VT323, monospace',
            transform: `rotate(${snowflake.rotation}deg)`,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {snowflake.character}
        </div>
      ))}
    </div>
  );
};

export default SnowEffect;
