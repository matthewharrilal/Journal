import React, { useState, useEffect, useRef } from 'react';

interface SmokePuff {
  id: string;
  x: number;
  y: number;
  riseSpeed: number;
  drift: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
  character: string;
}

interface SmokeEffectProps {
  position: 'bottom-left' | 'bottom-right' | 'center';
  intensity: 'low' | 'medium' | 'high';
  isActive: boolean;
  viewportWidth: number;
  viewportHeight: number;
}

const SmokeEffect: React.FC<SmokeEffectProps> = ({
  position,
  intensity,
  isActive,
  viewportWidth,
  viewportHeight,
}) => {
  const [smokePuffs, setSmokePuffs] = useState<SmokePuff[]>([]);
  const animationFrameRef = useRef<number>();
  const lastSpawnRef = useRef<number>(0);

  // Smoke characters (getting larger and more transparent)
  const smokeChars = ['·', '∙', '○', '●', '◐', '◑', '◒', '◓'];

  // Smoke intensity settings
  const intensitySettings = {
    low: {
      spawnRate: 0.5, // puffs per second
      maxPuffs: 8,
      riseSpeed: 20,
      drift: 2,
      size: 8,
      life: 3000,
    },
    medium: {
      spawnRate: 1.0,
      maxPuffs: 12,
      riseSpeed: 30,
      drift: 4,
      size: 10,
      life: 4000,
    },
    high: {
      spawnRate: 2.0,
      maxPuffs: 20,
      riseSpeed: 40,
      drift: 6,
      size: 12,
      life: 5000,
    },
  };

  const settings = intensitySettings[intensity];

  // Get spawn position based on position prop
  const getSpawnPosition = () => {
    switch (position) {
      case 'bottom-left':
        return { x: 50, y: viewportHeight - 100 };
      case 'bottom-right':
        return { x: viewportWidth - 50, y: viewportHeight - 100 };
      case 'center':
        return { x: viewportWidth / 2, y: viewportHeight - 100 };
      default:
        return { x: 50, y: viewportHeight - 100 };
    }
  };

  // Create a new smoke puff
  const createSmokePuff = (): SmokePuff => {
    const spawnPos = getSpawnPosition();
    return {
      id: `smoke-${Date.now()}-${Math.random()}`,
      x: spawnPos.x + (Math.random() - 0.5) * 20,
      y: spawnPos.y,
      riseSpeed: settings.riseSpeed + (Math.random() - 0.5) * 10,
      drift: (Math.random() - 0.5) * settings.drift,
      size: settings.size + Math.random() * 4,
      opacity: 0.8,
      life: 0,
      maxLife: settings.life + Math.random() * 1000,
      character: smokeChars[0],
    };
  };

  // Update smoke puffs
  const updateSmokePuffs = (deltaTime: number) => {
    setSmokePuffs(prevPuffs => {
      const now = Date.now();
      
      // Spawn new smoke puffs
      if (isActive && now - lastSpawnRef.current > 1000 / settings.spawnRate) {
        lastSpawnRef.current = now;
        if (prevPuffs.length < settings.maxPuffs) {
          return [...prevPuffs, createSmokePuff()];
        }
      }

      // Update existing smoke puffs
      return prevPuffs
        .map(puff => {
          const newLife = puff.life + deltaTime * 1000;
          const lifeRatio = newLife / puff.maxLife;
          
          // Update character based on life
          const charIndex = Math.min(
            Math.floor(lifeRatio * smokeChars.length),
            smokeChars.length - 1
          );
          
          return {
            ...puff,
            y: puff.y - puff.riseSpeed * deltaTime,
            x: puff.x + puff.drift * deltaTime,
            life: newLife,
            opacity: 0.8 * (1 - lifeRatio),
            size: puff.size + lifeRatio * 4, // Grow as it rises
            character: smokeChars[charIndex],
          };
        })
        .filter(puff => puff.life < puff.maxLife && puff.opacity > 0.1);
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setSmokePuffs([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateSmokePuffs(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, intensity, position, viewportWidth, viewportHeight]);

  if (!isActive || smokePuffs.length === 0) return null;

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
      {smokePuffs.map(puff => (
        <div
          key={puff.id}
          style={{
            position: 'absolute',
            left: puff.x,
            top: puff.y,
            fontSize: `${puff.size}px`,
            color: `rgba(85, 85, 85, ${puff.opacity})`,
            fontFamily: 'VT323, monospace',
            pointerEvents: 'none',
            userSelect: 'none',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {puff.character}
        </div>
      ))}
    </div>
  );
};

export default SmokeEffect;
