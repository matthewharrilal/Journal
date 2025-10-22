import React, { useState, useEffect } from 'react';
import { randomChoice } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

interface RetroNotification {
  id: string;
  type: 'achievement' | 'milestone' | 'easter-egg';
  title: string;
  message: string;
  icon?: string;  // ASCII character
  duration: number;  // milliseconds
  createdAt: number;
}

const RetroNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<RetroNotification[]>([]);
  const [entryCount, setEntryCount] = useState(0);

  // Check for achievement triggers
  useEffect(() => {
    // Simulate entry count tracking (in real app, this would come from store)
    const handleNewEntry = () => {
      setEntryCount(prev => {
        const newCount = prev + 1;
        
        // Check for achievements
        if (newCount === 1) {
          showNotification({
            id: 'first-entry',
            type: 'achievement',
            title: 'ACHIEVEMENT UNLOCKED',
            message: 'First Entry Created!',
            icon: '★',
            duration: AMBIENT_CONFIG.notifications.defaultDurationMs,
            createdAt: Date.now(),
          });
        } else if (newCount === 10) {
          showNotification({
            id: 'ten-entries',
            type: 'milestone',
            title: 'MILESTONE',
            message: '10 Entries Written',
            icon: '✦',
            duration: AMBIENT_CONFIG.notifications.defaultDurationMs,
            createdAt: Date.now(),
          });
        }
        
        return newCount;
      });
    };

    // Listen for "new entry" events (simplified - in real app would hook into actual events)
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && Math.random() < 0.05) { // 5% chance on Enter
        handleNewEntry();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Check for time-based easter eggs
  useEffect(() => {
    const checkEasterEggs = () => {
      const now = new Date();
      
      // Night owl easter egg (3:33 AM)
      if (now.getHours() === 3 && now.getMinutes() === 33) {
        showNotification({
          id: 'night-owl',
          type: 'easter-egg',
          title: 'EASTER EGG',
          message: 'Late Night Owl',
          icon: '☾',
          duration: AMBIENT_CONFIG.notifications.defaultDurationMs,
          createdAt: Date.now(),
        });
      }
    };

    // Check every minute
    const interval = setInterval(checkEasterEggs, 60000);
    checkEasterEggs(); // Check immediately

    return () => clearInterval(interval);
  }, []);

  const showNotification = (notification: RetroNotification) => {
    setNotifications(prev => [...prev, notification]);
    
    // Auto-remove after duration
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, notification.duration);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <>
      {notifications.map(notification => (
        <div
          key={notification.id}
          className="retro-notification"
          onClick={() => removeNotification(notification.id)}
        >
          <div className="notification-chrome">
            {`╔═══════════════════════════════════╗
║  ${notification.icon || '★'}  ${notification.title.padEnd(25)}  ${notification.icon || '★'}       ║
╠═══════════════════════════════════╣
║                                   ║
║  ${notification.message.padEnd(33)}             ║
║                                   ║
║  [OK]                             ║
╚═══════════════════════════════════╝`}
          </div>
        </div>
      ))}
    </>
  );
};

export default RetroNotifications;
