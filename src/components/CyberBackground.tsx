import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const CyberBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-cyber-bg" />
      
      {/* Interactive Mouse Glow */}
      <motion.div
        animate={{
          x: mousePos.x - 400,
          y: mousePos.y - 400,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 200, mass: 0.5 }}
        className="absolute w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-[120px] opacity-50"
      />
      
      {/* Tron Grid */}
      <div className="absolute inset-0 tron-grid opacity-40" />
      
      {/* Scanline Effect */}
      <div className="scanline" />

      {/* Data Streams */}
      {[...Array(10)].map((_, i) => (
        <div 
          key={i}
          className="data-stream"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 4}s`,
            opacity: 0.3
          }}
        />
      ))}
      
      {/* Moving Light Orbs */}
      <motion.div 
        animate={{
          x: [0, 50, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-[150px]"
      />
      <motion.div 
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-neon-pink/5 rounded-full blur-[180px]"
      />

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(15,23,42,0.9)_100%)]" />
    </div>
  );
};
