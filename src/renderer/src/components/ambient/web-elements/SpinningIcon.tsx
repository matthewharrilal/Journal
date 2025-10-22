import React, { useState, useEffect } from 'react';

interface SpinningIconProps {
  isActive: boolean;
  iconType: 'skull' | 'star' | 'diamond' | 'cross';
  size: 'small' | 'medium' | 'large';
  position: 'floating-random' | 'center' | 'top-right' | 'bottom-left';
  lifespan: number; // How long to show in milliseconds
  spawnRate: number; // Icons per minute
}

const SpinningIcon: React.FC<SpinningIconProps> = ({
  isActive,
  iconType,
  size,
  position,
  lifespan,
  spawnRate,
}) => {
  const [icons, setIcons] = useState<Array<{
    id: string;
    x: number;
    y: number;
    rotation: number;
    age: number;
    maxAge: number;
  }>>([]);
  const [lastSpawn, setLastSpawn] = useState<number>(0);

  // Icon definitions
  const iconDefinitions = {
    skull: [
      ' ☠ ',
      ' ☠ ',
      ' ◊ ',
      ' ◊ ',
      ' ☠ ',
      ' ◊ ',
    ],
    star: [
      ' ✦ ',
      ' ✧ ',
      ' ✩ ',
      ' ✪ ',
      ' ✫ ',
      ' ✬ ',
    ],
    diamond: [
      ' ◇ ',
      ' ◆ ',
      ' ◇ ',
      ' ◆ ',
      ' ◇ ',
      ' ◆ ',
    ],
    cross: [
      ' ✚ ',
      ' ✛ ',
      ' ✜ ',
      ' ✝ ',
      ' ✞ ',
      ' ✟ ',
    ],
  };

  // Size settings
  const sizeSettings = {
    small: { fontSize: '16px', rotationSpeed: 2 },
    medium: { fontSize: '24px', rotationSpeed: 1.5 },
    large: { fontSize: '32px', rotationSpeed: 1 },
  };

  const settings = sizeSettings[size];
  const frames = iconDefinitions[iconType];

  // Create a new icon
  const createIcon = () => {
    let x, y;
    
    switch (position) {
      case 'floating-random':
        x = Math.random() * (window.innerWidth - 100) + 50;
        y = Math.random() * (window.innerHeight - 100) + 50;
        break;
      case 'center':
        x = window.innerWidth / 2;
        y = window.innerHeight / 2;
        break;
      case 'top-right':
        x = window.innerWidth - 100;
        y = 100;
        break;
      case 'bottom-left':
        x = 100;
        y = window.innerHeight - 100;
        break;
      default:
        x = Math.random() * (window.innerWidth - 100) + 50;
        y = Math.random() * (window.innerHeight - 100) + 50;
    }

    return {
      id: `spinning-icon-${Date.now()}-${Math.random()}`,
      x,
      y,
      rotation: 0,
      age: 0,
      maxAge: lifespan,
    };
  };

  // Update icons
  const updateIcons = (deltaTime: number) => {
    setIcons(prevIcons => {
      const now = Date.now();
      
      // Spawn new icons
      if (isActive && now - lastSpawn > (60 * 1000) / spawnRate) {
        setLastSpawn(now);
        return [...prevIcons, createIcon()];
      }

      // Update existing icons
      return prevIcons
        .map(icon => ({
          ...icon,
          rotation: icon.rotation + settings.rotationSpeed * deltaTime,
          age: icon.age + deltaTime * 1000,
        }))
        .filter(icon => icon.age < icon.maxAge);
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setIcons([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateIcons(deltaTime);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isActive, spawnRate, lifespan, position]);

  if (!isActive || icons.length === 0) return null;

  return (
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
      {icons.map(icon => {
        const frameIndex = Math.floor((icon.rotation / 60) % frames.length);
        const currentFrame = frames[frameIndex];
        const opacity = Math.max(0.3, 1 - (icon.age / icon.maxAge));
        
        return (
          <div
            key={icon.id}
            style={{
              position: 'absolute',
              left: icon.x,
              top: icon.y,
              fontSize: settings.fontSize,
              color: '#FFFFFF',
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translate(-50%, -50%)',
              opacity,
              textShadow: '0 0 8px rgba(255, 255, 255, 0.5)',
            }}
          >
            {currentFrame}
          </div>
        );
      })}
    </div>
  );
};

export default SpinningIcon;
