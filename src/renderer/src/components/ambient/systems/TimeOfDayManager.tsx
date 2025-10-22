import React, { useState, useEffect } from 'react';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

interface TimeOfDayConfig {
  name: TimeOfDay;
  startHour: number;
  endHour: number;
  backgroundTint: string;
  tintOpacity: number;
  mood: string;
  description: string;
}

interface TimeOfDayManagerProps {
  children: (timeOfDay: TimeOfDay, config: TimeOfDayConfig) => React.ReactNode;
}

const TimeOfDayManager: React.FC<TimeOfDayManagerProps> = ({ children }) => {
  const [currentTimeOfDay, setCurrentTimeOfDay] = useState<TimeOfDay>('morning');
  const [currentConfig, setCurrentConfig] = useState<TimeOfDayConfig | null>(null);

  // Time of day configurations
  const timeConfigs: TimeOfDayConfig[] = [
    {
      name: 'morning',
      startHour: 6,
      endHour: 12,
      backgroundTint: '#00AAAA', // Light blue tint
      tintOpacity: 0.05,
      mood: 'energetic',
      description: 'Morning - Fresh start, active creatures',
    },
    {
      name: 'afternoon',
      startHour: 12,
      endHour: 18,
      backgroundTint: '#FFFF55', // Yellow tint
      tintOpacity: 0.08,
      mood: 'productive',
      description: 'Afternoon - Peak productivity, focused creatures',
    },
    {
      name: 'evening',
      startHour: 18,
      endHour: 21,
      backgroundTint: '#FF5555', // Orange/red sunset
      tintOpacity: 0.06,
      mood: 'reflective',
      description: 'Evening - Sunset colors, contemplative creatures',
    },
    {
      name: 'night',
      startHour: 21,
      endHour: 6,
      backgroundTint: '#000080', // Dark blue
      tintOpacity: 0.1,
      mood: 'mysterious',
      description: 'Night - Dark atmosphere, magical creatures',
    },
  ];

  // Determine current time of day based on system time
  const getCurrentTimeOfDay = (): TimeOfDay => {
    const hour = new Date().getHours();
    
    for (const config of timeConfigs) {
      if (config.name === 'night') {
        // Night spans midnight (21:00 to 06:00)
        if (hour >= config.startHour || hour < config.endHour) {
          return config.name;
        }
      } else {
        // Other periods are within the same day
        if (hour >= config.startHour && hour < config.endHour) {
          return config.name;
        }
      }
    }
    
    return 'morning'; // Fallback
  };

  // Update time of day
  const updateTimeOfDay = () => {
    const newTimeOfDay = getCurrentTimeOfDay();
    const newConfig = timeConfigs.find(config => config.name === newTimeOfDay);
    
    if (newTimeOfDay !== currentTimeOfDay) {
      setCurrentTimeOfDay(newTimeOfDay);
      setCurrentConfig(newConfig || timeConfigs[0]);
    }
  };

  // Initialize and set up interval
  useEffect(() => {
    updateTimeOfDay();
    
    // Check every minute for time changes
    const interval = setInterval(updateTimeOfDay, 60000);
    
    return () => clearInterval(interval);
  }, []);

  // Get current config
  const config = currentConfig || timeConfigs[0];

  return (
    <>
      {/* Background tint overlay */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: config.backgroundTint,
          opacity: config.tintOpacity,
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'opacity 2s ease-in-out, background-color 2s ease-in-out',
        }}
      />
      
      {/* Render children with time context */}
      {children(currentTimeOfDay, config)}
    </>
  );
};

export default TimeOfDayManager;
