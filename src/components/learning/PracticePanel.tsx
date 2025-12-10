import React, { useState } from 'react';
import { CodeEditor } from './CodeEditor';
import { HintSystem } from './HintSystem';
import { Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export type PracticeMode = 'fill-blank' | 'completion' | 'scratch';

interface PracticeLevel {
  mode: PracticeMode;
  label: string;
  starterCode: string;
  solution: string;
  hints: string[];
}

interface PracticePanelProps {
  levels: PracticeLevel[];
  onComplete?: () => void;
}

export const PracticePanel: React.FC<PracticePanelProps> = ({ levels, onComplete }) => {
  const [activeTab, setActiveTab] = useState<PracticeMode>('fill-blank');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const currentLevel = levels.find(l => l.mode === activeTab) || levels[0];

  // Initialize code when tab changes
  React.useEffect(() => {
    setCode(currentLevel.starterCode);
    setOutput(null);
    setStatus('idle');
  }, [activeTab, currentLevel]);

  const handleRun = (currentCode: string) => {
    // SIMULATED COMPILATION/EXECUTION
    // In a real app, this would send code to a backend or WASM runner

    setOutput('Compiling...\nRunning...\n');

    setTimeout(() => {
      // Very basic validation: check if solution string is roughly contained
      // This is a placeholder for real AST-based or output-based verification
      const normalizedCode = currentCode.replace(/\s+/g, ' ').trim();
      const normalizedSolution = currentLevel.solution.replace(/\s+/g, ' ').trim();

      // Simple heuristic for demo purposes
      // If code contains key parts of the solution
      const isCorrect = normalizedCode.includes(normalizedSolution) ||
        (normalizedSolution.length < 20 && normalizedCode === normalizedSolution);

      if (isCorrect) {
        setOutput(prev => (prev || '') + 'Program exited with code 0.\n\nOutput:\nSuccess!');
        setStatus('success');
        onComplete?.();
      } else {
        setOutput(prev => (prev || '') + 'Program exited with code 1.\n\nError: Output does not match expected result.');
        setStatus('error');
      }
    }, 800);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Tabs */}
      <div className="flex border-b border-ink-black/10">
        {levels.map((level) => (
          <button
            key={level.mode}
            onClick={() => setActiveTab(level.mode)}
            className={`
              px-4 py-2 font-serif text-sm transition-all relative
              ${activeTab === level.mode
                ? 'text-ink-red font-bold'
                : 'text-ink-black/60 hover:text-ink-black/80 hover:bg-ink-black/5'
              }
            `}
          >
            {level.label}
            {activeTab === level.mode && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-ink-red"
              />
            )}
          </button>
        ))}
      </div>

      {/* Editor & Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-[400px]">
        {/* Left: Editor */}
        <div className="flex flex-col">
          <CodeEditor
            initialCode={code}
            onChange={setCode}
            onRun={handleRun}
            onReset={() => setCode(currentLevel.starterCode)}
          />
          <HintSystem hints={currentLevel.hints} />
        </div>

        {/* Right: Output & Feedback */}
        <div className="flex flex-col gap-4">
          <div className="bg-ink-black text-white/90 p-4 font-mono text-sm rounded-sm flex-1 overflow-auto shadow-inner min-h-[200px]">
            <div className="opacity-50 mb-2 border-b border-white/10 pb-1">Console Output</div>
            <pre className="whitespace-pre-wrap font-inherit">{output || 'Waiting for execution...'}</pre>
          </div>

          <AnimatePresence>
            {status !== 'idle' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-sm border-l-4 flex items-start gap-3 shadow-sm ${status === 'success'
                  ? 'bg-green-50 border-green-500 text-green-800'
                  : 'bg-red-50 border-red-500 text-red-800'
                  }`}
              >
                {status === 'success' ? <Check className="shrink-0" /> : <AlertCircle className="shrink-0" />}
                <div>
                  <h4 className="font-bold font-serif mb-1">{status === 'success' ? 'Great Job!' : 'Keep Trying'}</h4>
                  <p className="text-sm">
                    {status === 'success'
                      ? "You've mastered this step. The mascot is celebrating!"
                      : "Something isn't quite right. Check the hints or review the concept."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
