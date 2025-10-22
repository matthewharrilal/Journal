import React, { useState, useEffect } from 'react';
import TempleOsSprites from './TempleOsSprites';
import ASCIIMarginArt from './ASCIIMarginArt';
import CursorTrail from './CursorTrail';
import IdleAnimations from './IdleAnimations';
import CornerActivityIndicator from './CornerActivityIndicator';
import RetroNotifications from './RetroNotifications';
import DebugOverlay from './DebugOverlay';

type UserActivityState = 'active' | 'idle' | 'away';

interface AmbientConfig {
  spritesEnabled: boolean;
  asciiArtEnabled: boolean;
  cursorTrailEnabled: boolean;
  idleAnimationsEnabled: boolean;
  activityLEDEnabled: boolean;
  notificationsEnabled: boolean;
  idleTimeoutMs: number;  // 30 seconds default
}

const AmbientAnimationManager: React.FC = () => {
  const [activityState, setActivityState] = useState<UserActivityState>('active');
  const [config] = useState<AmbientConfig>({
    spritesEnabled: true,
    asciiArtEnabled: true,
    cursorTrailEnabled: true,
    idleAnimationsEnabled: true,
    activityLEDEnabled: true,
    notificationsEnabled: true,
    idleTimeoutMs: 30000, // 30 seconds
  });
  
  // Track user activity
  useEffect(() => {
    let idleTimer: NodeJS.Timeout;
    
    const resetIdleTimer = () => {
      setActivityState('active');
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setActivityState('idle');
      }, config.idleTimeoutMs);
    };
    
    // Listen for user interactions
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, resetIdleTimer);
    });
    
    resetIdleTimer(); // Initialize
    
    return () => {
      clearTimeout(idleTimer);
      events.forEach(event => {
        document.removeEventListener(event, resetIdleTimer);
      });
    };
  }, [config.idleTimeoutMs]);
  
  return (
    <>
      {/* Always-on components */}
      {config.spritesEnabled && <TempleOsSprites />}
      {config.asciiArtEnabled && (
        <>
          <ASCIIMarginArt position="top-right" />
          <ASCIIMarginArt position="bottom-left" />
        </>
      )}
      {config.activityLEDEnabled && <CornerActivityIndicator />}
      
      {/* Activity-dependent components */}
      {config.cursorTrailEnabled && activityState === 'active' && <CursorTrail />}
      {config.idleAnimationsEnabled && activityState === 'idle' && <IdleAnimations />}
      
      {/* Event-based components */}
      {config.notificationsEnabled && <RetroNotifications />}
      
      {/* Debug overlay (development only) */}
      <DebugOverlay />
    </>
  );
};

export default AmbientAnimationManager;
