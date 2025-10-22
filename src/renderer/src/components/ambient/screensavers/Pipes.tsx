import React, { useState, useEffect, useRef } from 'react';

interface PipeSegment {
  id: string;
  x: number;
  y: number;
  direction: 'up' | 'down' | 'left' | 'right';
  color: string;
  age: number;
  maxAge: number;
}

interface PipesProps {
  isActive: boolean;
  maxPipes: number;
  growthSpeed: number;
  turnChance: number;
  viewportWidth: number;
  viewportHeight: number;
}

const Pipes: React.FC<PipesProps> = ({
  isActive,
  maxPipes,
  growthSpeed,
  turnChance,
  viewportWidth,
  viewportHeight,
}) => {
  const [pipes, setPipes] = useState<PipeSegment[]>([]);
  const animationFrameRef = useRef<number>();

  // CGA colors for pipes
  const pipeColors = ['#00AA00', '#AA00AA', '#00AAAA', '#AA5500', '#AAAAAA'];

  // Box-drawing characters for pipes
  const pipeChars = {
    'up': '│',
    'down': '│',
    'left': '─',
    'right': '─',
    'up-right': '└',
    'up-left': '┘',
    'down-right': '┌',
    'down-left': '┐',
    'left-right': '─',
    'up-down': '│',
  };

  // Create a new pipe
  const createPipe = (): PipeSegment => {
    const directions: Array<'up' | 'down' | 'left' | 'right'> = ['up', 'down', 'left', 'right'];
    const direction = directions[Math.floor(Math.random() * directions.length)];
    
    // Start from a random edge
    let x, y;
    switch (direction) {
      case 'up':
        x = Math.random() * viewportWidth;
        y = viewportHeight;
        break;
      case 'down':
        x = Math.random() * viewportWidth;
        y = 0;
        break;
      case 'left':
        x = viewportWidth;
        y = Math.random() * viewportHeight;
        break;
      case 'right':
        x = 0;
        y = Math.random() * viewportHeight;
        break;
    }

    return {
      id: `pipe-${Date.now()}-${Math.random()}`,
      x,
      y,
      direction,
      color: pipeColors[Math.floor(Math.random() * pipeColors.length)],
      age: 0,
      maxAge: 10000 + Math.random() * 20000, // 10-30 seconds
    };
  };

  // Get next position for a pipe segment
  const getNextPosition = (x: number, y: number, direction: string) => {
    const step = 16; // Pixels per step
    
    switch (direction) {
      case 'up':
        return { x, y: y - step };
      case 'down':
        return { x, y: y + step };
      case 'left':
        return { x: x - step, y };
      case 'right':
        return { x: x + step, y };
      default:
        return { x, y };
    }
  };

  // Check if position is valid (within bounds)
  const isValidPosition = (x: number, y: number) => {
    return x >= 0 && x < viewportWidth && y >= 0 && y < viewportHeight;
  };

  // Update pipes
  const updatePipes = (deltaTime: number) => {
    setPipes(prevPipes => {
      const newPipes = [...prevPipes];
      
      // Update existing pipes
      for (let i = newPipes.length - 1; i >= 0; i--) {
        const pipe = newPipes[i];
        pipe.age += deltaTime * 1000;
        
        // Remove old pipes
        if (pipe.age >= pipe.maxAge) {
          newPipes.splice(i, 1);
          continue;
        }
        
        // Grow pipe
        const nextPos = getNextPosition(pipe.x, pipe.y, pipe.direction);
        
        if (isValidPosition(nextPos.x, nextPos.y)) {
          pipe.x = nextPos.x;
          pipe.y = nextPos.y;
          
          // Random turn
          if (Math.random() < turnChance * deltaTime) {
            const directions: Array<'up' | 'down' | 'left' | 'right'> = ['up', 'down', 'left', 'right'];
            pipe.direction = directions[Math.floor(Math.random() * directions.length)];
          }
        } else {
          // Pipe hit edge, remove it
          newPipes.splice(i, 1);
        }
      }
      
      // Add new pipes if we have room
      if (newPipes.length < maxPipes && Math.random() < 0.1 * deltaTime) {
        newPipes.push(createPipe());
      }
      
      return newPipes;
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setPipes([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updatePipes(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, maxPipes, growthSpeed, turnChance, viewportWidth, viewportHeight]);

  if (!isActive || pipes.length === 0) return null;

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
      {pipes.map(pipe => (
        <div
          key={pipe.id}
          style={{
            position: 'absolute',
            left: pipe.x,
            top: pipe.y,
            fontSize: '16px',
            color: pipe.color,
            fontFamily: 'VT323, monospace',
            pointerEvents: 'none',
            userSelect: 'none',
            transform: 'translate(-50%, -50%)',
            opacity: Math.max(0.3, 1 - (pipe.age / pipe.maxAge)),
          }}
        >
          {pipeChars[pipe.direction]}
        </div>
      ))}
    </div>
  );
};

export default Pipes;
