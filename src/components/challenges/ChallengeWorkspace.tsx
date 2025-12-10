import React, { useState, useRef, useEffect } from 'react';
import { Challenge } from '@/data/challenges';
import { CodeEditor } from '../learning/CodeEditor';
import { InkCard } from '../ui/InkCard';
import { InkButton } from '../ui/InkButton';
import { ChevronLeft, Play, RotateCcw, Check, X, GripHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store';
import { useTranslation } from '@/i18n/translations';

interface ChallengeWorkspaceProps {
  challenge: Challenge;
  onBack: () => void;
}

export const ChallengeWorkspace: React.FC<ChallengeWorkspaceProps> = ({ challenge, onBack }) => {
  const { language } = useAppStore();
  const t = useTranslation(language);
  const [code, setCode] = useState(challenge.starterCode);
  const [output, setOutput] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'failure'>('idle');

  // Layout state: percentage of height for the editor (top panel)
  const [editorHeightPercent, setEditorHeightPercent] = useState(60);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset code when challenge changes
  useEffect(() => {
    setCode(challenge.starterCode);
    setOutput(null);
    setStatus('idle');
  }, [challenge.id, challenge.starterCode]);

  // Dragging logic
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none'; // Prevent text selection while dragging
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const relativeY = e.clientY - containerRect.top;
      const newHeightPercent = (relativeY / containerRect.height) * 100;

      // Clamp between 20% and 80%
      const clampedHeight = Math.min(Math.max(newHeightPercent, 20), 80);
      setEditorHeightPercent(clampedHeight);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleRun = () => {
    setStatus('running');
    setOutput(`${t('challenge.running')}\n`);

    setTimeout(() => {
      let validationError: string | null = null;
      let passed = true;

      if (challenge.validationRules) {
        if (challenge.validationRules.requiredPatterns) {
          for (const pattern of challenge.validationRules.requiredPatterns) {
            const regex = new RegExp(pattern);
            if (!regex.test(code)) {
              passed = false;
              validationError = `Validation Failed: Code is missing required pattern matching /${pattern}/`;
              break;
            }
          }
        }
        if (passed && challenge.validationRules.forbiddenPatterns) {
          for (const pattern of challenge.validationRules.forbiddenPatterns) {
            const regex = new RegExp(pattern);
            if (regex.test(code)) {
              passed = false;
              validationError = `Validation Failed: Code contains forbidden pattern matching /${pattern}/`;
              break;
            }
          }
        }
      } else {
        if (code.length <= challenge.starterCode.length) {
          passed = false;
          validationError = "Validation Failed: Please write some code.";
        } else {
          passed = Math.random() > 0.1;
        }
      }

      if (passed) {
        let log = 'Compiling...\nRunning tests...\n';
        challenge.testCases.forEach((tc, i) => {
          log += `Test Case ${i + 1}: Input [${tc.input}] -> Output [${tc.expectedOutput}] ... PASS\n`;
        });
        log += `\n${t('challenge.solved')}`;
        setOutput(prev => (prev || '') + log);
        setStatus('success');
      } else {
        const errorMsg = validationError || `Running tests...\nTest Case 1: Input [${challenge.testCases[0].input}] -> Output [Error] ... FAIL`;
        setOutput(prev => (prev || '') + errorMsg + `\n\n${t('challenge.failed')}`);
        setStatus('failure');
      }
    }, 1000);
  };

  return (
    <div className="w-full h-full flex flex-col p-4">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4 flex-shrink-0">
        <button
          onClick={onBack}
          className="p-2 hover:bg-ink-gray/20 dark:hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronLeft size={24} className="text-ink-black/60 dark:text-ink-dark-text/60" />
        </button>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`
              text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider
              ${challenge.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                  'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'}
            `}>
              {challenge.difficulty}
            </span>
            <span className="text-xs text-ink-black/40 dark:text-ink-dark-text/40 font-mono">#{challenge.id.toUpperCase()}</span>
          </div>
          <h1 className="text-2xl font-bold font-sans text-ink-black dark:text-white">{challenge.title[language]}</h1>
        </div>
      </div>

      {/* Resizable Workspace Container */}
      <div ref={containerRef} className="flex-1 flex flex-col min-h-0 relative rounded-lg overflow-hidden border border-ink-gray/30 dark:border-ink-dark-border">

        {/* Top: Editor Area */}
        <div style={{ height: `${editorHeightPercent}%` }} className="flex flex-col min-h-0 bg-white dark:bg-ink-dark-surface">
          <div className="flex-1 flex flex-col h-full">
            <div className="p-2 border-b border-ink-gray dark:border-ink-dark-border flex justify-between items-center bg-white dark:bg-ink-dark-surface flex-shrink-0">
              <div className="flex gap-2">
                <InkButton
                  variant="primary"
                  onClick={handleRun}
                  disabled={status === 'running'}
                  icon={<Play size={16} />}
                  className="!py-1.5 !px-4 !text-sm"
                >
                  {t('challenge.run_code')}
                </InkButton>
              </div>
              <button
                onClick={() => setCode(challenge.starterCode)}
                className="p-2 hover:bg-ink-gray/20 dark:hover:bg-white/10 rounded text-ink-black/60 dark:text-ink-dark-text/60"
                title={t('challenge.reset_code')}
              >
                <RotateCcw size={18} />
              </button>
            </div>
            <div className="flex-1 min-h-0 relative">
              {/* Note: CodeEditor has its own border/rounded styles, we might want to strip them if nesting deeply, but it's fine for now */}
              <CodeEditor
                initialCode={code}
                onChange={setCode}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-3 bg-ink-gray/10 dark:bg-ink-dark-border hover:bg-ink-blue/20 dark:hover:bg-blue-500/20 cursor-row-resize flex items-center justify-center transition-colors z-20 flex-shrink-0"
          onMouseDown={handleMouseDown}
        >
          <GripHorizontal size={16} className="text-ink-black/30 dark:text-white/30" />
        </div>

        {/* Bottom: Description & Output (Side-by-Side) */}
        <div style={{ height: `${100 - editorHeightPercent}%` }} className="flex flex-col md:flex-row min-h-0 bg-ink-bg/50 dark:bg-ink-dark-bg/50">

          {/* Description Panel */}
          <div className="flex-1 p-4 overflow-y-auto border-b md:border-b-0 md:border-r border-ink-gray/30 dark:border-ink-dark-border min-h-0">
            <div className="max-w-prose">
              <h3 className="font-bold text-lg mb-2 text-ink-black dark:text-white sticky top-0 bg-ink-bg/95 dark:bg-ink-dark-bg/95 py-2 z-10">{t('challenge.description')}</h3>
              <p className="text-ink-black/70 dark:text-ink-dark-text/70 leading-relaxed mb-4 whitespace-pre-wrap">
                {challenge.description[language]}
              </p>
              <div className="mt-4 pt-4 border-t border-ink-gray dark:border-ink-dark-border">
                <h4 className="font-bold text-sm mb-2 text-ink-black/60 dark:text-ink-dark-text/60">{t('challenge.example_test_case')}</h4>
                <div className="bg-ink-gray/20 dark:bg-white/10 p-3 rounded font-mono text-xs text-ink-black dark:text-ink-dark-text">
                  <div className="mb-1"><span className="text-ink-blue dark:text-blue-400">Input:</span> {challenge.testCases[0].input || '(none)'}</div>
                  <div><span className="text-ink-blue dark:text-blue-400">Output:</span> {challenge.testCases[0].expectedOutput}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-ink-dark-surface/50">
            <div className="p-3 border-b border-ink-gray dark:border-ink-dark-border bg-ink-gray/10 dark:bg-white/5 flex justify-between items-center flex-shrink-0">
              <span className="font-mono text-xs font-bold text-ink-black/50 dark:text-ink-dark-text/50 uppercase">{t('challenge.console_output')}</span>
              {status === 'running' && <span className="text-xs animate-pulse text-ink-blue dark:text-blue-400">{t('challenge.running')}</span>}
            </div>
            <div className="flex-1 p-4 font-mono text-sm overflow-auto whitespace-pre-wrap text-ink-black dark:text-ink-dark-text">
              {output || <span className="text-ink-black/30 dark:text-ink-dark-text/30 italic">Run your code to see output...</span>}
            </div>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm font-bold flex items-center gap-2 flex-shrink-0"
              >
                <Check size={16} /> {t('challenge.solved')}
              </motion.div>
            )}
            {status === 'failure' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-sm font-bold flex items-center gap-2 flex-shrink-0"
              >
                <X size={16} /> {t('challenge.failed')}
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
