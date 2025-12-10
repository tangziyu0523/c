import { useState, useEffect, useMemo } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Sidebar } from '@/components/layout/Sidebar';
import { InkCard } from '@/components/ui/InkCard';
import { CalligraphyHeader } from '@/components/ui/CalligraphyHeader';
import { InkButton } from '@/components/ui/InkButton';
import { PracticePanel } from '@/components/learning/PracticePanel';
import { LearningObjective } from '@/components/learning/LearningObjective';
import { LinkedListVisualizer } from '@/components/visualization/LinkedListVisualizer';
import { MemoryBlock } from '@/components/visualization/MemoryBlock';
import { useAppStore } from '@/store';
import { lessonsData } from '@/data/lessons';
import { challenges } from '@/data/challenges';
import { ChallengeList } from '@/components/challenges/ChallengeList';
import { ChallengeWorkspace } from '@/components/challenges/ChallengeWorkspace';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { findNextLesson, findPrevLesson } from '@/utils/navigation';
import { useTranslation } from '@/i18n/translations';

function App() {
  const { currentLessonId, markLessonComplete, currentView, setCurrentLesson, language } = useAppStore();
  const currentLesson = lessonsData[currentLessonId];
  const t = useTranslation(language);

  const [completedObjectives, setCompletedObjectives] = useState<number[]>([]);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);

  // Reset local state when lesson changes
  useEffect(() => {
    if (currentView === 'lesson') {
      setCompletedObjectives([]);
    } else {
      setSelectedChallengeId(null);
    }
  }, [currentLessonId, currentView]);

  const handleObjectiveToggle = (index: number) => {
    setCompletedObjectives(prev => {
      if (prev.includes(index)) return prev.filter(i => i !== index);
      return [...prev, index];
    });
  };

  const handlePracticeComplete = () => {
    markLessonComplete(currentLessonId);
  };

  // Navigation Handlers
  const handlePrevLesson = () => {
    const prev = findPrevLesson(currentLessonId);
    if (prev) {
      if (lessonsData[prev.lessonId]) {
        setCurrentLesson(prev.moduleId, prev.lessonId);
      } else {
        alert(t('error.lesson_load_failed') || "Content load failed");
      }
    }
  };

  const handleNextLesson = () => {
    const next = findNextLesson(currentLessonId);
    if (next) {
      if (lessonsData[next.lessonId]) {
        setCurrentLesson(next.moduleId, next.lessonId);
      } else {
        alert(t('error.lesson_load_failed') || "Content load failed");
      }
    }
  };

  const prevLessonInfo = findPrevLesson(currentLessonId);
  const nextLessonInfo = findNextLesson(currentLessonId);

  // --------------------------------------------------------------------------
  // VIEW: CHALLENGE DOJO
  // --------------------------------------------------------------------------
  if (currentView === 'challenge') {
    if (selectedChallengeId) {
      const challenge = challenges.find(c => c.id === selectedChallengeId);
      if (challenge) {
        return (
          <AppShell sidebar={<Sidebar />}>
            <ChallengeWorkspace
              challenge={challenge}
              onBack={() => setSelectedChallengeId(null)}
            />
          </AppShell>
        );
      }
    }

    return (
      <AppShell sidebar={<Sidebar />}>
        <ChallengeList onSelectChallenge={setSelectedChallengeId} />
      </AppShell>
    );
  }

  // --------------------------------------------------------------------------
  // VIEW: LESSON CURRICULUM
  // --------------------------------------------------------------------------
  if (!currentLesson) {
    return (
      <AppShell sidebar={<Sidebar />}>
        <div className="flex flex-col items-center justify-center h-full text-center">
          <CalligraphyHeader level={2}>{t('lesson.select')}</CalligraphyHeader>
          <p className="text-ink-black/60 dark:text-ink-dark-text/60">{t('lesson.select_desc')}</p>
        </div>
      </AppShell>
    );
  }

  // Prepare localized practice levels
  const localizedPracticeLevels = useMemo(() => currentLesson.practiceLevels.map(level => ({
    ...level,
    label: level.label[language],
    hints: level.hints[language]
  })), [currentLesson.practiceLevels, language]);

  return (
    <AppShell sidebar={<Sidebar />}>
      <div className="w-full mx-auto pb-20">
        {/* Header Section */}
        <header className="mb-6 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-sm text-ink-black/40 dark:text-ink-dark-text/40 mb-2 font-sans font-medium uppercase tracking-wider">
              <span>{t('lesson.module')}: {currentLesson.moduleId}</span>
              <ChevronRight size={14} />
              <span>{t('lesson.lesson')} {currentLesson.id}</span>
            </div>
            <CalligraphyHeader level={1} className="!mb-2 dark:text-white">{currentLesson.title[language]}</CalligraphyHeader>
          </div>
        </header>

        {/* Flex Layout: Left (Concept) - Right (Editor) */}
        <div className="flex flex-col xl:flex-row gap-8">

          {/* Left Column: Content & Visualization */}
          <div className="w-full xl:w-[450px] shrink-0 space-y-8">
            {/* Objectives */}
            <LearningObjective
              objectives={currentLesson.objectives[language]}
              completedIndices={completedObjectives}
              onToggle={handleObjectiveToggle}
            />

            {/* Explanation Card */}
            <InkCard>
              <CalligraphyHeader level={3}>{t('lesson.concept')}</CalligraphyHeader>
              <div className="prose prose-stone dark:prose-invert prose-p:font-sans prose-headings:font-calligraphy max-w-none">
                <p className="font-sans italic text-lg mb-4 text-ink-black/70 dark:text-ink-dark-text/70 border-l-4 border-ink-red pl-4">
                  {currentLesson.introduction[language]}
                </p>
                {currentLesson.explanation[language]}
              </div>
            </InkCard>

            {/* Visualizations based on Module */}
            {currentLesson.moduleId === 'structs' && (
              <InkCard>
                <CalligraphyHeader level={3}>{t('lesson.memory_view')}</CalligraphyHeader>
                <div className="flex justify-center py-4">
                  <MemoryBlock
                    address="0x1004"
                    name="Book"
                    fields={[
                      { name: 'title', type: 'char[50]', value: '"C Prog"' },
                      { name: 'pages', type: 'int', value: '350' },
                      { name: 'price', type: 'float', value: '29.99' }
                    ]}
                    highlight={true}
                  />
                </div>
              </InkCard>
            )}

            {currentLesson.moduleId === 'linked-list' && (
              <InkCard>
                <CalligraphyHeader level={3}>{t('lesson.visualizer')}</CalligraphyHeader>
                <LinkedListVisualizer
                  nodes={[
                    { id: 'A010', value: 12, nextId: 'B020' },
                    { id: 'B020', value: 45, nextId: 'C030', highlight: true },
                    { id: 'C030', value: 99, nextId: null }
                  ]}
                />
              </InkCard>
            )}
          </div>

          {/* Right Column: Practice Area */}
          <div className="flex-1 min-w-0 h-[600px] xl:h-auto flex flex-col">
            <InkCard className="flex-1 flex flex-col h-full" noPadding>
              <div className="p-4 md:p-6 border-b border-ink-gray dark:border-ink-dark-border flex items-center justify-between">
                <CalligraphyHeader level={3} className="!mb-0">{t('lesson.code_practice')}</CalligraphyHeader>
                <div className="text-sm text-ink-black/50 dark:text-ink-dark-text/50 font-sans font-medium bg-ink-gray/20 dark:bg-white/10 px-3 py-1 rounded-full">
                  {t('lesson.interactive_sandbox')}
                </div>
              </div>
              <div className="flex-1 min-h-0 p-4 md:p-6 bg-ink-bg/30 dark:bg-ink-dark-bg/30">
                <PracticePanel
                  levels={localizedPracticeLevels}
                  onComplete={handlePracticeComplete}
                />
              </div>
            </InkCard>
          </div>

        </div>

        {/* Navigation Footer */}
        <div className="mt-12 flex justify-between items-center border-t border-ink-gray dark:border-ink-dark-border pt-6">
          <InkButton
            variant="outline"
            icon={<ChevronLeft size={18} />}
            onClick={handlePrevLesson}
            disabled={!prevLessonInfo}
            className={!prevLessonInfo ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {t('nav.prev_lesson')}
          </InkButton>
          <InkButton
            variant="primary"
            onClick={handleNextLesson}
            disabled={!nextLessonInfo}
            className={!nextLessonInfo ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {t('nav.next_lesson')} <ChevronRight size={18} className="ml-2" />
          </InkButton>
        </div>
      </div>
    </AppShell>
  );
}

export default App;
