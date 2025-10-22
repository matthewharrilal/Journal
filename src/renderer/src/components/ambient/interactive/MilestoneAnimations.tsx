import React, { useState, useEffect } from 'react';

interface MilestoneAnimation {
  id: string;
  type: 'confetti' | 'fireworks' | 'dragon-flyby' | 'sparkles';
  x: number;
  y: number;
  particles: Array<{
    id: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    color: string;
    size: number;
  }>;
  message: string;
  age: number;
  maxAge: number;
}

interface MilestoneAnimationsProps {
  isActive: boolean;
  wordCount: number;
  onMilestoneReached: (milestone: string) => void;
}

const MilestoneAnimations: React.FC<MilestoneAnimationsProps> = ({
  isActive,
  wordCount,
  onMilestoneReached,
}) => {
  const [animations, setAnimations] = useState<MilestoneAnimation[]>([]);
  const [lastMilestone, setLastMilestone] = useState<number>(0);

  // Milestone definitions
  const milestones = [
    { count: 100, type: 'confetti', message: '100 WORDS! 🎉' },
    { count: 250, type: 'sparkles', message: '250 WORDS! ✨' },
    { count: 500, type: 'fireworks', message: '500 WORDS! ★彡' },
    { count: 750, type: 'sparkles', message: '750 WORDS! ✨' },
    { count: 1000, type: 'dragon-flyby', message: '1000 WORDS! EPIC! 🐉' },
    { count: 1500, type: 'fireworks', message: '1500 WORDS! AMAZING! 🎆' },
    { count: 2000, type: 'dragon-flyby', message: '2000 WORDS! LEGENDARY! 🐲' },
  ];

  // CGA colors
  const colors = ['#FF5555', '#FFFF55', '#55FF55', '#55FFFF', '#FF55FF', '#FFFFFF'];

  // Create confetti particles
  const createConfettiParticles = (x: number, y: number, count: number) => {
    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        id: `confetti-${i}`,
        x,
        y,
        vx: (Math.random() - 0.5) * 200,
        vy: -Math.random() * 300 - 100,
        life: 0,
        maxLife: 2000 + Math.random() * 1000,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 4,
      });
    }
    return particles;
  };

  // Create sparkle particles
  const createSparkleParticles = (x: number, y: number, count: number) => {
    const particles = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 50 + Math.random() * 100;
      particles.push({
        id: `sparkle-${i}`,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 1500 + Math.random() * 500,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 6 + Math.random() * 4,
      });
    }
    return particles;
  };

  // Create firework particles
  const createFireworkParticles = (x: number, y: number, count: number) => {
    const particles = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 100 + Math.random() * 150;
      particles.push({
        id: `firework-${i}`,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 2000 + Math.random() * 1000,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 8 + Math.random() * 6,
      });
    }
    return particles;
  };

  // Create dragon flyby particles
  const createDragonParticles = (x: number, y: number) => {
    const particles = [];
    const dragonPath = 20; // Number of dragon segments
    
    for (let i = 0; i < dragonPath; i++) {
      particles.push({
        id: `dragon-${i}`,
        x: x - i * 20,
        y: y + Math.sin(i * 0.5) * 10,
        vx: -100,
        vy: 0,
        life: 0,
        maxLife: 3000,
        color: '#FFD700', // Gold
        size: 12 + Math.random() * 4,
      });
    }
    return particles;
  };

  // Create milestone animation
  const createMilestoneAnimation = (milestone: typeof milestones[0]) => {
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    
    let particles = [];
    switch (milestone.type) {
      case 'confetti':
        particles = createConfettiParticles(x, y, 20);
        break;
      case 'sparkles':
        particles = createSparkleParticles(x, y, 15);
        break;
      case 'fireworks':
        particles = createFireworkParticles(x, y, 25);
        break;
      case 'dragon-flyby':
        particles = createDragonParticles(x, y);
        break;
    }

    return {
      id: `milestone-${Date.now()}-${Math.random()}`,
      type: milestone.type,
      x,
      y,
      particles,
      message: milestone.message,
      age: 0,
      maxAge: 5000, // 5 seconds
    };
  };

  // Check for milestone
  useEffect(() => {
    if (!isActive) return;

    const currentMilestone = milestones.find(
      milestone => wordCount >= milestone.count && lastMilestone < milestone.count
    );

    if (currentMilestone) {
      setLastMilestone(currentMilestone.count);
      onMilestoneReached(currentMilestone.message);
      
      const animation = createMilestoneAnimation(currentMilestone);
      setAnimations(prev => [...prev, animation]);
    }
  }, [wordCount, isActive, lastMilestone, onMilestoneReached]);

  // Update animations
  const updateAnimations = (deltaTime: number) => {
    setAnimations(prevAnimations => {
      return prevAnimations
        .map(animation => {
          const newAnimation = { ...animation };
          newAnimation.age += deltaTime * 1000;

          // Update particles
          newAnimation.particles = newAnimation.particles
            .map(particle => ({
              ...particle,
              x: particle.x + particle.vx * deltaTime,
              y: particle.y + particle.vy * deltaTime,
              vy: particle.vy + 200 * deltaTime, // Gravity
              life: particle.life + deltaTime * 1000,
            }))
            .filter(particle => particle.life < particle.maxLife);

          return newAnimation;
        })
        .filter(animation => animation.age < animation.maxAge);
    });
  };

  // Animation loop
  useEffect(() => {
    if (!isActive || animations.length === 0) return;

    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000;
      lastTime = now;

      updateAnimations(deltaTime);
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isActive, animations.length]);

  if (!isActive || animations.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10000,
      }}
    >
      {animations.map(animation => (
        <div key={animation.id}>
          {/* Particles */}
          {animation.particles.map(particle => {
            const opacity = Math.max(0, 1 - (particle.life / particle.maxLife));
            const size = particle.size * opacity;
            
            return (
              <div
                key={particle.id}
                style={{
                  position: 'absolute',
                  left: particle.x,
                  top: particle.y,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: particle.color,
                  borderRadius: '50%',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  opacity,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            );
          })}
          
          {/* Message */}
          <div
            style={{
              position: 'absolute',
              left: animation.x,
              top: animation.y - 50,
              transform: 'translateX(-50%)',
              fontFamily: 'VT323, monospace',
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#FFFFFF',
              textAlign: 'center',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
              pointerEvents: 'none',
              userSelect: 'none',
              opacity: Math.max(0, 1 - (animation.age / animation.maxAge)),
            }}
          >
            {animation.message}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MilestoneAnimations;
