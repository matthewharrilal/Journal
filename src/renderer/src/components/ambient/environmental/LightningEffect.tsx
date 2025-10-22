import React, { useState, useEffect, useRef } from 'react';

interface LightningEffectProps {
  isActive: boolean;
  frequency: 'rare' | 'uncommon' | 'common';
  intensity: 'low' | 'medium' | 'high';
  viewportWidth: number;
  viewportHeight: number;
}

interface LightningBolt {
  id: string;
  x: number;
  y: number;
  segments: Array<{ x: number; y: number }>;
  life: number;
  maxLife: number;
  intensity: number;
}

const LightningEffect: React.FC<LightningEffectProps> = ({
  isActive,
  frequency,
  intensity,
  viewportWidth,
  viewportHeight,
}) => {
  const [lightning, setLightning] = useState<LightningBolt[]>([]);
  const [screenFlash, setScreenFlash] = useState(false);
  const animationFrameRef = useRef<number>();
  const lastLightningRef = useRef<number>(0);

  // Frequency settings (time between lightning strikes in milliseconds)
  const frequencySettings = {
    rare: 30000, // 30 seconds
    uncommon: 15000, // 15 seconds
    common: 8000, // 8 seconds
  };

  // Intensity settings
  const intensitySettings = {
    low: {
      flashOpacity: 0.2,
      flashDuration: 100,
      boltIntensity: 0.6,
      boltCount: 1,
    },
    medium: {
      flashOpacity: 0.4,
      flashDuration: 150,
      boltIntensity: 0.8,
      boltCount: 2,
    },
    high: {
      flashOpacity: 0.6,
      flashDuration: 200,
      boltIntensity: 1.0,
      boltCount: 3,
    },
  };

  const freqSettings = frequencySettings[frequency];
  const intSettings = intensitySettings[intensity];

  // Generate lightning bolt segments
  const generateLightningBolt = (startX: number, startY: number, endX: number, endY: number): Array<{ x: number; y: number }> => {
    const segments = [{ x: startX, y: startY }];
    const numSegments = 8 + Math.floor(Math.random() * 8);
    
    for (let i = 1; i < numSegments; i++) {
      const progress = i / numSegments;
      const baseX = startX + (endX - startX) * progress;
      const baseY = startY + (endY - startY) * progress;
      
      // Add random jaggedness
      const jaggedness = 30 * (1 - progress); // More jagged at the top
      const x = baseX + (Math.random() - 0.5) * jaggedness;
      const y = baseY + (Math.random() - 0.5) * jaggedness * 0.5;
      
      segments.push({ x, y });
    }
    
    segments.push({ x: endX, y: endY });
    return segments;
  };

  // Create a lightning bolt
  const createLightningBolt = (): LightningBolt => {
    const startX = Math.random() * viewportWidth;
    const startY = 0;
    const endX = startX + (Math.random() - 0.5) * 200;
    const endY = viewportHeight;
    
    return {
      id: `lightning-${Date.now()}-${Math.random()}`,
      x: startX,
      y: startY,
      segments: generateLightningBolt(startX, startY, endX, endY),
      life: 0,
      maxLife: 200 + Math.random() * 300,
      intensity: intSettings.boltIntensity,
    };
  };

  // Trigger lightning
  const triggerLightning = () => {
    if (!isActive) return;

    // Screen flash
    setScreenFlash(true);
    setTimeout(() => setScreenFlash(false), intSettings.flashDuration);

    // Create lightning bolts
    const bolts: LightningBolt[] = [];
    for (let i = 0; i < intSettings.boltCount; i++) {
      bolts.push(createLightningBolt());
    }
    
    setLightning(bolts);
  };

  // Update lightning bolts
  const updateLightning = (deltaTime: number) => {
    setLightning(prevLightning => {
      return prevLightning
        .map(bolt => ({
          ...bolt,
          life: bolt.life + deltaTime * 1000,
        }))
        .filter(bolt => bolt.life < bolt.maxLife);
    });
  };

  // Random lightning trigger
  useEffect(() => {
    if (!isActive) {
      setLightning([]);
      setScreenFlash(false);
      return;
    }

    const triggerRandomLightning = () => {
      const now = Date.now();
      if (now - lastLightningRef.current > freqSettings) {
        lastLightningRef.current = now;
        triggerLightning();
      }
    };

    const interval = setInterval(triggerRandomLightning, 1000);
    return () => clearInterval(interval);
  }, [isActive, frequency, intensity, viewportWidth, viewportHeight]);

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateLightning(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <>
      {/* Screen flash overlay */}
      {screenFlash && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `rgba(255, 255, 255, ${intSettings.flashOpacity})`,
            pointerEvents: 'none',
            zIndex: 9999,
            transition: 'opacity 0.1s ease-out',
          }}
        />
      )}

      {/* Lightning bolts */}
      {lightning.length > 0 && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        >
          {lightning.map(bolt => (
            <svg
              key={bolt.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <polyline
                points={bolt.segments.map(seg => `${seg.x},${seg.y}`).join(' ')}
                stroke={`rgba(255, 255, 255, ${bolt.intensity})`}
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>
      )}
    </>
  );
};

export default LightningEffect;
