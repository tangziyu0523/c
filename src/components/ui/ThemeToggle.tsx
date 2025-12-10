import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useAppStore } from '@/store';
import { motion } from 'framer-motion';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useAppStore();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative p-2 rounded-full transition-colors duration-300
        ${theme === 'light' ? 'bg-ink-gray/20 hover:bg-ink-gray/40 text-ink-black' : 'bg-white/10 hover:bg-white/20 text-white'}
      `}
      title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </motion.div>
    </button>
  );
};
