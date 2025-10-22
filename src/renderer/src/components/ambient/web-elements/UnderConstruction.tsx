import React, { useState, useEffect } from 'react';

interface UnderConstructionProps {
  isActive: boolean;
  showProbability: number; // 0-1 probability of showing
  duration: number; // How long to show in milliseconds
  position: 'bottom-center' | 'top-center' | 'center';
}

const UnderConstruction: React.FC<UnderConstructionProps> = ({
  isActive,
  showProbability,
  duration,
  position,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [showTimer, setShowTimer] = useState<NodeJS.Timeout | null>(null);

  // Animation frames
  const frames = [
    '⚠ UNDER CONSTRUCTION ⚠',
    '▲ UNDER CONSTRUCTION ▲',
    '⚠ UNDER CONSTRUCTION ⚠',
    '▲ UNDER CONSTRUCTION ▲',
  ];

  // Randomly show the sign
  const tryShowSign = () => {
    if (isActive && Math.random() < showProbability) {
      setIsVisible(true);
      setCurrentFrame(0);
      
      // Hide after duration
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, duration);
      
      setShowTimer(timer);
    }
  };

  // Animation loop
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % frames.length);
    }, 500); // Change frame every 500ms

    return () => clearInterval(interval);
  }, [isVisible]);

  // Random show timer
  useEffect(() => {
    if (!isActive) {
      setIsVisible(false);
      if (showTimer) {
        clearTimeout(showTimer);
        setShowTimer(null);
      }
      return;
    }

    // Try to show every 30 seconds
    const interval = setInterval(tryShowSign, 30000);
    
    // Initial attempt after 5 seconds
    const initialTimeout = setTimeout(tryShowSign, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
      if (showTimer) {
        clearTimeout(showTimer);
      }
    };
  }, [isActive, showProbability, duration]);

  // Get position styles
  const getPositionStyle = () => {
    const baseStyle = {
      position: 'fixed' as const,
      zIndex: 10000,
      fontFamily: 'VT323, monospace',
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#000',
      background: 'repeating-linear-gradient(45deg, #000, #000 10px, #FFFF55 10px, #FFFF55 20px)',
      padding: '8px 16px',
      border: '2px solid #000',
      borderRadius: '4px',
      textAlign: 'center' as const,
      whiteSpace: 'nowrap' as const,
      pointerEvents: 'none' as const,
      userSelect: 'none' as const,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.8)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
    };

    switch (position) {
      case 'bottom-center':
        return { ...baseStyle, bottom: '20px', left: '50%', transform: `translateX(-50%) ${isVisible ? 'scale(1)' : 'scale(0.8)'}` };
      case 'top-center':
        return { ...baseStyle, top: '80px', left: '50%', transform: `translateX(-50%) ${isVisible ? 'scale(1)' : 'scale(0.8)'}` };
      case 'center':
        return { 
          ...baseStyle, 
          top: '50%', 
          left: '50%', 
          transform: `translate(-50%, -50%) ${isVisible ? 'scale(1)' : 'scale(0.8)'}` 
        };
      default:
        return { ...baseStyle, bottom: '20px', left: '50%', transform: `translateX(-50%) ${isVisible ? 'scale(1)' : 'scale(0.8)'}` };
    }
  };

  if (!isVisible) return null;

  return (
    <div style={getPositionStyle()}>
      {frames[currentFrame]}
    </div>
  );
};

export default UnderConstruction;
