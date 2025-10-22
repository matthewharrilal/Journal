import React, { useState, useEffect } from 'react';

interface IdleInteraction {
  id: string;
  type: 'cat-walks-and-sleeps' | 'wizard-waves-wand' | 'creatures-parade' | 'screen-saver-mode';
  startTime: number;
  duration: number;
  isActive: boolean;
  progress: number; // 0-1
}

interface IdleInteractionsProps {
  isActive: boolean;
  idleTime: number; // Milliseconds of idle time
  onInteractionStart: (interaction: string) => void;
  onInteractionEnd: (interaction: string) => void;
}

const IdleInteractions: React.FC<IdleInteractionsProps> = ({
  isActive,
  idleTime,
  onInteractionStart,
  onInteractionEnd,
}) => {
  const [interactions, setInteractions] = useState<IdleInteraction[]>([]);
  const [lastInteractionTime, setLastInteractionTime] = useState<number>(0);

  // Interaction definitions
  const interactionTriggers = [
    {
      idleTime: 2 * 60 * 1000, // 2 minutes
      type: 'cat-walks-and-sleeps',
      duration: 10000, // 10 seconds
      description: 'A pixel cat walks across the screen and takes a nap',
    },
    {
      idleTime: 5 * 60 * 1000, // 5 minutes
      type: 'wizard-waves-wand',
      duration: 5000, // 5 seconds
      description: 'A wizard waves their wand and creates sparkles',
    },
    {
      idleTime: 10 * 60 * 1000, // 10 minutes
      type: 'creatures-parade',
      duration: 20000, // 20 seconds
      description: 'All creatures parade across the screen',
    },
    {
      idleTime: 15 * 60 * 1000, // 15 minutes
      type: 'screen-saver-mode',
      duration: 30000, // 30 seconds
      description: 'Classic screen saver effects take over',
    },
  ];

  // Check for idle interactions
  useEffect(() => {
    if (!isActive || idleTime < 60000) return; // Minimum 1 minute idle

    const currentTime = Date.now();
    
    // Check if enough time has passed since last interaction
    if (currentTime - lastInteractionTime < 60000) return; // Minimum 1 minute between interactions

    const trigger = interactionTriggers.find(
      trigger => idleTime >= trigger.idleTime && 
      !interactions.some(i => i.type === trigger.type && i.isActive)
    );

    if (trigger) {
      const interaction: IdleInteraction = {
        id: `idle-${Date.now()}-${Math.random()}`,
        type: trigger.type,
        startTime: currentTime,
        duration: trigger.duration,
        isActive: true,
        progress: 0,
      };

      setInteractions(prev => [...prev, interaction]);
      setLastInteractionTime(currentTime);
      onInteractionStart(trigger.description);
    }
  }, [idleTime, isActive, lastInteractionTime, interactions, onInteractionStart]);

  // Update interactions
  const updateInteractions = (deltaTime: number) => {
    const now = Date.now();
    
    setInteractions(prevInteractions => {
      return prevInteractions.map(interaction => {
        const elapsed = now - interaction.startTime;
        const progress = Math.min(elapsed / interaction.duration, 1);
        
        const updatedInteraction = {
          ...interaction,
          progress,
          isActive: progress < 1,
        };

        // Check if interaction just ended
        if (progress >= 1 && interaction.isActive) {
          onInteractionEnd(interaction.type);
        }

        return updatedInteraction;
      }).filter(interaction => interaction.isActive);
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive || interactions.length === 0) return;

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateInteractions(deltaTime);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isActive, interactions.length]);

  // Render interaction effects
  const renderInteraction = (interaction: IdleInteraction) => {
    const { type, progress } = interaction;
    
    switch (type) {
      case 'cat-walks-and-sleeps':
        return (
          <div
            style={{
              position: 'fixed',
              bottom: '50px',
              left: `${progress * 100}%`,
              fontSize: '16px',
              color: '#FFFFFF',
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translateX(-50%)',
              opacity: progress > 0.8 ? 1 - (progress - 0.8) * 5 : 1,
            }}
          >
            {progress < 0.7 ? (
              // Walking cat
              <div>
                <div> /\\_/\\ </div>
                <div>( o.o )</div>
                <div> &gt; ^ &lt; </div>
              </div>
            ) : (
              // Sleeping cat
              <div>
                <div> /\\_/\\ </div>
                <div>( -.- )</div>
                <div> &gt; ^ &lt; </div>
              </div>
            )}
          </div>
        );

      case 'wizard-waves-wand':
        return (
          <div
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '20px',
              color: '#AA00AA',
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              textAlign: 'center',
              opacity: Math.sin(progress * Math.PI * 4) * 0.5 + 0.5,
            }}
          >
            <div>  △  </div>
            <div> /O\\ </div>
            <div>  |  </div>
            <div> / \\ </div>
            <div style={{ marginTop: '10px', color: '#FFFF55' }}>
              {Array.from({ length: 10 }, (_, i) => (
                <span
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${Math.cos(i * 0.6) * 50}px`,
                    top: `${Math.sin(i * 0.6) * 50}px`,
                    fontSize: '12px',
                    opacity: Math.sin(progress * Math.PI * 2 + i * 0.5) * 0.5 + 0.5,
                  }}
                >
                  ✦
                </span>
              ))}
            </div>
          </div>
        );

      case 'creatures-parade':
        return (
          <div
            style={{
              position: 'fixed',
              bottom: '100px',
              left: `${progress * 100}%`,
              fontSize: '14px',
              color: '#55FFFF',
              fontFamily: 'VT323, monospace',
              pointerEvents: 'none',
              userSelect: 'none',
              transform: 'translateX(-50%)',
              opacity: 1,
            }}
          >
            <div style={{ display: 'flex', gap: '20px' }}>
              <div>🐉</div>
              <div>🐱</div>
              <div>🧙</div>
              <div>👻</div>
              <div>🐲</div>
            </div>
          </div>
        );

      case 'screen-saver-mode':
        return (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0, 0, 0, 0.1)',
              pointerEvents: 'none',
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: '#00AA00',
              fontFamily: 'VT323, monospace',
              textAlign: 'center',
            }}
          >
            <div>
              <div>SCREEN SAVER MODE</div>
              <div style={{ fontSize: '12px', marginTop: '10px' }}>
                Press any key to continue...
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isActive || interactions.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    >
      {interactions.map(interaction => (
        <div key={interaction.id}>
          {renderInteraction(interaction)}
        </div>
      ))}
    </div>
  );
};

export default IdleInteractions;
