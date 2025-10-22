import React, { useState, useEffect } from 'react';
import { randomInt, randomChoice, randomBrightCGAColor, generateId } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

interface Sparkle {
  id: string;
  x: number;
  y: number;
  char: string;  // '·' '•' '∙' '○' '●'
  color: string;
  createdAt: number;
  lifetime: number;  // milliseconds
}

const CursorTrail: React.FC = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  // Create sparkles at cursor position
  const createSparkles = (x: number, y: number, count: number): Sparkle[] => {
    const config = AMBIENT_CONFIG.cursorTrail;
    const sparkles: Sparkle[] = [];
    
    for (let i = 0; i < count; i++) {
      const offsetX = randomInt(-config.offsetRange[1], config.offsetRange[1]);
      const offsetY = randomInt(-config.offsetRange[1], config.offsetRange[1]);
      
      sparkles.push({
        id: generateId(),
        x: x + offsetX,
        y: y + offsetY,
        char: randomChoice(config.characters),
        color: randomBrightCGAColor(),
        createdAt: Date.now(),
        lifetime: config.lifetimeMs,
      });
    }
    
    return sparkles;
  };

  // Get approximate cursor position (fallback to center if not available)
  const getCursorPosition = (): { x: number; y: number } => {
    // Try to get cursor position from editor or use center as fallback
    const editorElement = document.querySelector('.ProseMirror');
    if (editorElement) {
      const rect = editorElement.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    
    // Fallback to screen center
    return {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
  };

  // Listen for keypress events
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Only spawn on character keys, not modifiers
      if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
        const cursorPos = getCursorPosition();
        const sparkleCount = randomInt(
          AMBIENT_CONFIG.cursorTrail.sparklesPerKeypress[0],
          AMBIENT_CONFIG.cursorTrail.sparklesPerKeypress[1]
        );
        
        const newSparkles = createSparkles(cursorPos.x, cursorPos.y, sparkleCount);
        setSparkles(prev => [...prev, ...newSparkles]);
      }
    };
    
    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, []);

  // Cleanup expired sparkles
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setSparkles(prev => 
        prev.filter(s => (now - s.createdAt) < s.lifetime)
      );
    }, 100);
    
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="cursor-trail-container">
      {sparkles.map(sparkle => (
        <span
          key={sparkle.id}
          className="cursor-sparkle"
          style={{
            left: `${sparkle.x}px`,
            top: `${sparkle.y}px`,
            color: sparkle.color,
            animation: `sparkle-fade ${sparkle.lifetime}ms linear forwards`,
          }}
        >
          {sparkle.char}
        </span>
      ))}
    </div>
  );
};

export default CursorTrail;
