/**
 * Centralized configuration for ambient animation system
 * Temple OS-inspired parameters for divine randomness
 */

export const AMBIENT_CONFIG = {
  // Temple OS Sprites
  sprites: {
    maxActive: 5,
    spawnIntervalMs: [15000, 45000], // min, max
    lifetimeMs: [10000, 60000],
    sizeRange: [8, 32],
    opacityRange: [0.3, 0.8],
    velocityRange: [-2, 2],
    rotationSpeedRange: [-5, 5],
    types: ['circle', 'rect', 'triangle', 'cross', 'diamond'],
    typeWeights: [30, 25, 20, 15, 10], // Probability distribution
  },
  
  // ASCII Margin Art
  asciiArt: {
    rotationIntervalMs: [120000, 300000], // 2-5 minutes
    fadeTransitionMs: 1000,
    opacity: 0.6,
    positions: ['top-right', 'bottom-left'],
    maxSimultaneousChanges: 1,
  },
  
  // Cursor Trail
  cursorTrail: {
    sparklesPerKeypress: [1, 3],
    lifetimeMs: 800,
    driftDistance: 16, // pixels
    offsetRange: [4, 8],
    characters: ['·', '•', '∙', '○', '●', '*', '+', '✦', '✧'],
    colors: 'bright', // Uses randomBrightCGAColor()
  },
  
  // Idle Animations
  idleAnimations: {
    activationDelayMs: 30000, // 30 seconds
    maxActiveAnimations: 2,
    flyingPixel: {
      intervalMs: [20000, 40000],
      speed: 60, // pixels per second
      size: 4,
    },
    blinkingStar: {
      pattern: [300, 300, 300, 2000], // on, off, on, off (ms)
      alwaysActive: true,
    },
    scrollingText: {
      messages: [
        'SYSTEM OK',
        'NO ERRORS DETECTED',
        'WRITING IN PROGRESS...',
        'MEMORY: 640K FREE',
        'ALL SYSTEMS NOMINAL',
        'JOURNAL READY',
        'SAVE SUCCESSFUL',
      ],
      speed: 20, // pixels per second
      opacity: 0.4,
    },
    wavingFlag: {
      frameRate: 4, // FPS
      position: 'top-right',
    },
  },
  
  // Activity LED
  activityLED: {
    hdd: {
      blinkPattern: [100, 900], // on, off (ms)
      color: 'var(--cga-light-green)',
      triggers: ['save', 'load', 'random'],
      randomIntervalMs: [5000, 15000],
    },
    net: {
      blinkPattern: [50, 2000],
      color: 'var(--cga-yellow)',
      triggers: ['random'],
      randomIntervalMs: [10000, 30000],
    },
  },
  
  // Notifications
  notifications: {
    defaultDurationMs: 3000,
    positionTop: '20%',
    animationDuration: 300,
    achievements: [
      {
        id: 'first-entry',
        title: 'ACHIEVEMENT UNLOCKED',
        message: 'First Entry Created!',
        icon: '★',
      },
      {
        id: 'ten-entries',
        title: 'MILESTONE',
        message: '10 Entries Written',
        icon: '✦',
      },
      {
        id: 'thirty-day-streak',
        title: 'ACHIEVEMENT',
        message: '30 Day Streak!',
        icon: '♦',
      },
      {
        id: 'night-owl',
        title: 'EASTER EGG',
        message: 'Late Night Owl',
        icon: '☾',
        trigger: { hour: 3, minute: 33 },
      },
    ],
  },
  
  // Performance
  performance: {
    maxFPS: 60,
    useRequestAnimationFrame: true,
    enableInLowPowerMode: false,
  },
};

export default AMBIENT_CONFIG;
