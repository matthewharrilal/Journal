import React, { useState, useEffect, useRef } from 'react';

interface Star {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
  character: string;
  color: string;
}

interface TwinkleStarsProps {
  isActive: boolean;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  count: number;
  viewportWidth: number;
  viewportHeight: number;
}

const TwinkleStars: React.FC<TwinkleStarsProps> = ({
  isActive,
  timeOfDay,
  count,
  viewportWidth,
  viewportHeight,
}) => {
  const [stars, setStars] = useState<Star[]>([]);
  const animationFrameRef = useRef<number>();

  // Star characters
  const starChars = ['·', '✦', '✧', '*', '✩', '✪', '✫', '✬'];

  // Star colors (CGA palette)
  const starColors = ['#FFFFFF', '#FFFF55', '#55FFFF', '#FF55FF', '#AAAAAA'];

  // Only show stars at night
  const shouldShowStars = isActive && timeOfDay === 'night';

  // Create stars
  const createStars = () => {
    const newStars: Star[] = [];
    
    for (let i = 0; i < count; i++) {
      newStars.push({
        id: `star-${i}`,
        x: Math.random() * viewportWidth,
        y: Math.random() * (viewportHeight * 0.6), // Only in top 60% of screen
        size: 8 + Math.random() * 8,
        opacity: 0.3 + Math.random() * 0.7,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random() * 1.5,
        character: starChars[Math.floor(Math.random() * starChars.length)],
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }
    
    return newStars;
  };

  // Update stars
  const updateStars = (deltaTime: number) => {
    setStars(prevStars => 
      prevStars.map(star => ({
        ...star,
        twinklePhase: star.twinklePhase + star.twinkleSpeed * deltaTime,
        opacity: 0.3 + 0.7 * (Math.sin(star.twinklePhase) * 0.5 + 0.5),
      }))
    );
  };

  // Initialize stars
  useEffect(() => {
    if (shouldShowStars) {
      setStars(createStars());
    } else {
      setStars([]);
    }
  }, [shouldShowStars, count, viewportWidth, viewportHeight]);

  // Animation loop
  useEffect(() => {
    if (!shouldShowStars) {
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateStars(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [shouldShowStars]);

  if (!shouldShowStars || stars.length === 0) return null;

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
      {stars.map(star => (
        <div
          key={star.id}
          style={{
            position: 'absolute',
            left: star.x,
            top: star.y,
            fontSize: `${star.size}px`,
            color: star.color,
            opacity: star.opacity,
            fontFamily: 'VT323, monospace',
            pointerEvents: 'none',
            userSelect: 'none',
            transform: 'translate(-50%, -50%)',
            textShadow: `0 0 ${star.size / 2}px ${star.color}`,
          }}
        >
          {star.character}
        </div>
      ))}
    </div>
  );
};

export default TwinkleStars;
