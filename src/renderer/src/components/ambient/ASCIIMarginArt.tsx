import React, { useState, useEffect } from 'react';
import { randomInt, randomChoice, randomInterval } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

interface ASCIIArt {
  id: string;
  content: string[];  // Array of lines
  width: number;      // Character width
  height: number;     // Line count
  theme: 'geometric' | 'floral' | 'tech' | 'mystical';
}

// ASCII Art Library (20+ patterns)
const ASCII_LIBRARY: ASCIIArt[] = [
  {
    id: 'box1',
    content: [
      '╔═══════╗',
      '║       ║',
      '║   ★   ║',
      '║       ║',
      '╚═══════╝'
    ],
    width: 9,
    height: 5,
    theme: 'geometric'
  },
  {
    id: 'wave1',
    content: [
      '～～～～～',
      '  ～～～～',
      '～～～～～',
    ],
    width: 7,
    height: 3,
    theme: 'floral'
  },
  {
    id: 'diamond',
    content: [
      '   ◇   ',
      '  ◇◇◇  ',
      ' ◇◇◇◇◇ ',
      '  ◇◇◇  ',
      '   ◇   '
    ],
    width: 7,
    height: 5,
    theme: 'geometric'
  },
  {
    id: 'tree',
    content: [
      '   ▲   ',
      '  ▲▲▲  ',
      ' ▲▲▲▲▲ ',
      '   │   ',
      '   │   '
    ],
    width: 7,
    height: 5,
    theme: 'floral'
  },
  {
    id: 'star',
    content: [
      '   ✦   ',
      ' ✦ ✦ ✦ ',
      '  ✦✦✦  ',
      ' ✦ ✦ ✦ ',
      '   ✦   '
    ],
    width: 7,
    height: 5,
    theme: 'mystical'
  },
  {
    id: 'circuit',
    content: [
      '┌─┐ ┌─┐',
      '│ │ │ │',
      '└─┘ └─┘',
      '  ───  '
    ],
    width: 9,
    height: 4,
    theme: 'tech'
  },
  {
    id: 'heart',
    content: [
      ' ♥   ♥ ',
      '♥♥♥ ♥♥♥',
      ' ♥♥♥♥♥ ',
      '  ♥♥♥  ',
      '   ♥   '
    ],
    width: 8,
    height: 5,
    theme: 'floral'
  },
  {
    id: 'cross',
    content: [
      '   ┼   ',
      '   ┼   ',
      ' ─┼─   ',
      '   ┼   ',
      '   ┼   '
    ],
    width: 7,
    height: 5,
    theme: 'mystical'
  },
  {
    id: 'arrow',
    content: [
      '   ▶   ',
      '  ▶▶▶  ',
      ' ▶▶▶▶▶ ',
      '  ▶▶▶  ',
      '   ▶   '
    ],
    width: 7,
    height: 5,
    theme: 'tech'
  },
  {
    id: 'flower',
    content: [
      '  ✿✿✿  ',
      ' ✿✿✿✿✿ ',
      '  ✿✿✿  ',
      '   ✿   ',
      '   ✿   '
    ],
    width: 8,
    height: 5,
    theme: 'floral'
  },
  {
    id: 'gear',
    content: [
      '  ◈◈◈  ',
      ' ◈◈◈◈◈ ',
      '◈◈◈ ◈◈◈',
      ' ◈◈◈◈◈ ',
      '  ◈◈◈  '
    ],
    width: 8,
    height: 5,
    theme: 'tech'
  },
  {
    id: 'moon',
    content: [
      '   ☾   ',
      '  ☾☾☾  ',
      ' ☾☾☾☾☾ ',
      '  ☾☾☾  ',
      '   ☾   '
    ],
    width: 7,
    height: 5,
    theme: 'mystical'
  },
  {
    id: 'sun',
    content: [
      '   ☀   ',
      '  ☀☀☀  ',
      ' ☀☀☀☀☀ ',
      '  ☀☀☀  ',
      '   ☀   '
    ],
    width: 7,
    height: 5,
    theme: 'mystical'
  },
  {
    id: 'spiral',
    content: [
      '  ◐◐◐  ',
      ' ◐◐◐◐◐ ',
      '◐◐◐ ◐◐◐',
      ' ◐◐◐◐◐ ',
      '  ◐◐◐  '
    ],
    width: 8,
    height: 5,
    theme: 'mystical'
  },
  {
    id: 'bracket',
    content: [
      '┌─────┐',
      '│     │',
      '│  ◇  │',
      '│     │',
      '└─────┘'
    ],
    width: 7,
    height: 5,
    theme: 'geometric'
  },
  {
    id: 'dots',
    content: [
      '●   ●',
      '  ●  ',
      '●   ●',
      '  ●  ',
      '●   ●'
    ],
    width: 5,
    height: 5,
    theme: 'geometric'
  },
  {
    id: 'lines',
    content: [
      '│││││',
      '└└└└└',
      '┌┌┌┌┌',
      '│││││',
      '└└└└└'
    ],
    width: 5,
    height: 5,
    theme: 'tech'
  },
  {
    id: 'waves',
    content: [
      '～～～～～',
      ' ～～～～ ',
      '～～～～～',
      ' ～～～～ ',
      '～～～～～'
    ],
    width: 7,
    height: 5,
    theme: 'floral'
  },
  {
    id: 'grid',
    content: [
      '┌─┬─┬─┐',
      '├─┼─┼─┤',
      '├─┼─┼─┤',
      '└─┴─┴─┘'
    ],
    width: 7,
    height: 4,
    theme: 'tech'
  },
  {
    id: 'sparkle',
    content: [
      '  ✦  ',
      ' ✦✦✦ ',
      '✦✦✦✦✦',
      ' ✦✦✦ ',
      '  ✦  '
    ],
    width: 5,
    height: 5,
    theme: 'mystical'
  }
];

