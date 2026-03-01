import React from 'react';
import { motion } from 'motion/react';

export const GameLoadingAnimation = () => {
  return (
    <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
      {/* Outer Rotating Ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-2 border-dashed border-neon-cyan/20 rounded-full"
      />
      
      {/* Middle Pulsing Ring */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-4 border border-neon-cyan/40 rounded-full"
      />

      {/* Inner Hexagon/Core */}
      <div className="relative z-10">
        <motion.div
          animate={{ 
            rotateY: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 bg-neon-cyan/20 border-2 border-neon-cyan flex items-center justify-center transform-gpu"
          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        >
          <div className="w-8 h-8 bg-neon-cyan animate-pulse" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
        </motion.div>
      </div>

      {/* Scanning Line */}
      <motion.div 
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[2px] bg-neon-cyan/50 shadow-[0_0_10px_rgba(79,209,217,0.4)] z-20"
      />

      {/* Decorative HUD Elements */}
      {[...Array(4)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-4 h-4 border-neon-cyan"
          style={{
            top: i < 2 ? -10 : 'auto',
            bottom: i >= 2 ? -10 : 'auto',
            left: i % 2 === 0 ? -10 : 'auto',
            right: i % 2 !== 0 ? -10 : 'auto',
            borderTopWidth: i < 2 ? 2 : 0,
            borderBottomWidth: i >= 2 ? 2 : 0,
            borderLeftWidth: i % 2 === 0 ? 2 : 0,
            borderRightWidth: i % 2 !== 0 ? 2 : 0,
          }}
        />
      ))}

      {/* Floating Data Fragments */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 0],
            y: [0, -20, -40],
            x: Math.sin(i) * 20
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            delay: i * 0.25,
            ease: "easeOut"
          }}
          className="absolute text-[8px] font-mono text-neon-cyan/40"
          style={{
            left: `${10 + i * 10}%`,
            bottom: '20%'
          }}
        >
          {Math.random().toString(16).slice(2, 6).toUpperCase()}
        </motion.div>
      ))}
    </div>
  );
};
