'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface AnimatedSchoolBusProps {
  className?: string;
  width?: number;
  entrance?: boolean;
  driveAcross?: boolean;
}

export default function AnimatedSchoolBus({
  className = '',
  width = 180,
  entrance = true,
  driveAcross = false,
}: AnimatedSchoolBusProps) {
  const shouldReduceMotion = useReducedMotion();
  const height = width * 0.58;
  const isEntering = (entrance || driveAcross) && !shouldReduceMotion;

  return (
    <motion.div
      initial={isEntering ? { x: -240, opacity: 0 } : { opacity: 0, scale: 0.95 }}
      animate={
        isEntering
          ? {
              x: 0,
              opacity: 1,
            }
          : { opacity: 1, scale: 1 }
      }
      transition={{
        x: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.5 },
      }}
      className={`relative inline-block select-none pointer-events-auto cursor-pointer group ${className}`}
      style={{ width, height }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              scale: 1.04,
              y: -4,
              transition: { type: 'spring', stiffness: 350, damping: 18 },
            }
      }
      whileTap={{ scale: 0.96 }}
      aria-label="EduNova School Bus"
    >
      {/* Soft Ground Shadow tracking bus arrival */}
      <motion.div
        initial={isEntering ? { scaleX: 0.4, opacity: 0 } : { scaleX: 1, opacity: 0.2 }}
        animate={{ scaleX: 1, opacity: 0.22 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -bottom-1 left-2 right-2 h-3 rounded-full bg-[#07194F]/20 blur-[3px] pointer-events-none"
      />

      {/* Playful Floating Sparkles above Bus Hood */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [0.8, 1.15, 0.8],
                opacity: [0.4, 0.95, 0.4],
                rotate: [0, 15, 0],
              }
        }
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 right-4 text-[#FFBA08] pointer-events-none drop-shadow-xs"
      >
        <Sparkles size={14} />
      </motion.div>

      {/* Main Bus Chassis with gentle deceleration bounce & stationary idle hum */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -1.8, 0],
              }
        }
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.85,
        }}
        className="w-full h-full"
      >
        <svg
          viewBox="0 0 160 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm overflow-visible"
        >
          {/* Bus Main Body */}
          <rect x="15" y="18" width="130" height="48" rx="10" fill="#FFBA08" />
          <path d="M125 18 H142 C146 18 150 22 150 26 V66 H125 V18 Z" fill="#FFBA08" />

          {/* Bus Hood */}
          <path d="M140 38 H152 C155 38 157 40 157 43 V64 C157 65 156 66 155 66 H140 V38 Z" fill="#FFBA08" />
          <rect x="153" y="48" width="4" height="8" rx="2" fill="#FF3F68" />

          {/* School Name Label on Side */}
          <rect x="36" y="20" width="70" height="3" rx="1.5" fill="#D99B00" opacity="0.6" />

          {/* Brand Stripes */}
          <rect x="15" y="44" width="138" height="6" fill="#07194F" />
          <rect x="15" y="52" width="138" height="3" fill="#FF3F68" />

          {/* Windows */}
          <rect x="25" y="24" width="18" height="16" rx="3" fill="#DDF3F1" />
          <rect x="48" y="24" width="18" height="16" rx="3" fill="#DDF3F1" />
          <rect x="71" y="24" width="18" height="16" rx="3" fill="#DDF3F1" />
          <rect x="94" y="24" width="18" height="16" rx="3" fill="#DDF3F1" />
          
          {/* Front Windshield */}
          <path d="M118 24 H138 C141 24 144 26 144 29 V38 H118 V24 Z" fill="#DDF3F1" />

          {/* Window Glass Reflection Highlights */}
          <line x1="28" y1="26" x2="38" y2="36" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <line x1="51" y1="26" x2="61" y2="36" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <line x1="74" y1="26" x2="84" y2="36" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <line x1="97" y1="26" x2="107" y2="36" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />

          {/* Smiling Kid 1 - Pink Hat */}
          <circle cx="34" cy="32" r="5.5" fill="#FFE0B2" />
          <path d="M28.5 30 C28.5 26 39.5 26 39.5 30 Z" fill="#FF3F68" />
          <circle cx="32.5" cy="32" r="0.8" fill="#07194F" />
          <circle cx="35.5" cy="32" r="0.8" fill="#07194F" />
          <path d="M32.5 34 Q34 35.5 35.5 34" stroke="#07194F" strokeWidth="0.8" fill="none" strokeLinecap="round" />

          {/* Smiling Kid 2 - Teal Waving Hand */}
          <circle cx="57" cy="32" r="5.5" fill="#FFE0B2" />
          <path d="M51.5 30 C51.5 26 62.5 26 62.5 30 Z" fill="#08BFC1" />
          <circle cx="55.5" cy="32" r="0.8" fill="#07194F" />
          <circle cx="58.5" cy="32" r="0.8" fill="#07194F" />
          <path d="M55.5 34 Q57 35.5 58.5 34" stroke="#07194F" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          {/* Tiny waving hand */}
          <motion.path
            d="M62.5 33 Q65.5 30 65 27"
            stroke="#FFE0B2"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={shouldReduceMotion ? undefined : { rotate: [0, 15, -10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '62px 33px' }}
          />

          {/* Smiling Kid 3 - Purple Cap */}
          <circle cx="80" cy="32" r="5.5" fill="#FFE0B2" />
          <path d="M74.5 30 C74.5 26 85.5 26 85.5 30 Z" fill="#A75CE2" />
          <circle cx="78.5" cy="32" r="0.8" fill="#07194F" />
          <circle cx="81.5" cy="32" r="0.8" fill="#07194F" />
          <path d="M78.5 34 Q80 35.5 81.5 34" stroke="#07194F" strokeWidth="0.8" fill="none" strokeLinecap="round" />

          {/* Friendly Bus Driver in Front Window */}
          <circle cx="103" cy="32" r="5.5" fill="#FFE0B2" />
          <path d="M97.5 29 C97.5 25 108.5 25 108.5 29 Z" fill="#07194F" />
          <circle cx="104.5" cy="32" r="0.8" fill="#07194F" />
          <path d="M103 34 Q104.5 35.5 106 34" stroke="#07194F" strokeWidth="0.8" fill="none" strokeLinecap="round" />

          {/* Wheels - rotate realistically during entrance and on hover */}
          <g>
            {/* Back Wheel Tire */}
            <circle cx="42" cy="66" r="13" fill="#07194F" />
            {/* Back Wheel Rim with Spokes */}
            <motion.g
              animate={isEntering ? { rotate: [0, 720] } : undefined}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '42px 66px' }}
            >
              <circle cx="42" cy="66" r="7.5" fill="white" />
              <line x1="35" y1="66" x2="49" y2="66" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="42" y1="59" x2="42" y2="73" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="42" cy="66" r="3.2" fill="#FF3F68" />
            </motion.g>

            {/* Front Wheel Tire */}
            <circle cx="124" cy="66" r="13" fill="#07194F" />
            {/* Front Wheel Rim with Spokes */}
            <motion.g
              animate={isEntering ? { rotate: [0, 720] } : undefined}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '124px 66px' }}
            >
              <circle cx="124" cy="66" r="7.5" fill="white" />
              <line x1="117" y1="66" x2="131" y2="66" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="124" y1="59" x2="124" y2="73" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="124" cy="66" r="3.2" fill="#FF3F68" />
            </motion.g>
          </g>

          {/* Soft Exhaust Puffs */}
          <motion.circle
            cx="8"
            cy="60"
            r="4"
            fill="#DDF3F1"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [0.5, 1.2, 0.5], opacity: [0.3, 0.75, 0.3], x: [-1, -6, -1] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="4"
            cy="52"
            r="3"
            fill="#DDF3F1"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [0.4, 1.1, 0.4], opacity: [0.2, 0.65, 0.2], x: [0, -5, 0] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
