import React from 'react';
import { challenges } from '@/data/challenges';
import { InkCard } from '../ui/InkCard';
import { CalligraphyHeader } from '../ui/CalligraphyHeader';
import { Swords, Star, Lock } from 'lucide-react';
import { useAppStore } from '@/store';
import { useTranslation } from '@/i18n/translations';

interface ChallengeListProps {
  onSelectChallenge: (challengeId: string) => void;
}

export const ChallengeList: React.FC<ChallengeListProps> = ({ onSelectChallenge }) => {
  const { language } = useAppStore();
  const t = useTranslation(language);

  // Group challenges by difficulty
  const grouped = {
    easy: challenges.filter(c => c.difficulty === 'easy'),
    medium: challenges.filter(c => c.difficulty === 'medium'),
    hard: challenges.filter(c => c.difficulty === 'hard'),
  };

  const DifficultySection = ({ title, items, color }: { title: string, items: typeof challenges, color: string }) => (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <h3 className={`text-xl font-bold font-sans ${color}`}>{title}</h3>
        <div className="h-px flex-1 bg-ink-gray dark:bg-ink-dark-border"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(challenge => (
          <button
            key={challenge.id}
            onClick={() => onSelectChallenge(challenge.id)}
            className="text-left group"
          >
            <InkCard className="h-full hover:shadow-medium transition-all duration-300 border-l-4 border-l-transparent hover:border-l-ink-black dark:hover:border-l-white group-hover:-translate-y-1">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs text-ink-black/40 dark:text-ink-dark-text/40 bg-ink-gray/20 dark:bg-white/10 px-2 py-0.5 rounded">
                  {challenge.id.toUpperCase()}
                </span>
                {/* Placeholder for completion status */}
                {/* <CheckCircle2 size={16} className="text-ink-green" /> */}
              </div>
              <h4 className="font-bold font-sans text-ink-black dark:text-white mb-1 group-hover:text-ink-blue transition-colors">
                {challenge.title[language]}
              </h4>
              <p className="text-sm text-ink-black/60 dark:text-ink-dark-text/60 line-clamp-2 whitespace-pre-wrap">
                {challenge.description[language]}
              </p>
            </InkCard>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <header className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-ink-red/10 rounded-full mb-4">
          <Swords className="text-ink-red" size={32} />
        </div>
        <CalligraphyHeader level={1} className="mb-2 dark:text-white">{t('challenge.dojo_title')}</CalligraphyHeader>
        <p className="text-ink-black/60 dark:text-ink-dark-text/60 max-w-lg mx-auto">
          {t('challenge.dojo_desc')}
        </p>
      </header>

      <DifficultySection title={t('challenge.apprentice')} items={grouped.easy} color="text-green-600 dark:text-green-400" />
      <DifficultySection title={t('challenge.warrior')} items={grouped.medium} color="text-yellow-600 dark:text-yellow-400" />
      <DifficultySection title={t('challenge.master')} items={grouped.hard} color="text-red-600 dark:text-red-400" />
    </div>
  );
};