interface ASCIIMarginArtProps {
  position: 'top-right' | 'bottom-left';
}

const ASCIIMarginArt: React.FC<ASCIIMarginArtProps> = ({ position }) => {
  const [currentArt, setCurrentArt] = useState<ASCIIArt | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Initialize with random art
  useEffect(() => {
    const randomArt = randomChoice(ASCII_LIBRARY);
    setCurrentArt(randomArt);
  }, []);

  // Rotation logic
  useEffect(() => {
    const scheduleNextRotation = () => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        
        // Fade out current art
        setTimeout(() => {
          const newArt = randomChoice(ASCII_LIBRARY);
          setCurrentArt(newArt);
          
          // Fade in new art
          setTimeout(() => {
            setIsTransitioning(false);
          }, AMBIENT_CONFIG.asciiArt.fadeTransitionMs / 2);
        }, AMBIENT_CONFIG.asciiArt.fadeTransitionMs / 2);
      }
      
      // Schedule next rotation
      const nextRotationDelay = randomInterval(
        AMBIENT_CONFIG.asciiArt.rotationIntervalMs[0],
        AMBIENT_CONFIG.asciiArt.rotationIntervalMs[1]
      );
      
      setTimeout(scheduleNextRotation, nextRotationDelay);
    };

    // Start rotation cycle
    const initialDelay = randomInt(5000, 15000); // Random initial delay
    setTimeout(scheduleNextRotation, initialDelay);
  }, [isTransitioning]);

  if (!currentArt) return null;

  return (
    <div 
      className={`ascii-margin-art ${position}`}
      style={{
        opacity: isTransitioning ? 0 : AMBIENT_CONFIG.asciiArt.opacity,
        transition: `opacity ${AMBIENT_CONFIG.asciiArt.fadeTransitionMs}ms ease-in-out`,
      }}
    >
      {currentArt.content.join('\n')}
    </div>
  );
};

export default ASCIIMarginArt;
