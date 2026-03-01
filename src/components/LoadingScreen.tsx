import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING...');
  const [isDone, setIsDone] = useState(false);

  const statuses = [
    'INITIALIZING...',
    'LOADING ASSETS...',
    'CALIBRATING NEURAL INTERFACE...',
    'SYNCING REPOSITORIES...',
    'ESTABLISHING CONNECTION...'
  ];

  useEffect(() => {
    let currentStatusIndex = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const nextProgress = Math.min(prev + Math.random() * 10, 100);
        
        // Update status based on progress
        const nextStatusIndex = Math.floor((nextProgress / 100) * statuses.length);
        if (nextStatusIndex > currentStatusIndex && nextStatusIndex < statuses.length) {
          currentStatusIndex = nextStatusIndex;
          setStatus(statuses[currentStatusIndex]);
        }
        
        // Check if done
        if (nextProgress >= 100) {
          clearInterval(interval);
          setIsDone(true);
          setStatus('SYSTEM READY');
        }
        
        return nextProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [statuses]);

  const handleStart = () => {
    onComplete();
  };

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'linear-gradient(to right, #22d3ee 1px, transparent 1px), linear-gradient(to bottom, #22d3ee 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative w-full max-w-md flex flex-col items-center">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center mb-16"
        >
          <div className="relative w-32 h-32 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-dashed border-neon-cyan rounded-full opacity-40"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border border-neon-pink rounded-full opacity-20"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-6xl font-display font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">P</span>
            </motion.div>
          </div>
          <motion.h2 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-2xl font-display font-bold tracking-[0.4em] text-white/90"
          >
            PALAK NYATI
          </motion.h2>
        </motion.div>

        {/* Progress Section */}
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div 
              key="loading"
              exit={{ opacity: 0, y: 10 }}
              className="w-full"
            >
              {/* Progress Bar Container */}
              <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden mb-6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-cyan to-neon-pink shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                />
              </div>

              {/* Status Text */}
              <div className="flex justify-between items-center font-mono text-[10px] tracking-[0.2em]">
                <motion.span 
                  key={status}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-neon-cyan uppercase"
                >
                  {status}
                </motion.span>
                <span className="text-white/40">{Math.min(100, Math.floor(progress))}%</span>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="group relative px-12 py-4 bg-transparent overflow-hidden"
            >
              <div className="absolute inset-0 border border-neon-cyan/50 group-hover:border-neon-cyan transition-colors" />
              <div className="absolute inset-0 bg-neon-cyan/5 group-hover:bg-neon-cyan/10 transition-colors" />
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-cyan" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neon-cyan" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neon-cyan" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-cyan" />

              <span className="relative z-10 font-display font-bold tracking-[0.5em] text-neon-cyan group-hover:text-white transition-colors">
                PRESS START
              </span>
              
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
              />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative HUD Elements */}
      <div className="absolute top-8 left-8 font-mono text-[8px] text-white/20 flex flex-col gap-1">
        <span>LATENCY: 12MS</span>
        <span>PACKET LOSS: 0%</span>
        <span>ENCRYPTION: AES-256</span>
      </div>
      <div className="absolute top-8 right-8 font-mono text-[8px] text-white/20 flex flex-col items-end gap-1">
        <span>LOC: 18.5204° N, 73.8567° E</span>
        <span>SYSTEM: STABLE</span>
      </div>
    </motion.div>
  );
};
