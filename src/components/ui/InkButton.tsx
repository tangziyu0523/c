import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface InkButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
}

export const InkButton: React.FC<InkButtonProps> = ({
  children,
  variant = 'primary',
  icon,
  className = '',
  ...props
}) => {
  const baseStyles = "px-6 py-2 font-serif text-lg transition-all duration-300 flex items-center gap-2 rounded-sm border-2";

  const variants = {
    primary: "bg-ink-red text-white border-ink-red hover:bg-red-700 hover:border-red-700 shadow-sm",
    secondary: "bg-ink-black text-white border-ink-black hover:bg-gray-800 hover:border-gray-800",
    outline: "bg-transparent text-ink-black border-ink-black hover:bg-ink-black/5",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </motion.button>
  );
};
