'use client';

import { useReducedMotion } from 'motion/react';

interface FloatingBalloonProps {
  color?: string;
  delay?: number;
  duration?: number;
  size?: number;
  className?: string;
  swayVariant?: 1 | 2 | 3;
}

const defaultColors = ['#FF3F68', '#FFBA08', '#08BFC1', '#A75CE2'];

export default function FloatingBalloon({
  color,
  delay = 0,
  duration = 5,
  size = 36,
  className = '',
  swayVariant = 1,
}: FloatingBalloonProps) {
  const shouldReduceMotion = useReducedMotion();
  const balloonColor = color || defaultColors[0];
  const animName = shouldReduceMotion ? undefined : `float-balloon-${swayVariant}`;
  const heightRatio = 86 / 44; // Proportional balloon + string viewBox ratio

  return (
    <div
      className={`inline-block select-none pointer-events-none ${className}`}
      style={{
        animationName: animName,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
        transformOrigin: '50% 100%',
        width: size,
        height: size * heightRatio,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 44 86"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-xs"
      >
        {/* Balloon Body: cx=22, cy=22, rx=17, ry=20 (bottom at y=42) */}
        <ellipse cx="22" cy="22" rx="17" ry="20" fill={balloonColor} />

        {/* Glossy Balloon Highlight */}
        <ellipse cx="16" cy="15" rx="5" ry="7" fill="white" opacity="0.35" />

        {/* Balloon Tie Knot seamlessly connecting to bottom of balloon (y=42 to y=46) */}
        <polygon points="19,46 25,46 22,42" fill={balloonColor} />
        <circle cx="22" cy="46" r="1.8" fill={balloonColor} />

        {/* Natural Balloon String attached directly to the knot at (22, 46) */}
        <path
          d="M22,46 C19,56 25,67 20,76 C18,80 23,83 22,86"
          fill="none"
          stroke={balloonColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
    </div>
  );
}
