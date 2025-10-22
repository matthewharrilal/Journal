import React, { useState, useEffect } from 'react';
import { randomInt, randomChoice, randomCGAColor, randomInterval } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

type IdleAnimationType = 
  | 'flying-pixel'      // Small pixel flies across screen
  | 'blinking-star'     // Star icon blinks in corner
  | 'scrolling-text'    // Ticker tape text
  | 'waving-flag';      // Pixelated flag waves

interface IdleAnimation {
  id: string;
  type: IdleAnimationType;
  active: boolean;
  config: any;
}

const IdleAnimations: React.FC = () => {
  const [animations, setAnimations] = useState<IdleAnimation[]>([]);

  // Flying Pixel Animation
  const FlyingPixel: React.FC = () => {
    const [isActive, setIsActive] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [color, setColor] = useState(randomCGAColor());

    useEffect(() => {
      const triggerAnimation = () => {
        if (!isActive) {
          setIsActive(true);
          setPosition({
            x: 0,
            y: randomInt(20, 80), // Random height percentage
          });
          setColor(randomCGAColor());
          
          // Reset after animation completes
          setTimeout(() => setIsActive(false), 2000);
        }
      };

      const scheduleNext = () => {
        const delay = randomInterval(
          AMBIENT_CONFIG.idleAnimations.flyingPixel.intervalMs[0],
          AMBIENT_CONFIG.idleAnimations.flyingPixel.intervalMs[1]
        );
        setTimeout(() => {
          triggerAnimation();
          scheduleNext();
        }, delay);
      };

      scheduleNext();
    }, [isActive]);

    if (!isActive) return null;

    return (
      <div
        className="flying-pixel"
        style={{
          position: 'fixed',
          left: `${position.x}%`,
          top: `${position.y}%`,
          width: `${AMBIENT_CONFIG.idleAnimations.flyingPixel.size}px`,
          height: `${AMBIENT_CONFIG.idleAnimations.flyingPixel.size}px`,
          backgroundColor: color,
          zIndex: 1,
          animation: 'pixel-fly 2s linear forwards',
        }}
      />
    );
  };

  // Blinking Star Animation
  const BlinkingStar: React.FC = () => {
    return (
      <div
        className="blinking-star"
        style={{
          position: 'fixed',
          top: '8px',
          left: '8px',
          fontSize: '16px',
          color: 'var(--cga-yellow)',
          zIndex: 1000,
          animation: 'star-blink 2.9s infinite',
        }}
      >
        ★
      </div>
    );
  };

  // Scrolling Text Animation
  const ScrollingText: React.FC = () => {
    const [currentMessage, setCurrentMessage] = useState(randomChoice(AMBIENT_CONFIG.idleAnimations.scrollingText.messages));
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
      const triggerAnimation = () => {
        if (!isActive) {
          setIsActive(true);
          setCurrentMessage(randomChoice(AMBIENT_CONFIG.idleAnimations.scrollingText.messages));
          
          // Reset after animation completes
          setTimeout(() => setIsActive(false), 3000);
        }
      };

      const scheduleNext = () => {
        const delay = randomInt(10000, 20000); // 10-20 seconds
        setTimeout(() => {
          triggerAnimation();
          scheduleNext();
        }, delay);
      };

      scheduleNext();
    }, [isActive]);

    if (!isActive) return null;

    return (
      <div
        className="scrolling-text"
        style={{
          position: 'fixed',
          bottom: '4px',
          left: '0',
          fontSize: '12px',
          fontFamily: 'var(--font-terminal)',
          color: 'var(--cga-light-gray)',
          opacity: AMBIENT_CONFIG.idleAnimations.scrollingText.opacity,
          zIndex: 1,
          animation: 'ticker-scroll 3s linear forwards',
        }}
      >
        {currentMessage}
      </div>
    );
  };

  // Waving Flag Animation
  const WavingFlag: React.FC = () => {
    const [frame, setFrame] = useState(0);
    
    const flagFrames = [
      ['  |', ' /', '/'],
      ['  |', ' |', '|'],
      ['  |', ' \\', '\\'],
      ['  |', ' |', '|'],
    ];

    useEffect(() => {
      const interval = setInterval(() => {
        setFrame(prev => (prev + 1) % flagFrames.length);
      }, 1000 / AMBIENT_CONFIG.idleAnimations.wavingFlag.frameRate);

      return () => clearInterval(interval);
    }, []);

    return (
      <div
        className="waving-flag"
        style={{
          position: 'fixed',
          top: '48px',
          right: '16px',
          fontSize: '12px',
          fontFamily: 'var(--font-terminal)',
          color: 'var(--cga-red)',
          lineHeight: 1,
          zIndex: 1,
        }}
      >
        {flagFrames[frame].join('\n')}
      </div>
    );
  };

  return (
    <>
      <FlyingPixel />
      <BlinkingStar />
      <ScrollingText />
      <WavingFlag />
    </>
  );
};

export default IdleAnimations;
