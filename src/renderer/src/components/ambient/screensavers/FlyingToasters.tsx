import React, { useState, useEffect, useRef } from 'react';

interface Toaster {
  id: string;
  x: number;
  y: number;
  speed: number;
  direction: 'left' | 'right';
  frame: number;
  toastPopped: boolean;
  toastX: number;
  toastY: number;
  toastFrame: number;
}

interface FlyingToastersProps {
  isActive: boolean;
  maxToasters: number;
  speed: number;
  spawnRate: number; // Toasters per second
  viewportWidth: number;
  viewportHeight: number;
}

const FlyingToasters: React.FC<FlyingToastersProps> = ({
  isActive,
  maxToasters,
  speed,
  spawnRate,
  viewportWidth,
  viewportHeight,
}) => {
  const [toasters, setToasters] = useState<Toaster[]>([]);
  const animationFrameRef = useRef<number>();
  const lastSpawnRef = useRef<number>(0);

  // Toaster sprite frames
  const toasterFrames = [
    ' ┌───┐ ',
    ' │:::│ ',
    ' └───┘ ',
  ];

  // Toast sprite frames
  const toastFrames = [
    ' ███ ',
    ' ███ ',
    ' ███ ',
  ];

  // Create a new toaster
  const createToaster = (): Toaster => {
    const direction = Math.random() > 0.5 ? 'right' : 'left';
    const startX = direction === 'right' ? -50 : viewportWidth + 50;
    const startY = Math.random() * (viewportHeight - 100) + 50;
    
    return {
      id: `toaster-${Date.now()}-${Math.random()}`,
      x: startX,
      y: startY,
      speed: speed + (Math.random() - 0.5) * speed * 0.3,
      direction,
      frame: 0,
      toastPopped: false,
      toastX: 0,
      toastY: 0,
      toastFrame: 0,
    };
  };

  // Update toasters
  const updateToasters = (deltaTime: number) => {
    setToasters(prevToasters => {
      const now = Date.now();
      
      // Spawn new toasters
      if (isActive && now - lastSpawnRef.current > 1000 / spawnRate) {
        lastSpawnRef.current = now;
        if (prevToasters.length < maxToasters) {
          return [...prevToasters, createToaster()];
        }
      }

      // Update existing toasters
      return prevToasters
        .map(toaster => {
          const newToaster = { ...toaster };
          
          // Move toaster
          newToaster.x += toaster.direction === 'right' ? toaster.speed * deltaTime : -toaster.speed * deltaTime;
          
          // Animate toaster
          newToaster.frame = (toaster.frame + 1) % toasterFrames.length;
          
          // Random toast pop
          if (!toaster.toastPopped && Math.random() < 0.01 * deltaTime) {
            newToaster.toastPopped = true;
            newToaster.toastX = toaster.x + (toaster.direction === 'right' ? 20 : -20);
            newToaster.toastY = toaster.y - 10;
          }
          
          // Animate toast
          if (toaster.toastPopped) {
            newToaster.toastFrame = (toaster.toastFrame + 1) % toastFrames.length;
            newToaster.toastY -= 20 * deltaTime; // Toast falls up (opposite of gravity)
          }
          
          return newToaster;
        })
        .filter(toaster => 
          toaster.x > -100 && 
          toaster.x < viewportWidth + 100 &&
          toaster.y > -100 &&
          toaster.y < viewportHeight + 100
        );
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setToasters([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateToasters(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, maxToasters, speed, spawnRate, viewportWidth, viewportHeight]);

  if (!isActive || toasters.length === 0) return null;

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
      {toasters.map(toaster => (
        <div key={toaster.id}>
          {/* Toaster */}
          <div
            style={{
              position: 'absolute',
              left: toaster.x,
              top: toaster.y,
              fontSize: '12px',
              color: '#AAAAAA', // Gray
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translate(-50%, -50%)',
              whiteSpace: 'pre',
              lineHeight: 1,
            }}
          >
            {toasterFrames.map((line, index) => (
              <div key={index} style={{ margin: 0, padding: 0 }}>
                {line}
              </div>
            ))}
          </div>
          
          {/* Toast */}
          {toaster.toastPopped && (
            <div
              style={{
                position: 'absolute',
                left: toaster.toastX,
                top: toaster.toastY,
                fontSize: '10px',
                color: '#AA5500', // Brown
                fontFamily: 'VT323, monospace',
                pointerEvents: 'none',
                userSelect: 'none',
                transform: 'translate(-50%, -50%)',
                whiteSpace: 'pre',
                lineHeight: 1,
                opacity: Math.max(0.3, 1 - (toaster.toastFrame / toastFrames.length)),
              }}
            >
              {toastFrames.map((line, index) => (
                <div key={index} style={{ margin: 0, padding: 0 }}>
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FlyingToasters;
