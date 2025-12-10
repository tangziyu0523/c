import React from 'react';
import { motion } from 'framer-motion';

interface PointerArrowProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color?: string;
  dashed?: boolean;
}

export const PointerArrow: React.FC<PointerArrowProps> = ({
  startX,
  startY,
  endX,
  endY,
  color = '#2C2C2C', // ink-black
  dashed = false,
}) => {
  // Calculate control points for a Bezier curve
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2 - 40; // Curve upwards

  const path = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;

  return (
    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible">
      <defs>
        <marker
          id={`arrowhead-${color}`}
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill={color} />
        </marker>
      </defs>
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashed ? "5,5" : "none"}
        markerEnd={`url(#arrowhead-${color})`}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
      {/* Ink blot at start */}
      <circle cx={startX} cy={startY} r="3" fill={color} />
    </svg>
  );
};
