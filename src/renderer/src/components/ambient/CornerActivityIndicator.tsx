import React, { useState, useEffect } from 'react';
import { randomInt, randomInterval } from '../../utils/randomSpawn';
import { AMBIENT_CONFIG } from '../../utils/ambientConfig';

interface ActivityLED {
  id: string;
  label: string;
  active: boolean;
  color: string;
  blinkPattern: number[]; // milliseconds on/off
  lastBlink: number;
}

const CornerActivityIndicator: React.FC = () => {
  const [leds, setLEDs] = useState<ActivityLED[]>([
    {
      id: 'hdd',
      label: 'HDD',
      active: false,
      color: AMBIENT_CONFIG.activityLED.hdd.color,
      blinkPattern: AMBIENT_CONFIG.activityLED.hdd.blinkPattern,
      lastBlink: 0,
    },
    {
      id: 'net',
      label: 'NET',
      active: false,
      color: AMBIENT_CONFIG.activityLED.net.color,
      blinkPattern: AMBIENT_CONFIG.activityLED.net.blinkPattern,
      lastBlink: 0,
    }
  ]);

  // Random activity triggers
  useEffect(() => {
    const triggerRandomActivity = (ledId: string) => {
      setLEDs(prev => prev.map(led => 
        led.id === ledId 
          ? { ...led, active: true, lastBlink: Date.now() }
          : led
      ));
      
      // Turn off after blink duration
      setTimeout(() => {
        setLEDs(prev => prev.map(led => 
          led.id === ledId 
            ? { ...led, active: false }
            : led
        ));
      }, leds.find(led => led.id === ledId)?.blinkPattern[0] || 100);
    };

    // HDD random activity
    const scheduleHDDActivity = () => {
      const delay = randomInterval(
        AMBIENT_CONFIG.activityLED.hdd.randomIntervalMs[0],
        AMBIENT_CONFIG.activityLED.hdd.randomIntervalMs[1]
      );
      setTimeout(() => {
        triggerRandomActivity('hdd');
        scheduleHDDActivity();
      }, delay);
    };

    // NET random activity
    const scheduleNETActivity = () => {
      const delay = randomInterval(
        AMBIENT_CONFIG.activityLED.net.randomIntervalMs[0],
        AMBIENT_CONFIG.activityLED.net.randomIntervalMs[1]
      );
      setTimeout(() => {
        triggerRandomActivity('net');
        scheduleNETActivity();
      }, delay);
    };

    scheduleHDDActivity();
    scheduleNETActivity();
  }, []);

  // Listen for save/load events (simplified - in real app would hook into actual events)
  useEffect(() => {
    const handleSaveEvent = () => {
      setLEDs(prev => prev.map(led => 
        led.id === 'hdd' 
          ? { ...led, active: true, lastBlink: Date.now() }
          : led
      ));
      
      setTimeout(() => {
        setLEDs(prev => prev.map(led => 
          led.id === 'hdd' 
            ? { ...led, active: false }
            : led
        ));
      }, 100);
    };

    // Listen for any keyboard activity as a proxy for "saving"
    const handleKeyPress = () => {
      if (Math.random() < 0.1) { // 10% chance on each keystroke
        handleSaveEvent();
      }
    };

    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, []);

  return (
    <div className="activity-led-container">
      {leds.map(led => (
        <div key={led.id} className="activity-led">
          <div 
            className={`led-light ${led.active ? 'active' : 'inactive'}`}
            style={{
              '--led-color': led.color,
            } as React.CSSProperties}
          />
          <span>{led.label}</span>
        </div>
      ))}
    </div>
  );
};

export default CornerActivityIndicator;
