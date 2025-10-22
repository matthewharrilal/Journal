import React, { useState, useEffect } from 'react';

interface FlameEffectProps {
  position: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center';
  size: 'small' | 'medium' | 'large';
  intensity: 'low' | 'medium' | 'high';
  isActive: boolean;
}

interface FlameFrame {
  sprite: string;
  color: string;
  opacity: number;
}

const FlameEffect: React.FC<FlameEffectProps> = ({
  position,
  size,
  intensity,
  isActive,
}) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Flame animation frames - RuneScape style
  const flameFrames: FlameFrame[] = [
    {
      sprite: '    *    \n   ***   \n  *****  \n   |||   ',
      color: '#FFFF55', // Yellow
      opacity: 0.8,
    },
    {
      sprite: '   ***   \n  *****  \n *******\n   |||   ',
      color: '#FF5555', // Red
      opacity: 0.9,
    },
    {
      sprite: '  *****  \n ******* \n*********\n   |||   ',
      color: '#FF0000', // Bright red
      opacity: 1.0,
    },
    {
      sprite: ' ******* \n*********\n*********\n   |||   ',
      color: '#FF5555', // Red
      opacity: 0.9,
    },
    {
      sprite: '  *****  \n ******* \n*********\n   |||   ',
      color: '#FF0000', // Bright red
      opacity: 1.0,
    },
    {
      sprite: '   ***   \n  *****  \n *******\n   |||   ',
      color: '#FF5555', // Red
      opacity: 0.9,
    },
  ];

  // Size multipliers
  const sizeMultipliers = {
    small: 0.7,
    medium: 1.0,
    large: 1.3,
  };

  // Intensity affects frame rate and opacity
  const intensitySettings = {
    low: { frameRate: 4, opacityMultiplier: 0.5 },
    medium: { frameRate: 6, opacityMultiplier: 0.7 },
    high: { frameRate: 8, opacityMultiplier: 1.0 },
  };

  const settings = intensitySettings[intensity];
  const multiplier = sizeMultipliers[size];

  // Position styles
  const getPositionStyle = () => {
    const baseStyle = {
      position: 'fixed' as const,
      pointerEvents: 'none' as const,
      zIndex: 1,
      fontFamily: 'VT323, monospace',
      fontSize: `${12 * multiplier}px`,
      lineHeight: 1,
      whiteSpace: 'pre' as const,
      imageRendering: 'pixelated' as const,
      imageRendering: '-moz-crisp-edges' as const,
      imageRendering: 'crisp-edges' as const,
      opacity: isVisible ? settings.opacityMultiplier : 0,
      transition: 'opacity 0.5s ease-in-out',
    };

    switch (position) {
      case 'bottom-left':
        return { ...baseStyle, bottom: '20px', left: '20px' };
      case 'bottom-right':
        return { ...baseStyle, bottom: '20px', right: '20px' };
      case 'top-left':
        return { ...baseStyle, top: '80px', left: '20px' };
      case 'top-right':
        return { ...baseStyle, top: '80px', right: '20px' };
      case 'center':
        return { 
          ...baseStyle, 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)' 
        };
      default:
        return { ...baseStyle, bottom: '20px', left: '20px' };
    }
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    
    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % flameFrames.length);
    }, 1000 / settings.frameRate);

    return () => clearInterval(interval);
  }, [isActive, settings.frameRate]);

  if (!isActive) return null;

  const currentFlame = flameFrames[currentFrame];
  const lines = currentFlame.sprite.split('\n');

  return (
    <div style={getPositionStyle()}>
      {lines.map((line, index) => (
        <div 
          key={index} 
          style={{ 
            margin: 0, 
            padding: 0,
            color: currentFlame.color,
            opacity: currentFlame.opacity,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
};

export default FlameEffect;
