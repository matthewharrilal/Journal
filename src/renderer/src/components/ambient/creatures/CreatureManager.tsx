import React, { useState, useEffect, useRef } from 'react';
import PixelCreature from './PixelCreature';
import { PIXEL_CREATURES, TimeOfDay, TIME_CREATURE_FILTERS } from './creatures-library';

interface CreatureInstance {
  id: string;
  creature: typeof PIXEL_CREATURES[0];
  startX: number;
  startY: number;
}

interface CreatureManagerProps {
  timeOfDay: TimeOfDay;
  isActive: boolean;
  viewportWidth: number;
  viewportHeight: number;
}

const CreatureManager: React.FC<CreatureManagerProps> = ({
  timeOfDay,
  isActive,
  viewportWidth,
  viewportHeight,
}) => {
  const [creatures, setCreatures] = useState<CreatureInstance[]>([]);
  const spawnIntervalRef = useRef<NodeJS.Timeout>();
  const creatureCountsRef = useRef<Record<string, number>>({});

  // Get creatures available for current time of day
  const getAvailableCreatures = () => {
    const timeFilter = TIME_CREATURE_FILTERS[timeOfDay];
    return PIXEL_CREATURES.filter(creature => 
      timeFilter.includes(creature.name as any)
    );
  };

  // Get spawn position based on creature behavior
  const getSpawnPosition = (creature: typeof PIXEL_CREATURES[0]) => {
    const margin = 20;
    
    switch (creature.behavior) {
      case 'walk-across-bottom':
        return {
          x: creature.direction === 'right' ? -50 : viewportWidth + 50,
          y: viewportHeight - 100, // Bottom area
        };
      case 'walk-across-top':
        return {
          x: creature.direction === 'right' ? -50 : viewportWidth + 50,
          y: 50, // Top area
        };
      case 'fly-across-top':
        return {
          x: creature.direction === 'right' ? -50 : viewportWidth + 50,
          y: 30, // Very top
        };
      case 'wander-with-stops':
      case 'shamble-slowly':
      case 'bounce-around':
        return {
          x: Math.random() * (viewportWidth - 100) + 50,
          y: Math.random() * (viewportHeight - 200) + 100,
        };
      case 'peek-from-edge':
        const edge = Math.random() > 0.5 ? 'left' : 'right';
        return {
          x: edge === 'left' ? -30 : viewportWidth + 30,
          y: Math.random() * (viewportHeight - 200) + 100,
        };
      default:
        return {
          x: Math.random() * (viewportWidth - 100) + 50,
          y: Math.random() * (viewportHeight - 200) + 100,
        };
    }
  };

  // Spawn a creature
  const spawnCreature = () => {
    if (!isActive) return;

    const availableCreatures = getAvailableCreatures();
    if (availableCreatures.length === 0) return;

    // Select creature based on spawn chance and rarity - INCREASED PROBABILITY!
    const totalSpawnChance = availableCreatures.reduce((sum, creature) => sum + creature.spawnChance, 0);
    let random = Math.random() * totalSpawnChance * 2; // DOUBLE the spawn probability!
    
    let selectedCreature = availableCreatures[0];
    for (const creature of availableCreatures) {
      random -= creature.spawnChance;
      if (random <= 0) {
        selectedCreature = creature;
        break;
      }
    }

    // Check if we can spawn this creature (max instances)
    const currentCount = creatureCountsRef.current[selectedCreature.name] || 0;
    if (currentCount >= selectedCreature.maxInstances) {
      return;
    }

    // Check total creature limit - INCREASED TO 15!
    if (creatures.length >= 15) {
      return;
    }

    const position = getSpawnPosition(selectedCreature);
    const newCreature: CreatureInstance = {
      id: `${selectedCreature.name}-${Date.now()}-${Math.random()}`,
      creature: selectedCreature,
      startX: position.x,
      startY: position.y,
    };

    setCreatures(prev => [...prev, newCreature]);
    creatureCountsRef.current[selectedCreature.name] = (creatureCountsRef.current[selectedCreature.name] || 0) + 1;
  };

  // Remove a creature
  const removeCreature = (id: string) => {
    setCreatures(prev => {
      const creature = prev.find(c => c.id === id);
      if (creature) {
        creatureCountsRef.current[creature.creature.name] = Math.max(0, 
          (creatureCountsRef.current[creature.creature.name] || 1) - 1
        );
      }
      return prev.filter(c => c.id !== id);
    });
  };

  // Spawn interval - MUCH MORE FREQUENT
  useEffect(() => {
    if (!isActive) {
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current);
        spawnIntervalRef.current = undefined;
      }
      return;
    }

    // Spawn creatures every 1-3 seconds (MUCH MORE FREQUENT!)
    const spawnInterval = () => {
      spawnCreature();
      const nextSpawn = Math.random() * 2000 + 1000; // 1-3 seconds
      spawnIntervalRef.current = setTimeout(spawnInterval, nextSpawn);
    };

    // Initial spawn after 0.5 seconds
    const initialTimeout = setTimeout(spawnInterval, 500);

    return () => {
      clearTimeout(initialTimeout);
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current);
      }
    };
  }, [isActive, timeOfDay, viewportWidth, viewportHeight]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (spawnIntervalRef.current) {
        clearInterval(spawnIntervalRef.current);
      }
    };
  }, []);

  // Clear creatures when time of day changes
  useEffect(() => {
    setCreatures([]);
    creatureCountsRef.current = {};
  }, [timeOfDay]);

  return (
    <>
      {creatures.map(creature => (
        <PixelCreature
          key={creature.id}
          creature={creature.creature}
          startX={creature.startX}
          startY={creature.startY}
          onDestroy={() => removeCreature(creature.id)}
          viewportWidth={viewportWidth}
          viewportHeight={viewportHeight}
        />
      ))}
    </>
  );
};

export default CreatureManager;
