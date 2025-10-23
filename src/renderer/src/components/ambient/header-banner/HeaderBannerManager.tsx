// ============================================================================
// HEADER BANNER MANAGER - Main orchestrator for banner system
// ============================================================================

import React, { useState, useEffect } from 'react';
import './styles/banner-animations.css';
import { BackgroundLayer } from './layers/BackgroundLayer';
import { MidgroundLayer } from './layers/MidgroundLayer';
import { AtmosphericLayer } from './layers/AtmosphericLayer';
import { CharacterLayer } from './layers/CharacterLayer';
import { ForegroundLayer } from './layers/ForegroundLayer';
import { BANNER_CONFIG } from './config/banner-config';
import { ALL_ENVIRONMENTAL_ELEMENTS } from './config/environmental-elements';
import { ALL_ARCHITECTURAL_ELEMENTS } from './config/architectural-elements';
import { ALL_CHARACTER_ELEMENTS } from './config/character-elements';
import { ALL_OBJECT_ELEMENTS } from './config/object-elements';
import { ALL_INTERACTIVE_ELEMENTS } from './config/interactive-elements';
import type { SceneConfig, BannerState, LayerConfig, BannerElement } from './types';

/**
 * Generate scene configuration based on conditions
 */
function generateScene(
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night',
  weather: 'clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy',
  season: 'spring' | 'summer' | 'autumn' | 'winter'
): SceneConfig {
  // Filter elements based on current conditions
  const filterElements = (elements: BannerElement[]) => {
    return elements.filter(element => {
      // Time filter
      if (element.timePreference && !element.timePreference.includes(timeOfDay)) {
        return false;
      }
      // Weather filter
      if (element.weatherPreference && !element.weatherPreference.includes(weather)) {
        return false;
      }
      // Season filter
      if (element.seasonPreference && !element.seasonPreference.includes(season)) {
        return false;
      }
      return true;
    });
  };

  // Get all elements from libraries
  const allEnvironmental = ALL_ENVIRONMENTAL_ELEMENTS;
  const allArchitectural = ALL_ARCHITECTURAL_ELEMENTS;
  const allCharacter = ALL_CHARACTER_ELEMENTS;
  const allObject = ALL_OBJECT_ELEMENTS;
  const allInteractive = ALL_INTERACTIVE_ELEMENTS;

  // Filter by conditions
  const filteredEnvironmental = filterElements(allEnvironmental);
  const filteredArchitectural = filterElements(allArchitectural);
  const filteredCharacter = filterElements(allCharacter);
  const filteredObject = filterElements(allObject);
  const filteredInteractive = filterElements(allInteractive);


  // Create layers with filtered elements
  const backgroundElements = filteredArchitectural.filter(e => e.layer === 'background');
  const midgroundElements = filteredArchitectural.filter(e => e.layer === 'midground');
  

  const layers: LayerConfig[] = [
    {
      id: 'background',
      name: 'Background',
      zIndex: BANNER_CONFIG.layerZIndex.background,
      opacity: 1.0,
      elements: backgroundElements,
    },
    {
      id: 'midground',
      name: 'Midground',
      zIndex: BANNER_CONFIG.layerZIndex.midground,
      opacity: 1.0,
      elements: midgroundElements,
    },
    {
      id: 'atmospheric',
      name: 'Atmospheric',
      zIndex: BANNER_CONFIG.layerZIndex.atmospheric,
      opacity: 1.0,
      elements: filteredEnvironmental,
    },
    {
      id: 'character',
      name: 'Character',
      zIndex: BANNER_CONFIG.layerZIndex.character,
      opacity: 1.0,
      elements: filteredCharacter,
    },
    {
      id: 'foreground',
      name: 'Foreground',
      zIndex: BANNER_CONFIG.layerZIndex.foreground,
      opacity: 1.0,
      elements: [...filteredObject, ...filteredInteractive],
    },
  ];

  // Generate background gradient based on time of day
  const backgroundColors = (() => {
    switch (timeOfDay) {
      case 'morning':
        return ['#87CEEB', '#E0F6FF'];
      case 'afternoon':
        return ['#5FA8D3', '#B8D8E8'];
      case 'evening':
        return ['#FF6B35', '#FFB88C'];
      case 'night':
        return ['#191970', '#000033'];
      default:
        return ['#87CEEB', '#E0F6FF'];
    }
  })();

  return {
    id: `scene-${timeOfDay}-${weather}-${season}`,
    name: `${timeOfDay} ${weather} ${season}`,
    layers,
    conditions: {
      timeOfDay,
      weather,
      season,
    },
    background: {
      type: 'gradient',
      colors: backgroundColors,
    },
    transitions: {
      enabled: true,
      duration: 1000,
      easing: 'ease-in-out',
    },
  };
}

