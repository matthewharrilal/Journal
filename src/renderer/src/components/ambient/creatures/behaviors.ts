// ============================================
// CREATURE BEHAVIOR PATTERNS
// Advanced movement and interaction patterns
// ============================================

import { CreatureBehavior, BehaviorConfig } from './creatures-library';

export interface BehaviorState {
  phase: 'walking' | 'paused' | 'peeking' | 'bouncing' | 'idle';
  phaseStartTime: number;
  targetX?: number;
  targetY?: number;
  velocity: { x: number; y: number };
  pauseEndTime?: number;
  peekEndTime?: number;
}

export class BehaviorEngine {
  private state: BehaviorState;
  private config: BehaviorConfig;
  private viewportWidth: number;
  private viewportHeight: number;

  constructor(
    behavior: CreatureBehavior,
    viewportWidth: number,
    viewportHeight: number
  ) {
    this.config = this.getBehaviorConfig(behavior);
    this.viewportWidth = viewportWidth;
    this.viewportHeight = viewportHeight;
    this.state = {
      phase: 'walking',
      phaseStartTime: Date.now(),
      velocity: { x: 0, y: 0 },
    };
  }

  private getBehaviorConfig(behavior: CreatureBehavior): BehaviorConfig {
    const configs = {
      'walk-across-bottom': {
        walkDistance: 100,
        pauseDuration: 0,
        directionChangeChance: 0,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'walk-across-top': {
        walkDistance: 100,
        pauseDuration: 0,
        directionChangeChance: 0,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'walk-pause-walk': {
        walkDistance: 50,
        pauseDuration: 2000,
        directionChangeChance: 0,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'wander-with-stops': {
        walkDistance: 30,
        pauseDuration: 1000,
        directionChangeChance: 0.3,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'fly-across-top': {
        walkDistance: 100,
        pauseDuration: 0,
        directionChangeChance: 0,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'shamble-slowly': {
        walkDistance: 20,
        pauseDuration: 3000,
        directionChangeChance: 0.1,
        bounceBounds: { x: 0, y: 0 },
        edgePeekDuration: 0,
      },
      'bounce-around': {
        walkDistance: 40,
        pauseDuration: 0,
        directionChangeChance: 0.2,
        bounceBounds: { x: 200, y: 100 },
        edgePeekDuration: 0,
      },
  'peek-from-edge': {
    walkDistance: 0,
    pauseDuration: 5000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 3000,
  },
  'march': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['military-step'],
  },
  'mystical-float': {
    walkDistance: 40,
    pauseDuration: 1000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['sparkle-trail'],
  },
  'gallop-graceful': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['rainbow-trail'],
  },
  'soar': {
    walkDistance: 120,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['flame-trail'],
  },
  'teleport': {
    walkDistance: 0,
    pauseDuration: 3000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['teleport-sparkles'],
  },
  'hop': {
    walkDistance: 50,
    pauseDuration: 0,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'scurry': {
    walkDistance: 30,
    pauseDuration: 0,
    directionChangeChance: 0.5,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'blob-bounce': {
    walkDistance: 40,
    pauseDuration: 0,
    directionChangeChance: 0.3,
    bounceBounds: { x: 100, y: 50 },
    edgePeekDuration: 0,
  },
  'flutter-sparkle': {
    walkDistance: 30,
    pauseDuration: 500,
    directionChangeChance: 0.4,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['sparkle-trail'],
  },
  'erratic-fly': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0.6,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'crawl': {
    walkDistance: 20,
    pauseDuration: 2000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'crawl-walls': {
    walkDistance: 40,
    pauseDuration: 1000,
    directionChangeChance: 0.3,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-low': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-majestic': {
    walkDistance: 150,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['fire-breath'],
  },
  'menacing-walk': {
    walkDistance: 50,
    pauseDuration: 1000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'patrol': {
    walkDistance: 40,
    pauseDuration: 500,
    directionChangeChance: 0.2,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'float-wavy': {
    walkDistance: 60,
    pauseDuration: 0,
    directionChangeChance: 0.3,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'glide-ominous': {
    walkDistance: 80,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['scythe-glow'],
  },
  'royal-walk': {
    walkDistance: 30,
    pauseDuration: 2000,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'fly-epic': {
    walkDistance: 200,
    pauseDuration: 0,
    directionChangeChance: 0,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
    specialEffects: ['fire-breath', 'massive-size'],
  },
  'buzz-erratic': {
    walkDistance: 40,
    pauseDuration: 0,
    directionChangeChance: 0.8,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
  'perch-and-fly': {
    walkDistance: 100,
    pauseDuration: 3000,
    directionChangeChance: 0.1,
    bounceBounds: { x: 0, y: 0 },
    edgePeekDuration: 0,
  },
    };
    return configs[behavior];
  }

  update(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    const now = Date.now();
    const phaseDuration = now - this.state.phaseStartTime;

    // Update behavior based on current phase
    switch (this.state.phase) {
      case 'walking':
        return this.updateWalking(currentX, currentY, speed, deltaTime);
      case 'paused':
        return this.updatePaused(currentX, currentY, speed, deltaTime);
      case 'peeking':
        return this.updatePeeking(currentX, currentY, speed, deltaTime);
      case 'bouncing':
        return this.updateBouncing(currentX, currentY, speed, deltaTime);
      case 'idle':
        return this.updateIdle(currentX, currentY, speed, deltaTime);
      default:
        return { x: currentX, y: currentY, direction: 'right', shouldDestroy: false };
    }
  }

  private updateWalking(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    // Check for random direction change
    if (Math.random() < this.config.directionChangeChance * deltaTime) {
      this.state.velocity.x *= -1;
    }

    // Check for random pause
    if (Math.random() < 0.01 * deltaTime && this.config.pauseDuration > 0) {
      this.state.phase = 'paused';
      this.state.phaseStartTime = Date.now();
      this.state.pauseEndTime = Date.now() + this.config.pauseDuration;
      return { x: currentX, y: currentY, direction: this.state.velocity.x > 0 ? 'right' : 'left', shouldDestroy: false };
    }

    // Move
    const newX = currentX + this.state.velocity.x * speed * deltaTime;
    const newY = currentY + this.state.velocity.y * speed * deltaTime;

    // Check bounds
    if (newX < -100 || newX > this.viewportWidth + 100) {
      return { x: currentX, y: currentY, direction: 'right', shouldDestroy: true };
    }

    return {
      x: newX,
      y: newY,
      direction: this.state.velocity.x > 0 ? 'right' : 'left',
      shouldDestroy: false,
    };
  }

  private updatePaused(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    if (this.state.pauseEndTime && Date.now() >= this.state.pauseEndTime) {
      this.state.phase = 'walking';
      this.state.phaseStartTime = Date.now();
    }

    return { x: currentX, y: currentY, direction: 'right', shouldDestroy: false };
  }

  private updatePeeking(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    if (this.state.peekEndTime && Date.now() >= this.state.peekEndTime) {
      return { x: currentX, y: currentY, direction: 'right', shouldDestroy: true };
    }

    return { x: currentX, y: currentY, direction: 'right', shouldDestroy: false };
  }

  private updateBouncing(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    // Move
    const newX = currentX + this.state.velocity.x * speed * deltaTime;
    const newY = currentY + this.state.velocity.y * speed * deltaTime;

    // Bounce off walls
    if (newX <= 0 || newX >= this.viewportWidth - 50) {
      this.state.velocity.x *= -1;
    }
    if (newY <= 0 || newY >= this.viewportHeight - 50) {
      this.state.velocity.y *= -1;
    }

    // Random direction changes
    if (Math.random() < this.config.directionChangeChance * deltaTime) {
      this.state.velocity.x = (Math.random() - 0.5) * speed * 2;
      this.state.velocity.y = (Math.random() - 0.5) * speed * 2;
    }

    return {
      x: Math.max(0, Math.min(this.viewportWidth - 50, newX)),
      y: Math.max(0, Math.min(this.viewportHeight - 50, newY)),
      direction: this.state.velocity.x > 0 ? 'right' : 'left',
      shouldDestroy: false,
    };
  }

  private updateIdle(
    currentX: number,
    currentY: number,
    speed: number,
    deltaTime: number
  ): { x: number; y: number; direction: 'left' | 'right'; shouldDestroy: boolean } {
    return { x: currentX, y: currentY, direction: 'right', shouldDestroy: false };
  }

  // Initialize behavior with starting position and direction
  initialize(startX: number, startY: number, direction: 'left' | 'right', speed: number) {
    this.state.phase = 'walking';
    this.state.phaseStartTime = Date.now();
    this.state.velocity = {
      x: direction === 'right' ? speed : -speed,
      y: 0,
    };
  }

  // Get current behavior state
  getState(): BehaviorState {
    return { ...this.state };
  }

  // Set behavior state
  setState(newState: Partial<BehaviorState>) {
    this.state = { ...this.state, ...newState };
  }
}

// Utility functions for behavior management
export const createBehaviorEngine = (
  behavior: CreatureBehavior,
  viewportWidth: number,
  viewportHeight: number
) => new BehaviorEngine(behavior, viewportWidth, viewportHeight);

export const getBehaviorDescription = (behavior: CreatureBehavior): string => {
  const descriptions = {
    'walk-across-bottom': 'Walks straight across the bottom of the screen',
    'walk-across-top': 'Walks straight across the top of the screen',
    'walk-pause-walk': 'Walks with occasional pauses',
    'wander-with-stops': 'Wanders around with random direction changes and stops',
    'fly-across-top': 'Flies quickly across the top of the screen',
    'shamble-slowly': 'Moves very slowly with long pauses',
    'bounce-around': 'Bounces around the screen like a ball',
    'peek-from-edge': 'Peeks out from screen edges occasionally',
  };
  return descriptions[behavior];
};
