import React from 'react';

interface CalligraphyHeaderProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4;
  className?: string;
}

export const CalligraphyHeader: React.FC<CalligraphyHeaderProps> = ({ 
  children, 
  level = 1,
  className = '' 
}) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  
  const sizeClasses = {
    1: 'text-4xl md:text-5xl',
    2: 'text-3xl md:text-4xl',
    3: 'text-2xl md:text-3xl',
    4: 'text-xl md:text-2xl',
  };

  return (
    <Tag className={`font-calligraphy text-ink-black mb-4 ${sizeClasses[level]} ${className}`}>
      {children}
    </Tag>
  );
};
