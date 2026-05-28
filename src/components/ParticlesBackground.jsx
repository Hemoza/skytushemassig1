import { motion } from 'framer-motion';

const particles = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  size: 4 + (index % 5) * 2,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 6) * 0.4
}));

export default function ParticlesBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid bg-[size:42px_42px] opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-neon/50 shadow-[0_0_24px_rgba(67,217,173,0.45)]"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top
          }}
          animate={{ y: [0, -22, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 5 + (particle.id % 5), repeat: Infinity, delay: particle.delay }}
        />
      ))}
    </div>
  );
}
