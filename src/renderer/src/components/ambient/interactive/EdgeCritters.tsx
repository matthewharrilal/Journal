import React, { useState, useEffect, useRef } from 'react';

interface EdgeCritter {
  id: string;
  edge: 'left' | 'right' | 'top' | 'bottom';
  x: number;
  y: number;
  state: 'hidden' | 'peeking' | 'watching';
  sprite: string;
  color: string;
  peekStartTime: number;
  peekDuration: number;
  watchCursor: boolean;
  hideOnApproach: boolean;
}

interface EdgeCrittersProps {
  isActive: boolean;
  peekChance: number; // 0-1 probability per second
  peekDuration: number; // How long to peek in milliseconds
  watchCursor: boolean;
  hideOnApproach: boolean;
  viewportWidth: number;
  viewportHeight: number;
}

const EdgeCritters: React.FC<EdgeCrittersProps> = ({
  isActive,
  peekChance,
  peekDuration,
  watchCursor,
  hideOnApproach,
  viewportWidth,
  viewportHeight,
}) => {
  const [critters, setCritters] = useState<EdgeCritter[]>([]);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const animationFrameRef = useRef<number>();

  // Critter sprites
  const critterSprites = {
    dragon: [
      '  /\\  ',
      ' /  \\ ',
      ' |><| ', // Eyes watching
    ],
    cat: [
      ' /\\_/\\ ',
      '( o.o )',
      ' > ^ < ',
    ],
    wizard: [
      '  △  ',
      ' /O\\ ',
      '  |  ',
    ],
    ghost: [
      '  ~~  ',
      ' ~  ~ ',
      '~    ~',
    ],
  };

  const critterColors = ['#FF5555', '#FFFFFF', '#AA00AA', '#55FFFF', '#FFFF55'];

  // Create a new critter
  const createCritter = (edge: 'left' | 'right' | 'top' | 'bottom'): EdgeCritter => {
    const spriteNames = Object.keys(critterSprites);
    const spriteName = spriteNames[Math.floor(Math.random() * spriteNames.length)] as keyof typeof critterSprites;
    const sprite = critterSprites[spriteName].join('\n');
    const color = critterColors[Math.floor(Math.random() * critterColors.length)];

    let x, y;
    switch (edge) {
      case 'left':
        x = -30;
        y = Math.random() * (viewportHeight - 200) + 100;
        break;
      case 'right':
        x = viewportWidth + 30;
        y = Math.random() * (viewportHeight - 200) + 100;
        break;
      case 'top':
        x = Math.random() * (viewportWidth - 200) + 100;
        y = -30;
        break;
      case 'bottom':
        x = Math.random() * (viewportWidth - 200) + 100;
        y = viewportHeight + 30;
        break;
    }

    return {
      id: `critter-${Date.now()}-${Math.random()}`,
      edge,
      x,
      y,
      state: 'hidden',
      sprite,
      color,
      peekStartTime: 0,
      peekDuration,
      watchCursor,
      hideOnApproach,
    };
  };

  // Check if cursor is near critter
  const isCursorNear = (critter: EdgeCritter, threshold: number = 100): boolean => {
    if (!hideOnApproach) return false;
    
    const distance = Math.sqrt(
      Math.pow(critter.x - mousePosition.x, 2) + Math.pow(critter.y - mousePosition.y, 2)
    );
    
    return distance < threshold;
  };

  // Update critters
  const updateCritters = (deltaTime: number) => {
    setCritters(prevCritters => {
      const now = Date.now();
      
      // Try to spawn new critters
      if (isActive && Math.random() < peekChance * deltaTime) {
        const edges: Array<'left' | 'right' | 'top' | 'bottom'> = ['left', 'right', 'top', 'bottom'];
        const edge = edges[Math.floor(Math.random() * edges.length)];
        
        // Check if we already have a critter on this edge
        const hasCritterOnEdge = prevCritters.some(c => c.edge === edge && c.state !== 'hidden');
        
        if (!hasCritterOnEdge) {
          const newCritter = createCritter(edge);
          newCritter.state = 'peeking';
          newCritter.peekStartTime = now;
          return [...prevCritters, newCritter];
        }
      }

      // Update existing critters
      return prevCritters.map(critter => {
        const newCritter = { ...critter };
        
        // Check if cursor is near (hide if so)
        if (isCursorNear(critter)) {
          newCritter.state = 'hidden';
          return newCritter;
        }
        
        // Update peek state
        if (critter.state === 'peeking') {
          const peekElapsed = now - critter.peekStartTime;
          
          if (peekElapsed >= critter.peekDuration) {
            newCritter.state = 'hidden';
          } else if (peekElapsed > critter.peekDuration * 0.3) {
            newCritter.state = 'watching';
          }
        }
        
        return newCritter;
      }).filter(critter => critter.state !== 'hidden' || Math.random() > 0.1 * deltaTime);
    });
  };

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (isActive) {
      document.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isActive]);

  // Animation loop
  useEffect(() => {
    if (!isActive) {
      setCritters([]);
      return;
    }

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateCritters(deltaTime);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive, peekChance, peekDuration, watchCursor, hideOnApproach, viewportWidth, viewportHeight]);

  if (!isActive || critters.length === 0) return null;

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
      {critters.map(critter => {
        if (critter.state === 'hidden') return null;

        const lines = critter.sprite.split('\n');
        const opacity = critter.state === 'peeking' ? 0.7 : 1;
        
        return (
          <div
            key={critter.id}
            style={{
              position: 'absolute',
              left: critter.x,
              top: critter.y,
              fontSize: '12px',
              color: critter.color,
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translate(-50%, -50%)',
              opacity,
              transition: 'opacity 0.3s ease',
              whiteSpace: 'pre',
              lineHeight: 1,
            }}
          >
            {lines.map((line, index) => (
              <div key={index} style={{ margin: 0, padding: 0 }}>
                {line}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default EdgeCritters;
