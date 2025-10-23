/**
 * PerformanceMonitor.tsx
 * Enhanced real-time monitoring of ambient system performance
 */

import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { VoxelSpriteCache } from './voxel/VoxelSpriteCache';

export interface PerformanceMonitorHandle {
  getFPS: () => number;
  setFPS: (fps: number) => void;
}

export const PerformanceMonitor = forwardRef<PerformanceMonitorHandle>((props, ref) => {
  const [stats, setStats] = useState({
    fps: 0,
    cacheSize: 0,
    creatureCount: 0,
    memoryUsage: 0,
    spawnRate: 0,
  });
  
  const [visible, setVisible] = useState(false);
  const fpsRef = useRef(60);
  const spawnCountRef = useRef(0);
  const lastSpawnCheckRef = useRef(Date.now());
  
  // Expose FPS methods to parent
  useImperativeHandle(ref, () => ({
    getFPS: () => fpsRef.current,
    setFPS: (fps: number) => {
      fpsRef.current = fps;
    },
  }));
  
  useEffect(() => {
    const updateStats = () => {
      const cache = VoxelSpriteCache.getInstance();
      const cacheStats = cache.getStats();
      const creatureCount = document.querySelectorAll('.header-ambient-container canvas').length;
      
      // Calculate spawn rate (creatures per minute)
      const now = Date.now();
      const timeSinceLastCheck = now - lastSpawnCheckRef.current;
      if (timeSinceLastCheck >= 1000) {
        const spawnRate = Math.round((spawnCountRef.current / timeSinceLastCheck) * 60000);
        setStats({
          fps: fpsRef.current,
          cacheSize: cacheStats.size,
          creatureCount,
          memoryUsage: (performance as any).memory?.usedJSHeapSize 
            ? Math.round((performance as any).memory.usedJSHeapSize / 1048576) 
            : 0,
          spawnRate,
        });
        spawnCountRef.current = 0;
        lastSpawnCheckRef.current = now;
      }
    };
    
    const interval = setInterval(updateStats, 1000);
    return () => clearInterval(interval);
  }, []);
  
  // Toggle with Ctrl+Shift+P
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setVisible(v => !v);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);
  
  if (!visible) return null;
  
  // Color code FPS
  const fpsColor = stats.fps >= 55 ? '#00FF00' : stats.fps >= 40 ? '#FFFF00' : '#FF0000';
  
  return (
    <div style={{
      position: 'fixed',
      top: 100,
      right: 10,
      background: 'rgba(0, 0, 0, 0.9)',
      color: '#00FF00',
      padding: '15px',
      fontFamily: 'monospace',
      fontSize: '12px',
      zIndex: 9999,
      border: '2px solid #00FF00',
      minWidth: '200px',
    }}>
      <div style={{ marginBottom: '10px', fontWeight: 'bold', borderBottom: '1px solid #00FF00', paddingBottom: '5px' }}>
        ⚡ PERFORMANCE MONITOR
      </div>
      <div style={{ color: fpsColor }}>FPS: {stats.fps}</div>
      <div>Creatures: {stats.creatureCount} / 12</div>
      <div>Spawn Rate: {stats.spawnRate}/min</div>
      <div>Cache: {stats.cacheSize} / 50</div>
      {stats.memoryUsage > 0 && (
        <div>Memory: {stats.memoryUsage} MB</div>
      )}
      <div style={{ marginTop: '10px', fontSize: '10px', color: '#888888' }}>
        Ctrl+Shift+P to hide
      </div>
    </div>
  );
});

PerformanceMonitor.displayName = 'PerformanceMonitor';
