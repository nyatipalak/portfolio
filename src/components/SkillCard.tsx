import React from 'react';
import { motion } from 'motion/react';

interface SkillCardProps {
  name: string;
  icon: React.ReactNode;
  delay?: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ name, icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="relative group p-8 glass-panel overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="p-5 rounded-2xl bg-neon-cyan/10 text-neon-cyan group-hover:bg-neon-cyan group-hover:text-slate-900 transition-all duration-150">
          {icon}
        </div>
        
        <div className="text-center">
          <h3 className="text-xl font-display font-bold text-white group-hover:text-neon-cyan transition-colors duration-150">
            {name}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};
