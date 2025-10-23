import React, { useState, useEffect, useRef } from 'react';
import { TimeOfDay } from './systems/TimeOfDayManager';
import { WeatherType } from './systems/WeatherSystem';
import { DetectedMood } from './systems/MoodDetector';

// Import all the systems
import TimeOfDayManager from './systems/TimeOfDayManager';
import WeatherSystem from './systems/WeatherSystem';
import MoodDetector from './systems/MoodDetector';

// Import creatures
import CreatureManager from './creatures/CreatureManager';

// Import environmental effects
import FlameEffect from './environmental/FlameEffect';
import RainEffect from './environmental/RainEffect';
import SnowEffect from './environmental/SnowEffect';
import SmokeEffect from './environmental/SmokeEffect';
import LightningEffect from './environmental/LightningEffect';
import TwinkleStars from './environmental/TwinkleStars';

// Import screensavers
import Starfield from './screensavers/Starfield';
import MazeGenerator from './screensavers/MazeGenerator';
import Pipes from './screensavers/Pipes';
import FlyingToasters from './screensavers/FlyingToasters';

// Import web elements
import UnderConstruction from './web-elements/UnderConstruction';
import VisitorCounter from './web-elements/VisitorCounter';
import FlameDivider from './web-elements/FlameDivider';
import SpinningIcon from './web-elements/SpinningIcon';

// Import interactive elements
import EdgeCritters from './interactive/EdgeCritters';
import MilestoneAnimations from './interactive/MilestoneAnimations';
import IdleInteractions from './interactive/IdleInteractions';

// Import header banner system
import { HeaderBannerManager } from './header-banner';

interface AmbientConfig {
  // Global settings
  enabled: boolean;
  debugMode: boolean;
  performanceMode: 'low' | 'medium' | 'high';
  
  // System toggles
  creatures: boolean;
  environmental: boolean;
  screensavers: boolean;
  webElements: boolean;
  interactive: boolean;
  headerBanner: boolean;
  
  // Performance settings
  maxCreatures: number;
  maxEffects: number;
  frameRate: number;
}

interface AdvancedAmbientManagerProps {
  isActive: boolean;
  entryCount: number;
  currentText: string;
  viewportWidth: number;
  viewportHeight: number;
}