interface HeaderBannerManagerProps {
  /** Current time of day from TimeOfDayManager */
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  /** Current weather from WeatherSystem */
  weather: 'clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';
  /** Current season */
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  /** User activity state */
  isTyping: boolean;
  /** Performance mode */
  performanceMode?: 'low' | 'medium' | 'high';
}

export const HeaderBannerManager: React.FC<HeaderBannerManagerProps> = ({
  timeOfDay,
  weather,
  season,
  isTyping,
  performanceMode = 'high',
}) => {
  // Banner state
  const [bannerState, setBannerState] = useState<BannerState>({
    isActive: true,
    currentScene: generateScene(timeOfDay, weather, season),
    activeElements: new Map(),
    performanceMetrics: {
      fps: 60,
      elementCount: 0,
      renderTime: 0,
    },
  });
  
  // Update scene when conditions change
  useEffect(() => {
    const newScene = generateScene(timeOfDay, weather, season);
    setBannerState(prev => ({
      ...prev,
      currentScene: newScene,
    }));
  }, [timeOfDay, weather, season]);
  
  // Performance monitoring with proper cleanup
  useEffect(() => {
    let lastTime = performance.now();
    let frameCount = 0;
    let animationFrameId: number; // ✅ TRACK THE ID
    
    const measureFPS = () => {
      const now = performance.now();
      frameCount++;
      
      if (now - lastTime >= 1000) {
        setBannerState(prev => ({
          ...prev,
          performanceMetrics: {
            ...prev.performanceMetrics,
            fps: frameCount,
          },
        }));
        
        frameCount = 0;
        lastTime = now;
      }
      
      // ✅ STORE THE ID
      animationFrameId = requestAnimationFrame(measureFPS);
    };
    
    // Start the loop
    measureFPS();
    
    // ✅ CLEANUP FUNCTION (CRITICAL)
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []); // Empty array is correct - run once on mount
  
  // Adjust quality based on performance
  // const qualityScale = useMemo(() => {
  //   if (performanceMode === 'low') return 0.5;
  //   if (performanceMode === 'medium') return 0.75;
  //   return 1.0;
  // }, [performanceMode]);
  
  
  // Update element count for performance monitoring
  useEffect(() => {
    const totalElements = bannerState.currentScene.layers.reduce(
      (total, layer) => total + layer.elements.length,
      0
    );
    
    setBannerState(prev => ({
      ...prev,
      performanceMetrics: {
        ...prev.performanceMetrics,
        elementCount: totalElements,
      },
    }));
  }, [bannerState.currentScene]);
  
  return (
    <div
      className="header-banner-manager"
      style={{
        position: 'fixed',
        top: 0,
        left: '288px', // Start after the sidebar
        width: 'calc(100% - 288px)', // Full width minus sidebar width
        height: `${BANNER_CONFIG.height}px`,
        zIndex: 10000,
        overflow: 'hidden',
        imageRendering: 'pixelated',
        transform: 'translateZ(0)', // Hardware acceleration
        backgroundImage: 'linear-gradient(135deg, #87CEEB 0%, #E0F6FF 100%)',
        pointerEvents: 'none',
      }}
    >
      {/* Layer 1: Background (sky, mountains, far elements) */}
      <BackgroundLayer
        scene={bannerState.currentScene}
        layerConfig={bannerState.currentScene.layers[0]}
      />
      
      {/* Layer 2: Midground (buildings, trees, structures) */}
      <MidgroundLayer
        layerConfig={bannerState.currentScene.layers[1]}
      />
      
      {/* Layer 3: Atmospheric (clouds, rain, fog) */}
      <AtmosphericLayer
        scene={bannerState.currentScene}
        layerConfig={bannerState.currentScene.layers[2]}
      />
      
      {/* Layer 4: Characters (dragons, knights, creatures) */}
      <CharacterLayer
        layerConfig={bannerState.currentScene.layers[3]}
      />
      
      {/* Layer 5: Foreground (hanging objects, UI elements) */}
      <ForegroundLayer
        layerConfig={bannerState.currentScene.layers[4]}
      />
      
      {/* Debug overlay (dev mode only) */}
      {/* Debug overlay removed for clean production appearance */}
    </div>
  );
};

export default HeaderBannerManager;
