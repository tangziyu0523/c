import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square } from 'lucide-react';

interface LearningObjectiveProps {
    objectives: string[];
    completedIndices: number[];
    onToggle: (index: number) => void;
}

export const LearningObjective: React.FC<LearningObjectiveProps> = ({
    objectives,
    completedIndices,
    onToggle
}) => {
    return (
        <div className="bg-white/40 border border-ink-black/10 rounded-sm p-4 mb-6">
            <h3 className="font-calligraphy text-xl mb-3 text-ink-black">Learning Goals</h3>
            <div className="space-y-2">
                {objectives.map((obj, index) => {
                    const isCompleted = completedIndices.includes(index);
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3 group cursor-pointer"
                            onClick={() => onToggle(index)}
                        >
                            <div className={`mt-1 transition-colors ${isCompleted ? 'text-ink-red' : 'text-ink-black/30 group-hover:text-ink-black/50'}`}>
                                {isCompleted ? <CheckSquare size={18} /> : <Square size={18} />}
                            </div>
                            <span className={`font-serif leading-relaxed ${isCompleted ? 'line-through text-ink-black/50' : 'text-ink-black'}`}>
                                {obj}
                            </span>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};
