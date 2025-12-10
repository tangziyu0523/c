import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Swords, BookOpen } from 'lucide-react';
import { modules, useAppStore } from '@/store';
import { CalligraphyHeader } from '../ui/CalligraphyHeader';
import { ProgressBar } from '../ui/ProgressBar';
import { useTranslation } from '@/i18n/translations';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';

export const Sidebar: React.FC = () => {
  const { currentLessonId, completedLessons, setCurrentLesson, currentView, setView, language } = useAppStore();
  const [expandedModules, setExpandedModules] = useState<string[]>(['structs', 'linked-list']);
  const t = useTranslation(language);

  const toggleModule = (modId: string) => {
    setExpandedModules(prev =>
      prev.includes(modId) ? prev.filter(id => id !== modId) : [...prev, modId]
    );
  };

  const totalLessons = modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
  const progress = (completedLessons.length / totalLessons) * 100;

  return (
    <div className="h-full flex flex-col bg-white dark:bg-ink-dark-surface transition-colors duration-300">
      {/* Header */}
      <div className="p-8 pb-4 text-center relative">
        <div className="absolute top-4 right-4 flex gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <CalligraphyHeader level={3} className="mb-0 text-ink-red !text-4xl">{t('app.title')}</CalligraphyHeader>
        <p className="text-xs text-ink-black/40 dark:text-ink-dark-text/40 font-sans font-medium mt-3 tracking-[0.2em] uppercase">{t('app.subtitle')}</p>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex gap-2 px-4 mb-4">
        <button
          onClick={() => setView('lesson')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2
            ${currentView === 'lesson'
              ? 'bg-ink-black text-white dark:bg-ink-dark-bg dark:border dark:border-ink-dark-border'
              : 'bg-ink-gray/30 text-ink-black/60 dark:bg-white/5 dark:text-white/60 hover:bg-ink-gray/50 dark:hover:bg-white/10'}
          `}
        >
          <BookOpen size={16} /> {t('nav.curriculum')}
        </button>
        <button
          onClick={() => setView('challenge')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2
            ${currentView === 'challenge'
              ? 'bg-ink-red text-white'
              : 'bg-ink-gray/30 text-ink-black/60 dark:bg-white/5 dark:text-white/60 hover:bg-ink-gray/50 dark:hover:bg-white/10'}
          `}
        >
          <Swords size={16} /> {t('nav.dojo')}
        </button>
      </div>

      {/* Module List */}
      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
        {modules.map(module => (
          <div key={module.id}>
            <button
              onClick={() => toggleModule(module.id)}
              className="w-full flex items-center justify-between py-2 group"
            >
              <span className="font-bold font-sans text-ink-black dark:text-ink-dark-text group-hover:text-ink-blue transition-colors">{module.title}</span>
              {expandedModules.includes(module.id)
                ? <ChevronDown size={16} className="text-ink-black/40 dark:text-ink-dark-text/40" />
                : <ChevronRight size={16} className="text-ink-black/40 dark:text-ink-dark-text/40" />
              }
            </button>

            <AnimatePresence>
              {expandedModules.includes(module.id) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1 mt-1 pl-2 border-l-2 border-ink-gray dark:border-ink-dark-border">
                    {module.lessons.map(lesson => {
                      const isActive = currentLessonId === lesson.id && currentView === 'lesson';
                      const isCompleted = completedLessons.includes(lesson.id);

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => {
                            setCurrentLesson(module.id, lesson.id);
                            setView('lesson');
                          }}
                          className={`w-full text-left px-3 py-2 text-sm font-sans rounded-md flex items-center gap-3 transition-all
                            ${isActive
                              ? 'bg-ink-black/5 dark:bg-white/10 text-ink-black dark:text-white font-medium'
                              : 'text-ink-black/60 dark:text-white/60 hover:text-ink-black dark:hover:text-white hover:bg-ink-gray/30 dark:hover:bg-white/5'}
                          `}
                        >
                          {isCompleted ? (
                            <CheckCircle2 size={14} className="text-ink-red shrink-0" />
                          ) : (
                            <Circle size={14} className={`shrink-0 ${isActive ? 'text-ink-black dark:text-white' : 'text-ink-gray dark:text-ink-dark-border'}`} />
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>

      {/* Footer / Progress */}
      <div className="p-6 border-t border-ink-gray dark:border-ink-dark-border bg-ink-bg/50 dark:bg-ink-dark-bg/30">
        <div className="flex justify-between text-xs font-bold text-ink-black/40 dark:text-ink-dark-text/40 mb-3 uppercase tracking-wider">
          <span>{t('nav.total_progress')}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <ProgressBar progress={progress} />
      </div>
    </div>
  );
};
