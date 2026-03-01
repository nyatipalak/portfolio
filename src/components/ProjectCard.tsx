import React from 'react';
import { motion } from 'motion/react';
import { Terminal, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  delay?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, tags, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="group relative glass-panel p-8 overflow-hidden"
    >
      <div className="flex justify-between items-start mb-8">
        <div className="w-12 h-12 rounded-2xl bg-neon-pink/10 flex items-center justify-center text-neon-pink group-hover:bg-neon-pink group-hover:text-slate-900 transition-all duration-150">
          <Terminal size={24} />
        </div>
        <ExternalLink size={20} className="text-white/20 group-hover:text-neon-pink transition-colors duration-150" />
      </div>
      
      <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-neon-pink transition-colors duration-150">
        {title}
      </h3>
      
      <p className="text-white/50 font-sans leading-relaxed mb-8 text-base">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-[10px] font-display font-semibold bg-white/5 text-white/40 border border-white/5 rounded-full hover:border-neon-pink hover:text-neon-pink transition-colors">
            {tag}
          </span>
        ))}
      </div>

      {/* Hover Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};
