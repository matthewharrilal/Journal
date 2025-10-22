import React, { useState, useEffect } from 'react';

interface VisitorCounterProps {
  isActive: boolean;
  entryCount: number;
  position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  style: 'digital-7-segment' | 'retro-lcd' | 'led-matrix';
}

const VisitorCounter: React.FC<VisitorCounterProps> = ({
  isActive,
  entryCount,
  position,
  style,
}) => {
  const [displayCount, setDisplayCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animate counter when entry count changes
  useEffect(() => {
    if (entryCount !== displayCount) {
      setIsAnimating(true);
      
      const duration = 1000; // 1 second animation
      const startTime = Date.now();
      const startCount = displayCount;
      const targetCount = entryCount;
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease out)
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentCount = Math.floor(startCount + (targetCount - startCount) * easedProgress);
        setDisplayCount(currentCount);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [entryCount, displayCount]);

  // Get position styles
  const getPositionStyle = () => {
    const baseStyle = {
      position: 'fixed' as const,
      zIndex: 1000,
      fontFamily: 'VT323, monospace',
      fontSize: '12px',
      color: '#00FF00', // Phosphor green
      background: '#000',
      border: '1px solid #00FF00',
      padding: '4px 8px',
      borderRadius: '2px',
      pointerEvents: 'none' as const,
      userSelect: 'none' as const,
      textAlign: 'center' as const,
      minWidth: '80px',
    };

    switch (position) {
      case 'bottom-right':
        return { ...baseStyle, bottom: '20px', right: '20px' };
      case 'bottom-left':
        return { ...baseStyle, bottom: '20px', left: '20px' };
      case 'top-right':
        return { ...baseStyle, top: '80px', right: '20px' };
      case 'top-left':
        return { ...baseStyle, top: '80px', left: '20px' };
      default:
        return { ...baseStyle, bottom: '20px', right: '20px' };
    }
  };

  // Get style-specific formatting
  const getFormattedCount = () => {
    const paddedCount = displayCount.toString().padStart(6, '0');
    
    switch (style) {
      case 'digital-7-segment':
        return `Entries: ${paddedCount}`;
      case 'retro-lcd':
        return `[${paddedCount}]`;
      case 'led-matrix':
        return `● ${paddedCount} ●`;
      default:
        return `Entries: ${paddedCount}`;
    }
  };

  if (!isActive) return null;

  return (
    <div
      style={{
        ...getPositionStyle(),
        opacity: isAnimating ? 0.8 : 1,
        transform: isAnimating ? 'scale(1.05)' : 'scale(1)',
        transition: 'opacity 0.1s ease, transform 0.1s ease',
        boxShadow: isAnimating ? '0 0 10px #00FF00' : 'none',
      }}
    >
      {getFormattedCount()}
    </div>
  );
};

export default VisitorCounter;
