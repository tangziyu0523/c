import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0 to 100
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className = '' }) => {
  return (
    <div className={`relative h-3 w-full bg-ink-black/10 rounded-full overflow-hidden ${className}`}>
      <motion.div 
        className="absolute top-0 left-0 h-full bg-ink-black rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          // Irregular ink edge effect could be added here with SVG mask if needed
        }}
      />
      {/* Ink splatter decoration at the end of the bar */}
      <motion.div 
        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-ink-black rounded-full filter blur-[1px]"
        animate={{ left: `calc(${progress}% - 4px)` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
};
