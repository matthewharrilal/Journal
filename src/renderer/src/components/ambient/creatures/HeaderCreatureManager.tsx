import React, { useEffect, useState, useRef, useCallback } from 'react';
import { VoxelCreature } from '../voxel/VoxelCreature';
import { RUNESCAPE_SPRITE_LIBRARY, getWeightedRandomSprite } from '../voxel/RuneScapeSpriteLibrary';

interface HeaderCreature {
  id: string;
  spriteType: string; // Changed from creatureType to spriteType
  x: number; // Horizontal position (0 to window.innerWidth)
  y: number; // Vertical position (fixed to floor or flying)
  direction: 'left' | 'right';
  speed: number;
  frameIndex: number;
  scale: number; // Changed from size to scale
  behaviorState: {
    interacting?: boolean;
    interactionEnd?: number;
    greeting?: boolean;
    following?: string | null;
    baseSpeed?: number;
  };
}

interface Props {
  containerHeight: number;
  floorY: number;
  performanceMonitorRef: React.RefObject<{ getFPS: () => number; setFPS: (fps: number) => void }>;
}

// DRAMATICALLY INCREASE SPAWN RATE
const MAX_HEADER_CREATURES = 12; // UP FROM 4 TO 12
const SPAWN_INTERVAL = 1500; // DOWN FROM 5000 TO 1500ms (1.5 seconds!)
const SPAWN_CHANCE = 0.7; // UP FROM 0.4 TO 0.7 (70% chance)
const MIN_CREATURE_SPACING = 100; // DOWN FROM 150 TO 100 (closer together)

// Performance safety valve
const PERFORMANCE_MAX_CREATURES = 15; // Absolute cap for performance
const FPS_THRESHOLD = 50; // If FPS drops below 50, stop spawning
const INTERACTION_DISTANCE = 100; // Distance at which creatures interact

