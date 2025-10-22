import React from 'react';

export const TitleBar: React.FC = () => {
  return (
    <div className="retro-title-bar">
      {/* ===== CLASSIC WINDOW CHROME ===== */}
      <div 
        className="flex items-center justify-between px-1 py-0"
        style={{
          height: '24px',
          background: '#FFFFFF', // WHITE BACKGROUND!
          border: '2px solid #000000', // BLACK BORDER!
          boxShadow: 'inset -1px -1px 0 #CCCCCC, inset 1px 1px 0 #FFFFFF',
          fontFamily: 'var(--font-system)'
        }}
      >
        {/* ===== LEFT: APP ICON + TITLE ===== */}
        <div className="flex items-center gap-1">
          {/* Pixel Art Icon - 16x16 */}
          <div 
            className="retro-icon"
            style={{
              width: '16px',
              height: '16px',
              imageRendering: 'pixelated',
              background: '#000000', // BLACK BACKGROUND!
              border: '1px solid #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              color: '#FFFFFF', // WHITE TEXT!
              fontWeight: 'bold'
            }}
          >
            J
          </div>
          
          {/* Title Text */}
          <span 
            style={{
              fontFamily: 'var(--font-system)',
              fontSize: '12px',
              color: '#000000', // BLACK TEXT!
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: 'bold'
            }}
          >
            RETRO JOURNAL v1.0
          </span>
        </div>

        {/* ===== RIGHT: WINDOW CONTROLS ===== */}
        <div className="flex gap-0">
          {/* Minimize Button */}
          <button
            onClick={() => window.api.minimizeWindow()}
            className="retro-window-button"
            style={{
              width: '16px',
              height: '16px',
              border: '2px outset var(--cga-light-gray)',
              background: 'var(--cga-light-gray)',
              color: 'var(--cga-black)',
              fontSize: '10px',
              lineHeight: '1',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-system)',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
            onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'}
            onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}
          >
            _
          </button>

          {/* Maximize Button */}
          <button
            onClick={() => window.api.maximizeWindow()}
            className="retro-window-button"
            style={{
              width: '16px',
              height: '16px',
              border: '2px outset var(--cga-light-gray)',
              background: 'var(--cga-light-gray)',
              color: 'var(--cga-black)',
              fontSize: '12px',
              lineHeight: '1',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-system)',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginLeft: '2px'
            }}
            onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'}
            onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}
          >
            □
          </button>

          {/* Close Button */}
          <button
            onClick={() => window.api.closeWindow()}
            className="retro-window-button"
            style={{
              width: '16px',
              height: '16px',
              border: '2px outset var(--cga-light-gray)',
              background: 'var(--cga-light-gray)',
              color: 'var(--cga-black)',
              fontSize: '14px',
              lineHeight: '1',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-system)',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginLeft: '2px'
            }}
            onMouseDown={(e) => e.currentTarget.style.borderStyle = 'inset'}
            onMouseUp={(e) => e.currentTarget.style.borderStyle = 'outset'}
          >
            ×
          </button>
        </div>
      </div>

      {/* ===== CLASSIC MENU BAR ===== */}
      <div 
        className="flex items-center"
        style={{
          height: '20px',
          background: 'var(--cga-light-gray)',
          borderBottom: '2px solid var(--cga-dark-gray)',
          padding: '0 4px',
          fontFamily: 'var(--font-system)'
        }}
      >
        <MenuButton label="File" />
        <MenuButton label="Edit" />
        <MenuButton label="View" />
        <MenuButton label="Help" />
        
        <div className="flex-1" />
        
        {/* Status indicator */}
        <div 
          style={{
            fontSize: '10px',
            color: 'var(--cga-black)',
            fontFamily: 'var(--font-terminal)'
          }}
        >
          <span className="blink" style={{ color: 'var(--cga-green)' }}>●</span> READY
        </div>
      </div>
    </div>
  );
};

// Menu Button Component
const MenuButton: React.FC<{ label: string }> = ({ label }) => {
  const [isPressed, setIsPressed] = React.useState(false);
  
  return (
    <button
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      style={{
        fontFamily: 'var(--font-system)',
        fontSize: '11px',
        color: 'var(--cga-black)',
        background: isPressed ? 'var(--cga-dark-gray)' : 'transparent',
        border: 'none',
        padding: '2px 8px',
        cursor: 'pointer',
        textDecoration: isPressed ? 'none' : 'underline',
        textDecorationStyle: 'dotted',
        fontWeight: 'bold'
      }}
    >
      {label}
    </button>
  );
};
