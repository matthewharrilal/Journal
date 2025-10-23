// ============================================================================
// HEADER BANNER MANAGER TESTS
// ============================================================================

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HeaderBannerManager from '../HeaderBannerManager';

// Mock the layer components
jest.mock('../layers/BackgroundLayer', () => {
  return function MockBackgroundLayer() {
    return <div data-testid="background-layer">Background Layer</div>;
  };
});

jest.mock('../layers/MidgroundLayer', () => {
  return function MockMidgroundLayer() {
    return <div data-testid="midground-layer">Midground Layer</div>;
  };
});

jest.mock('../layers/AtmosphericLayer', () => {
  return function MockAtmosphericLayer() {
    return <div data-testid="atmospheric-layer">Atmospheric Layer</div>;
  };
});

jest.mock('../layers/CharacterLayer', () => {
  return function MockCharacterLayer() {
    return <div data-testid="character-layer">Character Layer</div>;
  };
});

jest.mock('../layers/ForegroundLayer', () => {
  return function MockForegroundLayer() {
    return <div data-testid="foreground-layer">Foreground Layer</div>;
  };
});

describe('HeaderBannerManager', () => {
  const defaultProps = {
    timeOfDay: 'morning' as const,
    weather: 'clear' as const,
    season: 'spring' as const,
    isTyping: false,
    performanceMode: 'high' as const,
  };

  it('renders all layer components', () => {
    render(<HeaderBannerManager {...defaultProps} />);
    
    expect(screen.getByTestId('background-layer')).toBeInTheDocument();
    expect(screen.getByTestId('midground-layer')).toBeInTheDocument();
    expect(screen.getByTestId('atmospheric-layer')).toBeInTheDocument();
    expect(screen.getByTestId('character-layer')).toBeInTheDocument();
    expect(screen.getByTestId('foreground-layer')).toBeInTheDocument();
  });

  it('shows debug overlay in development mode', () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    
    render(<HeaderBannerManager {...defaultProps} />);
    
    expect(screen.getByText('FPS:')).toBeInTheDocument();
    expect(screen.getByText('Elements:')).toBeInTheDocument();
    expect(screen.getByText('Time: morning')).toBeInTheDocument();
    expect(screen.getByText('Weather: clear')).toBeInTheDocument();
    expect(screen.getByText('Season: spring')).toBeInTheDocument();
    
    process.env.NODE_ENV = originalEnv;
  });

  it('applies correct styling for pixel art rendering', () => {
    const { container } = render(<HeaderBannerManager {...defaultProps} />);
    const bannerManager = container.querySelector('.header-banner-manager');
    
    expect(bannerManager).toHaveStyle({
      imageRendering: 'pixelated',
      overflow: 'hidden',
    });
  });

  it('handles different time of day values', () => {
    const { rerender } = render(<HeaderBannerManager {...defaultProps} />);
    
    // Test evening
    rerender(<HeaderBannerManager {...defaultProps} timeOfDay="evening" />);
    expect(screen.getByText('Time: evening')).toBeInTheDocument();
    
    // Test night
    rerender(<HeaderBannerManager {...defaultProps} timeOfDay="night" />);
    expect(screen.getByText('Time: night')).toBeInTheDocument();
  });

  it('handles different weather conditions', () => {
    const { rerender } = render(<HeaderBannerManager {...defaultProps} />);
    
    // Test rainy weather
    rerender(<HeaderBannerManager {...defaultProps} weather="rainy" />);
    expect(screen.getByText('Weather: rainy')).toBeInTheDocument();
    
    // Test snowy weather
    rerender(<HeaderBannerManager {...defaultProps} weather="snowy" />);
    expect(screen.getByText('Weather: snowy')).toBeInTheDocument();
  });

  it('handles different performance modes', () => {
    const { rerender } = render(<HeaderBannerManager {...defaultProps} />);
    
    // Test low performance mode
    rerender(<HeaderBannerManager {...defaultProps} performanceMode="low" />);
    expect(screen.getByText('Mode: low')).toBeInTheDocument();
    
    // Test medium performance mode
    rerender(<HeaderBannerManager {...defaultProps} performanceMode="medium" />);
    expect(screen.getByText('Mode: medium')).toBeInTheDocument();
  });

  it('shows typing status correctly', () => {
    const { rerender } = render(<HeaderBannerManager {...defaultProps} />);
    
    // Test not typing
    expect(screen.getByText('Typing: No')).toBeInTheDocument();
    
    // Test typing
    rerender(<HeaderBannerManager {...defaultProps} isTyping={true} />);
    expect(screen.getByText('Typing: Yes')).toBeInTheDocument();
  });
});
