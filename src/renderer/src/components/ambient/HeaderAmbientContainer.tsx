import React, { useEffect, useState, useCallback, useRef } from 'react';
import { HeaderCreatureManager } from './creatures/HeaderCreatureManager';
import { RuneScapeUI } from './voxel/RuneScapeUI';
import { VoxelSpriteCache } from './voxel/VoxelSpriteCache';
import { PerformanceMonitor, PerformanceMonitorHandle } from './PerformanceMonitor';

const HEADER_HEIGHT = 200; // px - TALLER to fit banner content
const HEADER_FLOOR = 160; // px - where creatures walk

export function HeaderAmbientContainer() {
  const performanceMonitorRef = useRef<PerformanceMonitorHandle>(null);

  // Initialize sprite cache on mount
  useEffect(() => {
    const cache = VoxelSpriteCache.getInstance();
    cache.preCacheAll();
  }, []);

  return (
    <div className="header-ambient-container">
      {/* RuneScape UI decorations */}
      <RuneScapeUI />
      
      {/* Creatures confined to header */}
      <HeaderCreatureManager 
        containerHeight={HEADER_HEIGHT}
        floorY={HEADER_FLOOR}
        performanceMonitorRef={performanceMonitorRef}
      />
      
      {/* Optional: subtle background effects */}
      <HeaderBackgroundEffects />
      
      {/* Performance monitoring (Ctrl+Shift+P to toggle) */}
      <PerformanceMonitor ref={performanceMonitorRef} />
    </div>
  );
}

function HeaderBackgroundEffects() {
  return (
    <>
      {/* Subtle twinkling stars or particles in header background */}
      <div className="header-particles">
        {[...Array(25)].map((_, i) => ( // MORE particles for white background
          <div 
            key={i}
            className="header-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
