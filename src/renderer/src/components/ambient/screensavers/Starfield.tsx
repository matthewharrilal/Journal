import React, { useState, useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number; // Depth for 3D effect
  speed: number;
  size: number;
  brightness: number;
}

interface StarfieldProps {
  isActive: boolean;
  starCount: number;
  speed: number;
  viewportWidth: number;
  viewportHeight: number;
}

const Starfield: React.FC<StarfieldProps> = ({
  isActive,
  starCount,
  speed,
  viewportWidth,
  viewportHeight,
}) => {
  const [stars, setStars] = useState<Star[]>([]);
  const animationFrameRef = useRef<number>();

  // Star characters based on size/brightness
  const starChars = ['·', '•', '○', '●'];

  // Initialize stars
  const initializeStars = () => {
    const newStars: Star[] = [];
    
    for (let i = 0; i < starCount; i++) {
      newStars.push({
        x: Math.random() * viewportWidth,
        y: Math.random() * viewportHeight,
        z: Math.random() * 1000 + 1, // Depth from 1 to 1001
        speed: speed + Math.random() * speed * 0.5,
        size: Math.random() * 3 + 1,
        brightness: Math.random(),
      });
    }
    
    return newStars;
  };

  // Update stars
  const updateStars = (deltaTime: number) => {
    setStars(prevStars => 
      prevStars.map(star => {
        // Move star toward viewer (decrease z)
        const newZ = star.z - star.speed * deltaTime;
        
        // If star has passed the viewer, respawn it
        if (newZ <= 0) {
          return {
            x: Math.random() * viewportWidth,
            y: Math.random() * viewportHeight,
            z: 1000,
            speed: star.speed,
            size: Math.random() * 3 + 1,
            brightness: Math.random(),
          };
        }
        
        // Calculate 2D position based on 3D position
        const perspective = 200; // Perspective factor
        const x = (star.x - viewportWidth / 2) * (perspective / newZ) + viewportWidth / 2;
        const y = (star.y - viewportHeight / 2) * (perspective / newZ) + viewportHeight / 2;
        
        return {
          ...star,
          x,
          y,
          z: newZ,
        };
      })
    );
  };

  // Initialize stars when component mounts or becomes active
  useEffect(() => {
    if (isActive) {
      setStars(initializeStars());
    } else {
      setStars([]);
    }
  }, [isActive, starCount, viewportWidth, viewportHeight]);

  // Animation loop
  useEffect(() => {
    if (!isActive || stars.length === 0) {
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
  }, [isActive, stars.length, speed]);

  if (!isActive || stars.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {stars.map((star, index) => {
        // Calculate star properties based on depth
        const depthRatio = 1 - (star.z / 1000);
        const starSize = star.size * (1 + depthRatio * 2);
        const starOpacity = star.brightness * (0.3 + depthRatio * 0.7);
        const charIndex = Math.min(
          Math.floor(depthRatio * starChars.length),
          starChars.length - 1
        );
        
        // Only render stars that are on screen
        if (star.x < 0 || star.x > viewportWidth || star.y < 0 || star.y > viewportHeight) {
          return null;
        }

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: star.x,
              top: star.y,
              fontSize: `${starSize}px`,
              color: `rgba(255, 255, 255, ${starOpacity})`,
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translate(-50%, -50%)',
              textShadow: `0 0 ${starSize}px rgba(255, 255, 255, ${starOpacity * 0.5})`,
            }}
          >
            {starChars[charIndex]}
          </div>
        );
      })}
    </div>
  );
};

export default Starfield;
