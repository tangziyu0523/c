import React from 'react';
import { useAppStore } from '@/store';
import { Languages } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useAppStore();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`
        p-2 rounded-full transition-colors duration-300 flex items-center justify-center font-bold font-serif
        ${language === 'en' 
          ? 'bg-ink-gray/20 hover:bg-ink-gray/40 text-ink-black dark:bg-white/10 dark:hover:bg-white/20 dark:text-white' 
          : 'bg-ink-red text-white hover:bg-red-700'
        }
      `}
      title="Switch Language"
    >
      <span className="text-xs">{language === 'en' ? 'EN' : '中'}</span>
    </button>
  );
};
