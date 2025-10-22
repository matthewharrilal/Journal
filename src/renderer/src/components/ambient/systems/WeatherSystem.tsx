import React, { useState, useEffect } from 'react';

export type WeatherType = 'clear' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';

interface WeatherConfig {
  type: WeatherType;
  backgroundTint: string;
  tintOpacity: number;
  description: string;
  effects: string[];
  soundEnabled: boolean;
}

interface WeatherSystemProps {
  children: (weather: WeatherType, config: WeatherConfig) => React.ReactNode;
}

const WeatherSystem: React.FC<WeatherSystemProps> = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState<WeatherType>('clear');
  const [currentConfig, setCurrentConfig] = useState<WeatherConfig | null>(null);
  const [lastWeatherChange, setLastWeatherChange] = useState<number>(Date.now());

  // Weather configurations
  const weatherConfigs: WeatherConfig[] = [
    {
      type: 'clear',
      backgroundTint: 'transparent',
      tintOpacity: 0,
      description: 'Clear skies - Perfect for writing',
      effects: [],
      soundEnabled: false,
    },
    {
      type: 'cloudy',
      backgroundTint: '#AAAAAA',
      tintOpacity: 0.03,
      description: 'Cloudy - Overcast and calm',
      effects: ['slow-drifting-pixels'],
      soundEnabled: false,
    },
    {
      type: 'rainy',
      backgroundTint: '#0000AA',
      tintOpacity: 0.05,
      description: 'Rainy - Gentle rain falling',
      effects: ['rain-drops-falling'],
      soundEnabled: true,
    },
    {
      type: 'snowy',
      backgroundTint: '#FFFFFF',
      tintOpacity: 0.04,
      description: 'Snowy - Snowflakes drifting down',
      effects: ['snowflakes-drifting'],
      soundEnabled: false,
    },
    {
      type: 'stormy',
      backgroundTint: '#000080',
      tintOpacity: 0.08,
      description: 'Stormy - Thunder and lightning',
      effects: ['rain-drops-falling', 'wind-lines', 'lightning-flashes'],
      soundEnabled: true,
    },
  ];

  // Weather transition probabilities
  const weatherTransitions: Record<WeatherType, Array<{ weather: WeatherType; probability: number }>> = {
    clear: [
      { weather: 'clear', probability: 0.6 },
      { weather: 'cloudy', probability: 0.25 },
      { weather: 'rainy', probability: 0.1 },
      { weather: 'snowy', probability: 0.05 },
    ],
    cloudy: [
      { weather: 'cloudy', probability: 0.4 },
      { weather: 'clear', probability: 0.3 },
      { weather: 'rainy', probability: 0.2 },
      { weather: 'snowy', probability: 0.1 },
    ],
    rainy: [
      { weather: 'rainy', probability: 0.5 },
      { weather: 'cloudy', probability: 0.3 },
      { weather: 'stormy', probability: 0.15 },
      { weather: 'clear', probability: 0.05 },
    ],
    snowy: [
      { weather: 'snowy', probability: 0.5 },
      { weather: 'cloudy', probability: 0.3 },
      { weather: 'clear', probability: 0.2 },
    ],
    stormy: [
      { weather: 'stormy', probability: 0.3 },
      { weather: 'rainy', probability: 0.4 },
      { weather: 'cloudy', probability: 0.2 },
      { weather: 'clear', probability: 0.1 },
    ],
  };

  // Select next weather based on probabilities
  const selectNextWeather = (current: WeatherType): WeatherType => {
    const transitions = weatherTransitions[current];
    const random = Math.random();
    let cumulativeProbability = 0;

    for (const transition of transitions) {
      cumulativeProbability += transition.probability;
      if (random <= cumulativeProbability) {
        return transition.weather;
      }
    }

    return current; // Fallback
  };

  // Change weather
  const changeWeather = () => {
    const newWeather = selectNextWeather(currentWeather);
    const newConfig = weatherConfigs.find(config => config.type === newWeather);
    
    if (newWeather !== currentWeather) {
      setCurrentWeather(newWeather);
      setCurrentConfig(newConfig || weatherConfigs[0]);
      setLastWeatherChange(Date.now());
    }
  };

  // Initialize weather
  useEffect(() => {
    const initialConfig = weatherConfigs[0]; // Start with clear
    setCurrentConfig(initialConfig);
  }, []);

  // Weather change interval (every 30 minutes)
  useEffect(() => {
    const interval = setInterval(() => {
      changeWeather();
    }, 30 * 60 * 1000); // 30 minutes

    return () => clearInterval(interval);
  }, [currentWeather]);

  // Get current config
  const config = currentConfig || weatherConfigs[0];

  return (
    <>
      {/* Weather background tint */}
      {config.backgroundTint !== 'transparent' && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: config.backgroundTint,
            opacity: config.tintOpacity,
            pointerEvents: 'none',
            zIndex: 0,
            transition: 'opacity 3s ease-in-out, background-color 3s ease-in-out',
          }}
        />
      )}
      
      {/* Render children with weather context */}
      {children(currentWeather, config)}
    </>
  );
};

export default WeatherSystem;
