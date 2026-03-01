import React from 'react';
import { motion } from 'motion/react';

interface TimelineItemProps {
  year: string;
  title: string;
  institution: string;
  grade?: string;
  isLast?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ year, title, institution, grade, isLast }) => {
  return (
    <div className="relative pl-12 pb-16 last:pb-0 group">
      {!isLast && (
        <div className="absolute left-[15px] top-10 bottom-0 w-[1px] bg-white/5 group-hover:bg-neon-cyan/20 transition-colors" />
      )}
      <div className="absolute left-0 top-1 w-8 h-8 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center z-10 group-hover:border-neon-cyan/50 transition-all duration-150">
        <div className="w-2 h-2 rounded-full bg-neon-cyan group-hover:scale-125 transition-transform duration-150" />
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative"
      >
        <div className="flex items-center gap-4 mb-3">
          <span className="text-xs font-display font-bold text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full">{year}</span>
        </div>
        
        <h4 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-150">{title}</h4>
        <p className="text-white/40 font-display text-sm font-medium mb-6">{institution}</p>
        
        {grade && (
          <div className="flex items-center gap-4">
            <span className="text-xs font-display font-semibold text-white/20">Grade</span>
            <div className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-2xl text-xs font-display font-bold text-neon-cyan">
              {grade}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
