// ============================================================================
// ATMOSPHERIC LAYER - Clouds, rain, snow, fog, particles
// ============================================================================

import React, { useState, useEffect, useCallback } from 'react';
import type { LayerConfig, SceneConfig, EnvironmentalElement } from '../types';
import { BANNER_CONFIG } from '../config/banner-config';
import { ParticleRenderer } from '../sprites/sprite-renderer';

interface AtmosphericLayerProps {
  scene: SceneConfig;
  layerConfig: LayerConfig;
}

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number; // Velocity X
  vy: number; // Velocity Y
  size: number;
  opacity: number;
  color: string;
  lifespan: number;
  age: number;
  shape?: 'circle' | 'rect' | 'line';
}

export const AtmosphericLayer: React.FC<AtmosphericLayerProps> = ({
  scene,
  layerConfig,
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [clouds, setClouds] = useState<any[]>([]);
  const [animationId, setAnimationId] = useState<number | null>(null);
  
  // Initialize particle systems based on weather
  useEffect(() => {
    const { weather } = scene.conditions;
    
    // Clear existing particles
    setParticles([]);
    
    // Spawn particles based on weather
    if (weather === 'rainy' || weather === 'stormy') {
      spawnRainParticles();
    } else if (weather === 'snowy') {
      spawnSnowParticles();
    }
    
    // Spawn clouds
    spawnClouds();
  }, [scene.conditions.weather]);
  
  // Animation loop for particles
  useEffect(() => {
    let animationFrame: number | undefined;
    
    const updateParticles = () => {
      setParticles(prevParticles => {
        return prevParticles
          .map(particle => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            age: particle.age + 16, // ~60 FPS
            opacity: Math.max(0, 1 - particle.age / particle.lifespan),
          }))
          .filter(particle => {
            // Remove particles that are off-screen or dead
            return (
              particle.age < particle.lifespan &&
              particle.y >= 0 &&
              particle.y <= BANNER_CONFIG.height &&
              particle.x > -20 &&
              particle.x < window.innerWidth + 20
            );
          });
      });
      
      animationFrame = requestAnimationFrame(updateParticles);
    };
    
    updateParticles();
    if (animationFrame) {
      setAnimationId(animationFrame);
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);
  
  // Spawn rain particles
  const spawnRainParticles = useCallback(() => {
    const interval = setInterval(() => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 5; i++) {
        newParticles.push({
          id: `rain-${Date.now()}-${i}`,
          x: Math.random() * window.innerWidth,
          y: -10,
          vx: 0,
          vy: 4, // Fast falling
          size: Math.random() * 2 + 1,
          opacity: 0.6,
          color: '#00AAAA',
          lifespan: 3000,
          age: 0,
          shape: 'line',
        });
      }
      setParticles(prev => [...prev, ...newParticles]);
    }, 100);
    
    return () => clearInterval(interval);
  }, []);
  
  // Spawn snow particles
  const spawnSnowParticles = useCallback(() => {
    const interval = setInterval(() => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 3; i++) {
        newParticles.push({
          id: `snow-${Date.now()}-${i}`,
          x: Math.random() * window.innerWidth,
          y: -10,
          vx: (Math.random() - 0.5) * 1, // Drift
          vy: 1, // Slow falling
          size: Math.random() * 4 + 2,
          opacity: 0.8,
          color: '#FFFFFF',
          lifespan: 5000,
          age: 0,
          shape: 'circle',
        });
      }
      setParticles(prev => [...prev, ...newParticles]);
    }, 200);
    
    return () => clearInterval(interval);
  }, []);
  
  // Spawn clouds
  const spawnClouds = useCallback(() => {
    const cloudElements = layerConfig.elements.filter(
      element => element.type === 'environmental' && element.id.includes('cloud')
    );
    
    const newClouds = cloudElements.map(cloud => ({
      id: cloud.id,
      x: -100, // Start off-screen
      y: cloud.position.y,
      element: cloud,
      speed: (cloud as EnvironmentalElement).movement.speed,
    }));
    
    setClouds(newClouds);
  }, [layerConfig.elements]);
  
  // Update cloud positions
  useEffect(() => {
    const interval = setInterval(() => {
      setClouds(prevClouds => 
        prevClouds.map(cloud => ({
          ...cloud,
          x: cloud.x + cloud.speed * 0.016, // 60 FPS
        })).filter(cloud => cloud.x < window.innerWidth + 100) // Remove off-screen clouds
      );
    }, 16);
    
    return () => clearInterval(interval);
  }, []);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [animationId]);
  
  return (
    <div
      className="atmospheric-layer"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: `${BANNER_CONFIG.height}px`,
        zIndex: BANNER_CONFIG.layerZIndex.atmospheric,
        opacity: layerConfig.opacity,
        overflow: 'hidden',
        pointerEvents: 'none',
        imageRendering: 'pixelated',
      }}
    >
      {/* Render clouds */}
      {clouds.map(cloud => (
        <div 
          key={cloud.id} 
          className="cloud" 
          style={{
            position: 'absolute',
            left: cloud.x,
            top: `${cloud.y}%`,
            zIndex: cloud.element.zIndex,
            transform: 'translateZ(0)',
          }}
        >
          {/* Cloud sprite would be rendered here */}
        </div>
      ))}
      
      {/* Render particles */}
      <ParticleRenderer
        particles={particles}
        scale={1}
      />
      
      {/* Weather-specific effects */}
      {scene.conditions.weather === 'stormy' && (
        <div
          className="lightning-flash"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255, 255, 255, 0.8)',
            opacity: Math.random() > 0.98 ? 1 : 0,
            animation: 'lightning-flash 0.1s ease-out',
            pointerEvents: 'none',
            zIndex: 50,
          }}
        />
      )}
      
      {/* Fog effect */}
      {scene.conditions.weather === 'cloudy' && (
        <div
          className="fog-effect"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '40%',
            background: 'linear-gradient(to top, rgba(255,255,255,0.3) 0%, transparent 100%)',
            animation: 'fog-roll 20s linear infinite',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}
    </div>
  );
};

export default AtmosphericLayer;