const AdvancedAmbientManager: React.FC<AdvancedAmbientManagerProps> = ({
  isActive,
  entryCount,
  currentText,
  viewportWidth,
  viewportHeight,
}) => {
  const [config, setConfig] = useState<AmbientConfig>({
    enabled: true,
    debugMode: false,
    performanceMode: 'medium',
    creatures: false, // Disable creatures to remove ASCII art from sidebar
    environmental: true,
    screensavers: true,
    webElements: true,
    interactive: true,
    headerBanner: true,
    maxCreatures: 5,
    maxEffects: 3,
    frameRate: 60,
  });

  const [idleTime, setIdleTime] = useState<number>(0);
  const [lastActivity, setLastActivity] = useState<number>(Date.now());
  const [currentTimeOfDay, setCurrentTimeOfDay] = useState<TimeOfDay>('morning');
  const [currentWeather, setCurrentWeather] = useState<WeatherType>('clear');
  const [currentMood, setCurrentMood] = useState<DetectedMood>('neutral');
  const [milestoneReached, setMilestoneReached] = useState<string>('');

  const activityTimeoutRef = useRef<NodeJS.Timeout>();
  const debugKeyRef = useRef<boolean>(false);

  // Track user activity
  useEffect(() => {
    const resetIdleTimer = () => {
      setLastActivity(Date.now());
      setIdleTime(0);
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, resetIdleTimer);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, resetIdleTimer);
      });
    };
  }, []);

  // Update idle time
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setIdleTime(Date.now() - lastActivity);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, lastActivity]);

  // Debug mode toggle (Ctrl+Shift+D)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        setConfig(prev => ({ ...prev, debugMode: !prev.debugMode }));
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Performance optimization based on idle time
  useEffect(() => {
    if (idleTime > 300000) { // 5 minutes idle
      setConfig(prev => ({ ...prev, performanceMode: 'low' }));
    } else if (idleTime > 60000) { // 1 minute idle
      setConfig(prev => ({ ...prev, performanceMode: 'medium' }));
    } else {
      setConfig(prev => ({ ...prev, performanceMode: 'high' }));
    }
  }, [idleTime]);

  // Handle milestone reached
  const handleMilestoneReached = (milestone: string) => {
    setMilestoneReached(milestone);
    setTimeout(() => setMilestoneReached(''), 5000);
  };

  // Handle interaction start/end
  const handleInteractionStart = (interaction: string) => {
    console.log('Idle interaction started:', interaction);
  };

  const handleInteractionEnd = (interaction: string) => {
    console.log('Idle interaction ended:', interaction);
  };

  // Get current season based on date
  const getCurrentSeason = (): 'spring' | 'summer' | 'autumn' | 'winter' => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  };

  if (!isActive || !config.enabled) return null;

  return (
    <>
      {/* Time of Day System */}
      <TimeOfDayManager>
        {(timeOfDay, timeConfig) => {
          setCurrentTimeOfDay(timeOfDay);
          
          return (
            <WeatherSystem>
              {(weather, weatherConfig) => {
                setCurrentWeather(weather);
                
                return (
                  <MoodDetector text={currentText}>
                    {(mood, moodConfig) => {
                      setCurrentMood(mood);
                      
                      return (
                        <>
                          {/* Header Banner System */}
                          {config.headerBanner && (
                            <HeaderBannerManager
                              timeOfDay={timeOfDay}
                              weather={weather}
                              season={getCurrentSeason()}
                              isTyping={currentText.length > 0}
                              performanceMode={config.performanceMode}
                            />
                          )}

                          {/* Creatures System */}
                          {config.creatures && (
                            <CreatureManager
                              timeOfDay={timeOfDay}
                              isActive={isActive}
                              viewportWidth={viewportWidth}
                              viewportHeight={viewportHeight}
                            />
                          )}

                          {/* Environmental Effects */}
                          {config.environmental && (
                            <>
                              {/* Flames */}
                              <FlameEffect
                                position="bottom-left"
                                size="medium"
                                intensity="medium"
                                isActive={isActive && timeOfDay === 'night'}
                              />
                              
                              {/* Rain */}
                              <RainEffect
                                intensity={weather === 'rainy' ? 'medium' : 'light'}
                                isActive={isActive && weather === 'rainy'}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Snow */}
                              <SnowEffect
                                intensity={weather === 'snowy' ? 'medium' : 'light'}
                                isActive={isActive && weather === 'snowy'}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Smoke */}
                              <SmokeEffect
                                position="bottom-right"
                                intensity="low"
                                isActive={isActive && timeOfDay === 'evening'}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Lightning */}
                              <LightningEffect
                                isActive={isActive && weather === 'stormy'}
                                frequency="uncommon"
                                intensity="medium"
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Twinkle Stars */}
                              <TwinkleStars
                                isActive={isActive}
                                timeOfDay={timeOfDay}
                                count={15}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                            </>
                          )}

                          {/* DOS Screensavers - DISABLED */}
                          {false && (
                            <>
                              {/* Starfield */}
                              <Starfield
                                isActive={false}
                                starCount={50}
                                speed={100}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Maze Generator */}
                              <MazeGenerator
                                isActive={false}
                                size={15}
                                drawSpeed={100}
                                position="bottom-right"
                                resetInterval={30000}
                              />
                              
                              {/* Pipes */}
                              <Pipes
                                isActive={false}
                                maxPipes={3}
                                growthSpeed={50}
                                turnChance={0.1}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Flying Toasters */}
                              <FlyingToasters
                                isActive={false}
                                maxToasters={2}
                                speed={30}
                                spawnRate={0.5}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                            </>
                          )}

                          {/* Web Elements */}
                          {config.webElements && (
                            <>
                              {/* Under Construction */}
                              <UnderConstruction
                                isActive={isActive}
                                showProbability={0.005}
                                duration={5000}
                                position="bottom-center"
                              />
                              
                              {/* Visitor Counter */}
                              <VisitorCounter
                                isActive={isActive}
                                entryCount={entryCount}
                                position="bottom-right"
                                style="digital-7-segment"
                              />
                              
                              {/* Flame Divider */}
                              <FlameDivider
                                isActive={isActive && mood === 'excited'}
                                position="top-of-editor"
                                scrollSpeed={30}
                                intensity="medium"
                              />
                              
                              {/* Spinning Icon */}
                              <SpinningIcon
                                isActive={isActive && idleTime > 240000}
                                iconType="skull"
                                size="medium"
                                position="floating-random"
                                lifespan={10000}
                                spawnRate={0.5}
                              />
                            </>
                          )}

                          {/* Interactive Elements */}
                          {config.interactive && (
                            <>
                              {/* Edge Critters */}
                              <EdgeCritters
                                isActive={isActive}
                                peekChance={0.02}
                                peekDuration={3000}
                                watchCursor={true}
                                hideOnApproach={true}
                                viewportWidth={viewportWidth}
                                viewportHeight={viewportHeight}
                              />
                              
                              {/* Milestone Animations */}
                              <MilestoneAnimations
                                isActive={isActive}
                                wordCount={entryCount}
                                onMilestoneReached={handleMilestoneReached}
                              />
                              
                              {/* Idle Interactions */}
                              <IdleInteractions
                                isActive={isActive}
                                idleTime={idleTime}
                                onInteractionStart={handleInteractionStart}
                                onInteractionEnd={handleInteractionEnd}
                              />
                            </>
                          )}

                          {/* Debug Overlay */}
                          {config.debugMode && (
                            <div
                              style={{
                                position: 'fixed',
                                top: '10px',
                                left: '10px',
                                background: 'rgba(0, 0, 0, 0.8)',
                                color: '#00FF00',
                                fontFamily: 'VT323, monospace',
                                fontSize: '12px',
                                padding: '10px',
                                border: '1px solid #00FF00',
                                borderRadius: '4px',
                                zIndex: 10000,
                                pointerEvents: 'none',
                                userSelect: 'none',
                              }}
                            >
                              <div>DEBUG MODE</div>
                              <div>Time: {timeOfDay}</div>
                              <div>Weather: {weather}</div>
                              <div>Mood: {mood}</div>
                              <div>Idle: {Math.floor(idleTime / 1000)}s</div>
                              <div>Performance: {config.performanceMode}</div>
                              <div>Creatures: {config.creatures ? 'ON' : 'OFF'}</div>
                              <div>Environmental: {config.environmental ? 'ON' : 'OFF'}</div>
                              <div>Screensavers: {config.screensavers ? 'ON' : 'OFF'}</div>
                              <div>Web Elements: {config.webElements ? 'ON' : 'OFF'}</div>
                              <div>Interactive: {config.interactive ? 'ON' : 'OFF'}</div>
                              <div>Header Banner: {config.headerBanner ? 'ON' : 'OFF'}</div>
                            </div>
                          )}

                          {/* Milestone Notification */}
                          {milestoneReached && (
                            <div
                              style={{
                                position: 'fixed',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                background: 'rgba(0, 0, 0, 0.9)',
                                color: '#FFFF55',
                                fontFamily: 'VT323, monospace',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                padding: '20px',
                                border: '2px solid #FFFF55',
                                borderRadius: '8px',
                                textAlign: 'center',
                                zIndex: 10001,
                                pointerEvents: 'none',
                                userSelect: 'none',
                                animation: 'pulse 0.5s ease-in-out',
                              }}
                            >
                              {milestoneReached}
                            </div>
                          )}
                        </>
                      );
                    }}
                  </MoodDetector>
                );
              }}
            </WeatherSystem>
          );
        }}
      </TimeOfDayManager>
    </>
  );
};

export default AdvancedAmbientManager;
