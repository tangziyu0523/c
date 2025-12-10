import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

interface HintSystemProps {
  hints: string[];
}

export const HintSystem: React.FC<HintSystemProps> = ({ hints }) => {
  const [revealedCount, setRevealedCount] = useState(0);

  const revealNextHint = () => {
    if (revealedCount < hints.length) {
      setRevealedCount(prev => prev + 1);
    }
  };

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-2">
        <button 
          onClick={revealNextHint}
          disabled={revealedCount >= hints.length}
          className={`
            flex items-center gap-2 text-sm font-serif px-3 py-1 rounded-full border transition-all
            ${revealedCount >= hints.length 
              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
              : 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100'
            }
          `}
        >
          <Lightbulb size={14} />
          {revealedCount >= hints.length ? 'No more hints' : 'Need a hint?'}
        </button>
        <span className="text-xs text-ink-black/40 font-serif">
          {revealedCount} / {hints.length} revealed
        </span>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {hints.slice(0, revealedCount).map((hint, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              className="bg-yellow-50/50 border border-yellow-100 p-3 rounded-sm text-sm font-serif text-ink-black/80"
            >
              <span className="font-bold mr-2 text-yellow-700">Hint {index + 1}:</span>
              {hint}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
