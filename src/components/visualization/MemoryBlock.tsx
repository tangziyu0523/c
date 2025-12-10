import React from 'react';
import { motion } from 'framer-motion';

interface Field {
  name: string;
  type: string;
  value: string;
  color?: string;
}

interface MemoryBlockProps {
  address: string;
  name: string;
  fields: Field[];
  highlight?: boolean;
}

export const MemoryBlock: React.FC<MemoryBlockProps> = ({ 
  address, 
  name, 
  fields,
  highlight = false 
}) => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        relative inline-block bg-white border-2 rounded-sm p-4 shadow-md transition-colors
        ${highlight ? 'border-ink-red ring-2 ring-ink-red/20' : 'border-ink-black'}
      `}
    >
      {/* Address Tag */}
      <div className="absolute -top-3 -right-2 bg-ink-black text-white text-xs px-2 py-0.5 font-mono rounded-sm">
        {address}
      </div>

      {/* Struct Name */}
      <div className="text-center font-serif font-bold text-ink-black mb-2 border-b border-ink-black/10 pb-1">
        struct {name}
      </div>

      {/* Fields */}
      <div className="space-y-1">
        {fields.map((field, index) => (
          <div key={index} className="flex text-sm font-mono border border-ink-black/20 bg-ink-bg/30">
            <div className="w-16 p-1 border-r border-ink-black/20 text-ink-blue text-xs flex items-center">
              {field.type}
            </div>
            <div className="w-20 p-1 border-r border-ink-black/20 font-bold flex items-center">
              {field.name}
            </div>
            <div className="flex-1 p-1 text-ink-red flex items-center justify-end">
              {field.value}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
