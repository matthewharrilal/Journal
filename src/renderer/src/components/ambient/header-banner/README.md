# 🎨 Header Banner Ambient Scene System

A comprehensive top banner ambient scene system that creates a living, breathing pixel art environment in the header space of the Retro Journal application.

## 🌟 Features

- **5 Layered Visual Systems** (background, midground, atmospheric, characters, foreground)
- **Early 2000s Pixel Art Aesthetic** (Habbo Hotel, MapleStory, RuneScape style)
- **Dynamic Environmental Effects** (weather, time of day, seasons)
- **Interactive Elements** that respond to writing activity
- **30+ Unique Visual Elements** across all categories
- **Performance-Optimized Rendering** at 60 FPS

## 🏗️ Architecture

### Core Components

- **HeaderBannerManager** - Main orchestrator component
- **Layer Components** - Background, Midground, Atmospheric, Character, Foreground
- **Sprite Renderers** - CSS shadow, SVG, PNG, particle systems
- **Element Libraries** - Environmental, Architectural, Character, Object, Interactive

### File Structure

```
src/renderer/src/components/ambient/header-banner/
├── HeaderBannerManager.tsx       # Main orchestrator
├── types.ts                      # Type definitions
├── config/
│   ├── banner-config.ts          # Configuration
│   ├── environmental-elements.ts # Environmental elements
│   ├── architectural-elements.ts # Architectural elements
│   ├── character-elements.ts     # Character elements
│   ├── object-elements.ts        # Object elements
│   └── interactive-elements.ts   # Interactive elements
├── layers/
│   ├── BackgroundLayer.tsx       # Background layer
│   ├── MidgroundLayer.tsx        # Midground layer
│   ├── AtmosphericLayer.tsx      # Atmospheric layer
│   ├── CharacterLayer.tsx        # Character layer
│   └── ForegroundLayer.tsx       # Foreground layer
├── sprites/
│   └── sprite-renderer.tsx       # Sprite rendering system
├── styles/
│   └── banner-animations.css     # CSS animations
└── __tests__/
    └── HeaderBannerManager.test.tsx
```

## 🎮 Usage

### Basic Integration

