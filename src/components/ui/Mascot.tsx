import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MascotState = 'idle' | 'happy' | 'thinking' | 'encouraging';

interface MascotProps {
  state?: MascotState;
  className?: string;
  message?: string;
}

export const Mascot: React.FC<MascotProps> = ({ state = 'idle', className = '', message }) => {
  const [currentMessage, setCurrentMessage] = useState(message);

  useEffect(() => {
    if (message) {
      setCurrentMessage(message);
    }
  }, [message]);

  // Placeholder SVG for the Fox Mascot "Moke Xiaobai"
  // In a real app, these would be detailed SVG illustrations or Lottie animations
  const renderFox = () => {
    switch (state) {
      case 'happy':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-ink-red fill-current">
            <circle cx="50" cy="50" r="45" fill="white" stroke="currentColor" strokeWidth="3" />
            <path d="M30 40 Q40 30 50 40 Q60 30 70 40" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M30 60 Q50 80 70 60" fill="none" stroke="currentColor" strokeWidth="3" />
            {/* Ears */}
            <path d="M20 20 L30 40 L10 40 Z" fill="currentColor" />
            <path d="M80 20 L70 40 L90 40 Z" fill="currentColor" />
          </svg>
        );
      case 'thinking':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-ink-blue fill-current">
            <circle cx="50" cy="50" r="45" fill="white" stroke="currentColor" strokeWidth="3" />
            <circle cx="35" cy="45" r="5" fill="currentColor" />
            <circle cx="65" cy="45" r="5" fill="currentColor" />
            <path d="M40 70 L60 70" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M70 20 L80 10 M85 25 L95 15" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
      default: // idle
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-ink-black fill-current">
            <circle cx="50" cy="50" r="45" fill="white" stroke="currentColor" strokeWidth="3" />
            <circle cx="35" cy="45" r="5" fill="currentColor" />
            <circle cx="65" cy="45" r="5" fill="currentColor" />
            <path d="M45 65 Q50 70 55 65" fill="none" stroke="currentColor" strokeWidth="3" />
             {/* Ears */}
             <path d="M25 25 L35 45 L15 45 Z" fill="currentColor" />
             <path d="M75 25 L65 45 L85 45 Z" fill="currentColor" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative ${className}`}>
      <motion.div
        key={state}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-24 h-24 md:w-32 md:h-32"
      >
        {renderFox()}
      </motion.div>

      <AnimatePresence>
        {currentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute -top-4 left-full ml-4 w-48 bg-white border-2 border-ink-black rounded-lg p-3 shadow-md z-20"
          >
            {/* Speech bubble tail */}
            <div className="absolute top-10 -left-2 w-4 h-4 bg-white border-l-2 border-b-2 border-ink-black transform rotate-45"></div>
            <p className="font-serif text-sm text-ink-black">{currentMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