export function HeaderCreatureManager({ containerHeight, floorY, performanceMonitorRef }: Props) {
  const [creatures, setCreatures] = useState<HeaderCreature[]>([]);
  const animationFrameRef = useRef<number>();
  const lastSpawnRef = useRef<number>(Date.now());

  // Filter creatures appropriate for header (prefer horizontal movers)
  const getHeaderFriendlyCreatures = () => {
    return PIXEL_CREATURES.filter(creature => 
      creature.behavior === 'walk-across-top' ||
      creature.behavior === 'walk-across-bottom' ||
      creature.behavior === 'fly-across-top' ||
      creature.behavior === 'wander-with-stops' ||
      creature.behavior === 'shamble-slowly'
    );
  };

  // Spawn new creature with FPS monitoring
  const spawnCreature = useCallback(() => {
    // Check performance before spawning
    const currentFPS = performanceMonitorRef.current?.getFPS() || 60;
    
    if (currentFPS < FPS_THRESHOLD) {
      console.warn(`FPS too low (${currentFPS}), skipping spawn`);
      return;
    }
    
    if (creatures.length >= MAX_HEADER_CREATURES) {
      console.log(`Max creatures reached (${MAX_HEADER_CREATURES})`);
      return;
    }
    
    // Hard cap for safety
    if (creatures.length >= PERFORMANCE_MAX_CREATURES) {
      console.error('Performance cap reached, force stopping spawns');
      return;
    }

    const direction = Math.random() > 0.5 ? 'right' : 'left';
    const spawnX = direction === 'right' ? -80 : window.innerWidth + 80;
    
    // Check spacing
    const tooClose = creatures.some(c => 
      Math.abs(c.x - spawnX) < MIN_CREATURE_SPACING
    );
    
    if (tooClose) return;

    // Weighted random sprite
    const spriteType = getWeightedRandomSprite();
    
    const newCreature: HeaderCreature = {
      id: `creature-${Date.now()}-${Math.random()}`,
      spriteType,
      x: spawnX,
      y: floorY - 40,
      direction,
      speed: 20 + Math.random() * 30, // Varied speeds (20-50px/s)
      frameIndex: 0,
      scale: 0.8 + Math.random() * 0.4, // Size variation
      behaviorState: {
        createdAt: Date.now(),
        baseSpeed: 20 + Math.random() * 30,
      },
    };

    setCreatures(prev => [...prev, newCreature]);
    console.log(`Spawned: ${spriteType} (total: ${creatures.length + 1}/${MAX_HEADER_CREATURES})`);
  }, [creatures, floorY]);

  // Interaction behaviors
  const interactionBehaviors = {
    'greeting': (creature: HeaderCreature, other: HeaderCreature) => {
      // Creatures stop and face each other briefly
      creature.behaviorState.greeting = true;
      creature.speed = 0; // Stop
      creature.behaviorState.interactionEnd = Date.now() + 2000;
      setTimeout(() => {
        creature.speed = creature.behaviorState.baseSpeed || creature.speed; // Resume
        creature.behaviorState.greeting = false;
      }, 2000);
    },
    
    'avoid': (creature: HeaderCreature, other: HeaderCreature) => {
      // Turn around to avoid collision
      creature.direction = creature.direction === 'right' ? 'left' : 'right';
    },
    
    'follow': (creature: HeaderCreature, other: HeaderCreature) => {
      // Creature follows another for a bit
      creature.direction = other.x > creature.x ? 'right' : 'left';
      creature.behaviorState.following = other.id;
      setTimeout(() => {
        creature.behaviorState.following = null;
      }, 5000);
    },
  };

  // Update creature positions with aggressive cleanup
  const updateCreatures = useCallback(() => {
    setCreatures(prev => {
      const now = Date.now();
      const windowWidth = window.innerWidth;
      
      return prev
        .map(creature => {
          // Update position
          const deltaX = creature.direction === 'right' 
            ? creature.speed * 0.016 
            : -creature.speed * 0.016;
          let newX = creature.x + deltaX;

          // Check for interactions with other creatures
          const nearbyCreatures = prev.filter(other => 
            other.id !== creature.id &&
            Math.abs(other.x - newX) < INTERACTION_DISTANCE &&
            Math.abs(other.y - creature.y) < 20
          );

          // If creature encounters another, they interact
          if (nearbyCreatures.length > 0 && !creature.behaviorState.interacting) {
            const other = nearbyCreatures[0];
            
            // Randomly select interaction type when creatures meet
            const interactionType = ['greeting', 'avoid', 'follow'][Math.floor(Math.random() * 3)] as keyof typeof interactionBehaviors;
            interactionBehaviors[interactionType](creature, other);
            
            creature.behaviorState.interacting = true;
            creature.behaviorState.interactionEnd = now + 2000; // 2 second interaction
          }

          // Clear interaction state after duration
          if (creature.behaviorState.interacting && now > (creature.behaviorState.interactionEnd || 0)) {
            creature.behaviorState.interacting = false;
          }

          // Animate frame
          const frameIndex = Math.floor(now / 300) % 2;

          return {
            ...creature,
            x: newX,
            frameIndex,
          };
        })
        .filter(creature => {
          // AGGRESSIVE CLEANUP: Remove creatures 300px off screen
          const offScreenMargin = 300;
          const isOnScreen = 
            creature.x > -offScreenMargin && 
            creature.x < windowWidth + offScreenMargin;
          
          // Also remove creatures older than 60 seconds (safety)
          const age = now - (creature.behaviorState.createdAt || now);
          const tooOld = age > 60000;
          
          if (!isOnScreen || tooOld) {
            console.log(`Removing creature: ${creature.id} (offscreen: ${!isOnScreen}, old: ${tooOld})`);
            return false;
          }
          
          return true;
        });
    });
  }, []);

  // Enhanced animation loop with FPS throttling
  useEffect(() => {
    let rafId: number;
    let lastFrameTime = performance.now();
    let frameCount = 0;
    let lastFPSUpdate = performance.now();
    let currentFPS = 60;
    
    const animate = (currentTime: number) => {
      // Calculate FPS
      frameCount++;
      const deltaTime = currentTime - lastFPSUpdate;
      
      if (deltaTime >= 1000) {
        currentFPS = Math.round((frameCount * 1000) / deltaTime);
        frameCount = 0;
        lastFPSUpdate = currentTime;
        
        // Store FPS for spawn logic
        if (performanceMonitorRef.current) {
          performanceMonitorRef.current.setFPS(currentFPS);
        }
      }
      
      // Throttle to 60 FPS
      const targetFrameTime = 1000 / 60;
      const elapsed = currentTime - lastFrameTime;
      
      if (elapsed >= targetFrameTime) {
        updateCreatures();
        lastFrameTime = currentTime - (elapsed % targetFrameTime);
      }
      
      // Spawn logic
      const now = Date.now();
      if (now - lastSpawnRef.current > SPAWN_INTERVAL) {
        if (Math.random() < SPAWN_CHANCE) {
          spawnCreature();
        }
        lastSpawnRef.current = now;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        console.log('Animation loop stopped');
      }
    };
  }, [updateCreatures, spawnCreature]);

  return (
    <>
      {creatures.map(creature => (
        <VoxelCreature
          key={creature.id}
          spriteType={creature.spriteType}
          x={creature.x}
          y={creature.y}
          direction={creature.direction}
          frameIndex={creature.frameIndex}
          scale={creature.scale}
        />
      ))}
    </>
  );
}
