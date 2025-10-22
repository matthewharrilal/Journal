/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/renderer/index.html',
    './src/renderer/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'cga-black': '#000000',
        'cga-blue': '#0000AA',
        'cga-green': '#00AA00',
        'cga-cyan': '#00AAAA',
        'cga-red': '#AA0000',
        'cga-magenta': '#AA00AA',
        'cga-brown': '#AA5500',
        'cga-light-gray': '#AAAAAA',
        'cga-dark-gray': '#555555',
        'cga-light-blue': '#5555FF',
        'cga-light-green': '#55FF55',
        'cga-light-cyan': '#55FFFF',
        'cga-light-red': '#FF5555',
        'cga-light-magenta': '#FF55FF',
        'cga-yellow': '#FFFF55',
        'cga-white': '#FFFFFF',
        'phosphor-green': '#33FF33',
        'amber-monitor': '#FFB000',
        'paper-white': '#F0F0E0'
      },
      fontFamily: {
        'dos': ['VT323', 'Consolas', 'Courier New', 'monospace'],
        'terminal': ['VT323', 'Consolas', 'Courier New', 'monospace'],
        'system': ['VT323', 'MS Sans Serif', 'monospace'],
        'heading': ['Press Start 2P', 'Impact', 'monospace']
      },
      animation: {
        'slide-in': 'slideInFromBottom 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-glow': 'pulse 2s ease-in-out infinite'
      },
      keyframes: {
        slideInFromBottom: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        }
      },
      scale: {
        '102': '1.02'
      }
    }
  },
  plugins: []
}
