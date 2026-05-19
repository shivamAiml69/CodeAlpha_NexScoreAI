import { motion } from 'motion/react';

interface Particle {
  id: number;
  color: string;
  size: number;
  delay: number;
  x: string;
  y: string;
}

export const ParticlesBG = ({ colors = ['#06b6d4', '#ec4899', '#10b981'] }) => {
  const particles: Particle[] = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    size: Math.random() * 300 + 200,
    delay: Math.random() * 2,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            background: `radial-gradient(circle, ${particle.color}, transparent)`,
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: particle.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