```tsx
import { HeaderBannerManager } from './header-banner';

<HeaderBannerManager
  timeOfDay="morning"
  weather="clear"
  season="spring"
  isTyping={false}
  performanceMode="high"
/>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `timeOfDay` | `'morning' \| 'afternoon' \| 'evening' \| 'night'` | Current time of day |
| `weather` | `'clear' \| 'cloudy' \| 'rainy' \| 'snowy' \| 'stormy'` | Current weather |
| `season` | `'spring' \| 'summer' \| 'autumn' \| 'winter'` | Current season |
| `isTyping` | `boolean` | Whether user is currently typing |
| `performanceMode` | `'low' \| 'medium' \| 'high'` | Performance optimization level |

## 🎨 Element Categories

### Environmental Elements
- **Clouds** - Small, medium, large with floating animation
- **Stars** - Tiny, small, medium with twinkling effect
- **Rain** - Particle system with falling droplets
- **Snow** - Particle system with drifting flakes
- **Fog** - Rolling mist effect
- **Fireflies** - Glowing particles for evening/night
- **Aurora Borealis** - Rare night sky effect
- **Lightning** - Storm flash effect
- **Leaves** - Autumn falling leaves
- **Cherry Blossoms** - Spring floating petals

### Architectural Elements
- **Medieval Castle** - With animated flags and flickering windows
- **Mountain Range** - Layered parallax mountains
- **City Skyline** - DOS-style pixel buildings
- **Ancient Ruins** - Weathered stone with vines
- **Forest Treeline** - Various tree heights with sway

### Character Elements
- **Flying Dragon** - With wing animation
- **Marching Knight** - Walking animation with armor
- **Floating Wizard** - With staff and robe
- **Flying Bird** - Simple bird with wing flapping
- **Walking Cat** - Cute pixel cat with tail animation

### Object Elements
- **Hanging Lantern** - With flickering flame
- **Castle Flag** - Fluttering in wind
- **Window Candle** - Flickering light
- **Time Hourglass** - With sand animation
- **Navigation Compass** - With rotating needle
- **Ancient Scroll** - Unrolling animation

### Interactive Elements
- **Clock Tower** - With animated hands
- **Weather Vane** - Rotating with wind direction
- **Word Counter** - Digital display
- **Mood Indicator** - Face with changing expressions
- **Progress Bar** - Writing progress indicator

## 🎬 Animation System

### CSS Animations
- `float-cloud` - Cloud floating across screen
- `twinkle-star` - Star twinkling effect
- `aurora-wave` - Aurora borealis wave motion
- `flag-flutter` - Flag waving in wind
- `candle-flicker` - Candle flame flickering
- `dragon-fly` - Dragon flying across
- `knight-march` - Knight walking animation
- `lantern-sway` - Lantern swaying motion
- `lightning-flash` - Lightning flash effect
- `rain-fall` - Rain droplet falling
- `snow-drift` - Snowflake drifting
- `fog-roll` - Fog rolling across
- `firefly-glow` - Firefly glow pulse

### Performance Optimizations
- Hardware acceleration with `transform: translateZ(0)`
- `will-change` property for smooth animations
- `contain: layout style paint` for layer isolation
- RequestAnimationFrame for 60 FPS updates
- Element culling for off-screen objects
- Quality scaling based on performance mode

## 🎯 Rendering Methods

### CSS Box-Shadow
- Used for pixel-perfect sprites
- Procedural generation of pixel art
- Best for simple shapes and patterns

### SVG Rect
- Used for complex sprites
- Scalable vector graphics
- Best for detailed pixel art

### CSS Shapes
- Used for simple geometric shapes
- Circles, rectangles, lines
- Best for particles and effects

### PNG Sprites
- Used for complex sprite sheets
- Pre-rendered pixel art
- Best for detailed characters

## 🔧 Configuration

### Banner Configuration
```typescript
export const BANNER_CONFIG = {
  height: 120,                    // Banner height in pixels
  minHeight: 80,                  // Minimum responsive height
  maxHeight: 160,                 // Maximum responsive height
  performance: {
    maxElementsConcurrent: 30,    // Max concurrent elements
    targetFPS: 60,                // Target frame rate
    enableCulling: true,          // Hide off-screen elements
    useRAF: true,                 // Use requestAnimationFrame
  },
  layerZIndex: {
    background: 1,                // Background layer z-index
    midground: 10,                // Midground layer z-index
    atmospheric: 20,              // Atmospheric layer z-index
    character: 30,                // Character layer z-index
    foreground: 40,               // Foreground layer z-index
  },
};
```

### Color Palette
```typescript
export const BANNER_COLORS = {
  // Base CGA palette
  black: '#000000',
  blue: '#0000AA',
  green: '#00AA00',
  cyan: '#00AAAA',
  red: '#AA0000',
  magenta: '#AA00AA',
  brown: '#AA5500',
  lightGray: '#AAAAAA',
  darkGray: '#555555',
  lightBlue: '#5555FF',
  lightGreen: '#55FF55',
  lightCyan: '#55FFFF',
  lightRed: '#FF5555',
  lightMagenta: '#FF55FF',
  yellow: '#FFFF55',
  white: '#FFFFFF',
  
  // Extended palette
  sky: {
    morning: '#87CEEB',
    afternoon: '#5FA8D3',
    evening: '#FF6B35',
    night: '#191970',
  },
  stone: {
    dark: '#333333',
    medium: '#666666',
    light: '#999999',
  },
  nature: {
    grass: '#228B22',
    tree: '#2D5016',
    leaf: '#90EE90',
  },
};
```

## 🧪 Testing

### Test Coverage
- Component rendering
- Prop handling
- Animation system
- Performance monitoring
- Integration with existing systems

### Running Tests
```bash
npm test HeaderBannerManager
```

## 🚀 Performance

### Optimization Features
- **Element Culling** - Remove off-screen elements
- **Quality Scaling** - Reduce quality on low-end devices
- **Frame Rate Monitoring** - Automatic performance adjustment
- **Memory Management** - Clean up unused particles
- **Hardware Acceleration** - Use GPU for smooth animations

### Performance Modes
- **High** - Full quality, all effects enabled
- **Medium** - Reduced particle count, simplified animations
- **Low** - Minimal effects, basic animations only

## 🎨 Customization

### Adding New Elements
1. Create element definition in appropriate config file
2. Add sprite data (CSS shadow, SVG, or PNG)
3. Define animation frames and behaviors
4. Add to element library export
5. Test integration

### Custom Animations
1. Add CSS keyframes to `banner-animations.css`
2. Reference animation in element definition
3. Apply to element via style prop
4. Test performance impact

## 🔍 Debug Mode

### Debug Overlay
- FPS monitoring
- Element count
- Current conditions (time, weather, season)
- Performance mode
- System status

### Enabling Debug Mode
```tsx
<HeaderBannerManager
  {...props}
  debugMode={true}
/>
```

## 📱 Responsive Design

### Breakpoints
- **Mobile** (≤640px) - Reduced height, simplified effects
- **Tablet** (641px-1024px) - Medium height, balanced effects
- **Desktop** (≥1025px) - Full height, all effects

### Responsive Features
- Dynamic banner height
- Scaled sprite rendering
- Adaptive particle counts
- Mobile-optimized animations

## 🎯 Future Enhancements

### Planned Features
- **Sound Effects** - Ambient audio for weather/time
- **User Interactions** - Clickable elements
- **Seasonal Themes** - Special holiday effects
- **Custom Themes** - User-selectable color schemes
- **Export System** - Save/load custom configurations

### Performance Improvements
- **WebGL Rendering** - Hardware-accelerated graphics
- **Sprite Atlasing** - Optimized texture management
- **LOD System** - Level-of-detail for distant elements
- **Predictive Culling** - Smart element management

## 🤝 Contributing

### Development Guidelines
1. Follow existing code patterns
2. Add comprehensive tests
3. Document new features
4. Optimize for performance
5. Maintain pixel art aesthetic

### Code Style
- TypeScript for type safety
- Functional components with hooks
- CSS-in-JS for styling
- Comprehensive error handling
- Performance-first approach

## 📄 License

This project is part of the Retro Journal application and follows the same licensing terms.

---

**Built with ❤️ for the Retro Journal community**
