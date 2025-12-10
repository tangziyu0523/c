import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NodeData {
  id: string;
  value: number;
  nextId: string | null;
  highlight?: boolean;
}

interface LinkedListVisualizerProps {
  nodes: NodeData[];
}

export const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({ nodes }) => {
  return (
    <div className="relative h-[200px] w-full flex items-center p-8 overflow-x-auto bg-white/40 rounded-sm border border-ink-black/10">
      <div className="flex items-center gap-16 relative">
        <AnimatePresence>
          {nodes.map((node, index) => (
            <React.Fragment key={node.id}>
              {/* Node Box */}
              <motion.div
                layoutId={node.id}
                initial={{ scale: 0, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: -20 }}
                className={`
                  relative w-24 h-24 border-2 rounded-sm flex flex-col shadow-sm z-10 bg-white
                  ${node.highlight ? 'border-ink-red ring-2 ring-ink-red/20' : 'border-ink-black'}
                `}
              >
                {/* Data Part */}
                <div className="flex-1 flex items-center justify-center font-calligraphy text-2xl border-b border-ink-black/20">
                  {node.value}
                </div>
                {/* Next Pointer Part */}
                <div className="h-8 bg-ink-bg/50 text-xs font-mono flex items-center justify-center text-ink-black/60">
                  next: {node.nextId ? `*${node.nextId.slice(0, 4)}` : 'NULL'}
                </div>
                
                {/* Address Label */}
                <div className="absolute -bottom-6 left-0 right-0 text-center text-xs font-mono text-ink-black/40">
                  0x{node.id.slice(0, 4)}
                </div>
              </motion.div>

              {/* Arrow to Next Node */}
              {node.nextId && index < nodes.length - 1 && (
                <div className="absolute left-[calc(6rem_+_4rem)] top-1/2 w-16 h-0.5 bg-ink-black transform -translate-y-1/2 z-0 origin-left">
                  {/* Simple straight arrow for now, replacing SVG complexity for layout stability */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-ink-black transform rotate-45"></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </AnimatePresence>
        
        {/* NULL Terminator */}
        {nodes.length > 0 && !nodes[nodes.length - 1].nextId && (
           <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-ink-black/40 font-mono font-bold"
           >
             NULL
           </motion.div>
        )}
      </div>
    </div>
  );
};
