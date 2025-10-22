import React, { useState, useEffect } from 'react';
import { randomInt, randomChoice, randomCGAColor, generateId } from '../../utils/randomSpawn';

const DebugOverlay: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [stats, setStats] = useState({
    activeSprites: 0,
    activityState: 'active',
    fps: 0,
    lastFrameTime: 0,
  });

  // Toggle with Ctrl+Shift+D
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        setVisible(prev => !prev);
      }
    };
    
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  // FPS counter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const countFrames = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        setStats(prev => ({
          ...prev,
          fps: Math.round((frameCount * 1000) / (currentTime - lastTime)),
        }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(countFrames);
    };
    
    requestAnimationFrame(countFrames);
  }, []);

  // Test functions
  const triggerTestSprite = () => {
    // This would trigger a test sprite spawn in the real implementation
    console.log('Test sprite triggered');
  };

  const triggerTestNotification = () => {
    // This would trigger a test notification in the real implementation
    console.log('Test notification triggered');
  };

  const toggleIdleMode = () => {
    // This would toggle idle mode in the real implementation
    console.log('Idle mode toggled');
  };

  if (!visible) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: '10px',
        left: '10px',
        background: 'var(--cga-black)',
        border: '2px solid var(--cga-white)',
        padding: '8px',
        fontFamily: 'var(--font-terminal)',
        fontSize: '10px',
        color: 'var(--cga-white)',
        zIndex: 10000,
        minWidth: '200px',
      }}
    >
      <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
        AMBIENT ANIMATION DEBUG
      </div>
      
      <div style={{ marginBottom: '8px' }}>
        <div>Active Sprites: {stats.activeSprites}</div>
        <div>Activity State: {stats.activityState}</div>
        <div>FPS: {stats.fps}</div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <button 
          onClick={triggerTestSprite}
          style={{
            background: 'var(--cga-green)',
            color: 'var(--cga-black)',
            border: '1px solid var(--cga-white)',
            padding: '2px 4px',
            fontFamily: 'var(--font-terminal)',
            fontSize: '10px',
            cursor: 'pointer',
          }}
        >
          Spawn Sprite
        </button>
        
        <button 
          onClick={triggerTestNotification}
          style={{
            background: 'var(--cga-yellow)',
            color: 'var(--cga-black)',
            border: '1px solid var(--cga-white)',
            padding: '2px 4px',
            fontFamily: 'var(--font-terminal)',
            fontSize: '10px',
            cursor: 'pointer',
          }}
        >
          Show Notification
        </button>
        
        <button 
          onClick={toggleIdleMode}
          style={{
            background: 'var(--cga-cyan)',
            color: 'var(--cga-black)',
            border: '1px solid var(--cga-white)',
            padding: '2px 4px',
            fontFamily: 'var(--font-terminal)',
            fontSize: '10px',
            cursor: 'pointer',
          }}
        >
          Toggle Idle
        </button>
      </div>
      
      <div style={{ marginTop: '8px', fontSize: '8px', opacity: 0.7 }}>
        Press Ctrl+Shift+D to toggle
      </div>
    </div>
  );
};

export default DebugOverlay;
