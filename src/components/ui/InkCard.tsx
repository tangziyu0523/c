import React from 'react';
import { motion } from 'framer-motion';

interface InkCardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const InkCard: React.FC<InkCardProps> = ({ children, className = '', noPadding = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`
        bg-white dark:bg-ink-dark-surface 
        rounded-xl shadow-soft dark:shadow-soft-dark 
        border border-ink-gray/50 dark:border-ink-dark-border
        overflow-hidden relative transition-colors duration-300
        ${noPadding ? '' : 'p-6 md:p-8'}
        ${className}
      `}
    >
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
