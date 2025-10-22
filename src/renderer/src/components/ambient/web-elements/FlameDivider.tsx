import React, { useState, useEffect } from 'react';

interface FlameDividerProps {
  isActive: boolean;
  position: 'top' | 'bottom' | 'top-of-editor';
  scrollSpeed: number; // Pixels per second
  intensity: 'low' | 'medium' | 'high';
}

const FlameDivider: React.FC<FlameDividerProps> = ({
  isActive,
  position,
  scrollSpeed,
  intensity,
}) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  // Flame animation frames
  const flameFrames = [
    '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥',
    '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥',
    '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥',
    '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥',
  ];

  // ASCII flame frames (alternative)
  const asciiFlameFrames = [
    '▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼',
    '▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼',
    '▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼',
    '▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼▲▼',
  ];

  // Intensity settings
  const intensitySettings = {
    low: {
      frameRate: 4,
      opacity: 0.6,
      height: '20px',
    },
    medium: {
      frameRate: 6,
      opacity: 0.8,
      height: '24px',
    },
    high: {
      frameRate: 8,
      opacity: 1.0,
      height: '28px',
    },
  };

  const settings = intensitySettings[intensity];

  // Animation loop
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % flameFrames.length);
    }, 1000 / settings.frameRate);

    return () => clearInterval(interval);
  }, [isActive, settings.frameRate]);

  // Scroll animation
  useEffect(() => {
    if (!isActive) return;

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      setScrollOffset(prev => {
        const newOffset = prev + scrollSpeed * deltaTime;
        // Reset when it scrolls off screen
        return newOffset > window.innerWidth ? -100 : newOffset;
      });

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isActive, scrollSpeed]);

  // Get position styles
  const getPositionStyle = () => {
    const baseStyle = {
      position: 'fixed' as const,
      left: 0,
      width: '100%',
      height: settings.height,
      zIndex: 1,
      fontFamily: 'VT323, monospace',
      fontSize: '16px',
      lineHeight: 1,
      pointerEvents: 'none' as const,
      userSelect: 'none' as const,
      overflow: 'hidden' as const,
      opacity: settings.opacity,
    };

    switch (position) {
      case 'top':
        return { ...baseStyle, top: 0 };
      case 'bottom':
        return { ...baseStyle, bottom: 0 };
      case 'top-of-editor':
        return { ...baseStyle, top: '48px' }; // Below title bar
      default:
        return { ...baseStyle, top: 0 };
    }
  };

  if (!isActive) return null;

  return (
    <div style={getPositionStyle()}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: scrollOffset,
          whiteSpace: 'nowrap',
          color: '#FF5555', // CGA light red
          textShadow: '0 0 4px #FF0000',
        }}
      >
        {flameFrames[currentFrame]}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: scrollOffset + window.innerWidth,
          whiteSpace: 'nowrap',
          color: '#FF5555',
          textShadow: '0 0 4px #FF0000',
        }}
      >
        {flameFrames[currentFrame]}
      </div>
    </div>
  );
};

export default FlameDivider;
