'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, type Transition } from 'motion/react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

export type BirdDirection = 'left-to-right' | 'right-to-left' | 'hover-drift';
export type BirdCurveProfile = 'gentle' | 'wave' | 'swoop';
export type BirdWingStyle = 'flutter' | 'glide';
export type BirdDutyCycle = '65' | '70' | '75';

export type FlyingBirdsBand =
  | 'hero'
  | 'hero-welcome'
  | 'welcome-approach'
  | 'approach-programs'
  | 'programs-journey'
  | 'journey-why'
  | 'why-environment'
  | 'environment-cta'
  | 'cta-contact'
  | 'contact-footer';

export interface FlyingBirdProps {
  initialX?: string | number;
  initialY?: string | number;
  bodyColor?: string;
  wingColor?: string;
  size?: number;
  duration?: number;
  delay?: number;
  direction?: BirdDirection;
  className?: string;
  top?: string | number;
  bottom?: string | number;
  curveProfile?: BirdCurveProfile;
  curveDuration?: number;
  wingStyle?: BirdWingStyle;
  wingDuration?: number;
  dutyCycle?: BirdDutyCycle;
  interactive?: boolean;
  playState?: 'running' | 'paused';
}

interface BirdSvgProps {
  bodyColor: string;
  wingColor: string;
  wingStyle: BirdWingStyle;
  wingDuration: number;
  playState: 'running' | 'paused';
  reducedMotion: boolean;
  flipped?: boolean;
}

function BirdIllustration({
  bodyColor,
  wingColor,
  wingStyle,
  wingDuration,
  playState,
  reducedMotion,
  flipped = false,
}: BirdSvgProps) {
  const frontWingKeyframes = wingStyle === 'glide' ? 'bird-wing-glide' : 'bird-wing-flutter';
  const backWingKeyframes = wingStyle === 'glide' ? 'bird-wing-back-glide' : 'bird-wing-back-flutter';

  return (
    <div
      className="w-full h-full"
      style={flipped ? { transform: 'scaleX(-1)' } : undefined}
    >
      <svg viewBox="0 0 60 48" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        {/* Far / Back Wing for depth */}
        <g
          className="bird-wing-back"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: backWingKeyframes,
                  animationDuration: `${wingDuration}s`,
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          <path
            d="M25,21 C23,10 34,8 37,17 C38,22 33,24 27,23 Z"
            fill={wingColor}
            opacity={0.78}
          />
        </g>

        {/* Tail feathers with subtle motion */}
        <g
          className="bird-tail-motion"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'bird-tail-wag',
                  animationDuration: `${Math.max(0.55, wingDuration * 0.7)}s`,
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          <path d="M10,26 L0,20 Q4,26 0,32 Z" fill={wingColor} />
          <path d="M8,27 L-2,28" stroke={wingColor} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Chubby Bird Body */}
        <ellipse cx="28" cy="27" rx="18" ry="15" fill={bodyColor} />
        {/* Cute belly highlight */}
        <ellipse cx="29" cy="31" rx="12" ry="9" fill="#FFFBE8" opacity={0.65} />

        {/* Beak */}
        <polygon points="44,23 54,26 44,30" fill="#FF5E1E" />

        {/* Big Cartoon Eye */}
        <ellipse cx="37" cy="21" rx="4.5" ry="5.5" fill="#FFFFFF" />
        <ellipse cx="38" cy="21" rx="2.5" ry="3.5" fill="#07194F" />
        <circle cx="39.5" cy="19.5" r="1.2" fill="#FFFFFF" />
        {/* Sweet Rosy Cheek */}
        <ellipse cx="33" cy="28" rx="3.2" ry="2.2" fill="#FF3F68" opacity={0.6} />

        {/* Front Flapping Wing */}
        <g
          className="bird-wing-front"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: frontWingKeyframes,
                  animationDuration: `${wingDuration}s`,
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          <path
            d="M22,25 C26,13 38,15 39,24 C39,32 26,34 20,29 Z"
            fill={wingColor}
          />
          <path
            d="M26,24 Q32,22 35,26"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={0.65}
          />
        </g>

        {/* Cute Little Feet */}
        <line x1="24" y1="40" x2="22" y2="46" stroke="#FF5E1E" strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="46" x2="19" y2="46" stroke="#FF5E1E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="31" y1="40" x2="30" y2="46" stroke="#FF5E1E" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="46" x2="27" y2="46" stroke="#FF5E1E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Reusable cartoon bird supporting both cross-screen GPU-composited flight paths
 * (`left-to-right` / `right-to-left`) and standalone decorative `hover-drift`.
 */
export function CuteBird({
  bodyColor = '#FFBA08',
  wingColor = '#08BFC1',
  size = 38,
  initialX = 0,
  initialY = 0,
  duration = 18,
  delay = 0,
  direction = 'hover-drift',
  className = '',
  top,
  bottom,
  curveProfile = 'gentle',
  curveDuration = 4.4,
  wingStyle = 'flutter',
  wingDuration,
  dutyCycle = '70',
  interactive,
  playState = 'running',
}: FlyingBirdProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [chirping, setChirping] = useState(false);

  const isHoverDrift = direction === 'hover-drift';
  const isInteractive = interactive ?? isHoverDrift;
  const resolvedWingDuration = wingDuration ?? (wingStyle === 'glide' ? 1.85 : 0.44);

  if (!isHoverDrift) {
    if (shouldReduceMotion) {
      return null;
    }

    const flightKeyframe =
      direction === 'right-to-left' ? `bird-fly-rtl-${dutyCycle}` : `bird-fly-ltr-${dutyCycle}`;
    const curveKeyframe = `bird-curve-${curveProfile}`;
    const isFlipped = direction === 'right-to-left';

    return (
      <div
        className={`bird-flight-track bird-responsive-size aspect-[5/4] absolute left-0 pointer-events-none select-none ${className}`}
        style={
          {
            '--bird-size': `${size}px`,
            top,
            bottom,
            animationName: flightKeyframe,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationFillMode: 'both',
            animationPlayState: playState,
            willChange: playState === 'running' ? 'transform, opacity' : 'auto',
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        <div
          className="bird-curve-motion w-full h-full"
          style={{
            animationName: curveKeyframe,
            animationDuration: `${curveDuration}s`,
            animationDelay: `${delay * 0.5}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationPlayState: playState,
          }}
        >
          <BirdIllustration
            bodyColor={bodyColor}
            wingColor={wingColor}
            wingStyle={wingStyle}
            wingDuration={resolvedWingDuration}
            playState={playState}
            reducedMotion={shouldReduceMotion}
            flipped={isFlipped}
          />
        </div>
      </div>
    );
  }

  // Standalone hover-drift mode (used on inner pages & calm reduced-motion hero)
  const transitionConfig: Transition = {
    duration,
    repeat: Infinity,
    ease: 'easeInOut',
    delay,
  };

  return (
    <motion.div
      initial={{ x: initialX, y: initialY }}
      animate={
        shouldReduceMotion
          ? { x: initialX, y: initialY, rotate: 0 }
          : {
              x: [0, 45, -20, 30, 0],
              y: [0, -18, 8, -24, 0],
              rotate: [0, 5, -4, 6, 0],
            }
      }
      transition={shouldReduceMotion ? { duration: 0 } : transitionConfig}
      whileHover={isInteractive && !shouldReduceMotion ? { scale: 1.2, rotate: 8 } : undefined}
      whileTap={isInteractive && !shouldReduceMotion ? { scale: 0.92, y: -12 } : undefined}
      onClick={
        isInteractive
          ? () => {
              setChirping(true);
              setTimeout(() => setChirping(false), 2000);
            }
          : undefined
      }
      className={`absolute select-none ${
        isInteractive ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
      } ${className}`}
      style={{ width: size, height: size * 0.8 }}
      aria-label={isInteractive ? 'Happy little cartoon bird' : undefined}
    >
      <div className="relative w-full h-full">
        <AnimatePresence>
          {isInteractive && chirping && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: -22 }}
              exit={{ opacity: 0, scale: 0.6, y: -30 }}
              className="absolute -top-6 -right-2 bg-white px-2 py-0.5 rounded-full shadow-xs text-[10px] font-bold text-[#FF3F68] border border-[#FFBA08]/50 flex items-center gap-1 z-30 pointer-events-none whitespace-nowrap"
            >
              <span>🎶 Tweet!</span>
            </motion.div>
          )}
        </AnimatePresence>

        <BirdIllustration
          bodyColor={bodyColor}
          wingColor={wingColor}
          wingStyle={wingStyle}
          wingDuration={chirping ? 0.16 : resolvedWingDuration}
          playState={playState}
          reducedMotion={shouldReduceMotion}
        />
      </div>
    </motion.div>
  );
}

interface CorridorBirdSpec {
  id: string;
  bodyColor: string;
  wingColor: string;
  size: number;
  direction: 'left-to-right' | 'right-to-left';
  top?: string;
  bottom?: string;
  duration: number;
  delay: number;
  dutyCycle: BirdDutyCycle;
  curveProfile: BirdCurveProfile;
  curveDuration: number;
  wingStyle: BirdWingStyle;
  wingDuration: number;
  responsiveClass?: string;
}

const BAND_CONFIGS: Record<FlyingBirdsBand, CorridorBirdSpec[]> = {
  hero: [
    {
      id: 'hero-sunny',
      bodyColor: '#FFBA08',
      wingColor: '#08BFC1',
      size: 42,
      direction: 'left-to-right',
      top: '10px',
      duration: 20,
      delay: -4,
      dutyCycle: '75',
      curveProfile: 'gentle',
      curveDuration: 4.8,
      wingStyle: 'glide',
      wingDuration: 1.9,
    },
    {
      id: 'hero-teal',
      bodyColor: '#08BFC1',
      wingColor: '#FF3F68',
      size: 34,
      direction: 'right-to-left',
      top: '36px',
      duration: 24,
      delay: 2.5,
      dutyCycle: '65',
      curveProfile: 'wave',
      curveDuration: 3.9,
      wingStyle: 'flutter',
      wingDuration: 0.44,
      responsiveClass: 'hidden sm:block',
    },
    {
      id: 'hero-coral',
      bodyColor: '#FF3F68',
      wingColor: '#FFBA08',
      size: 31,
      direction: 'left-to-right',
      bottom: '16px',
      duration: 18,
      delay: 5.5,
      dutyCycle: '70',
      curveProfile: 'swoop',
      curveDuration: 5.2,
      wingStyle: 'flutter',
      wingDuration: 0.4,
    },
  ],
  'hero-welcome': [
    {
      id: 'hw-purple',
      bodyColor: '#A75CE2',
      wingColor: '#FFBA08',
      size: 38,
      direction: 'right-to-left',
      top: '28%',
      duration: 22,
      delay: -2,
      dutyCycle: '70',
      curveProfile: 'swoop',
      curveDuration: 5.4,
      wingStyle: 'glide',
      wingDuration: 1.85,
    },
    {
      id: 'hw-yellow',
      bodyColor: '#FFBA08',
      wingColor: '#FF3F68',
      size: 30,
      direction: 'left-to-right',
      top: '56%',
      duration: 25,
      delay: 6,
      dutyCycle: '65',
      curveProfile: 'wave',
      curveDuration: 3.8,
      wingStyle: 'flutter',
      wingDuration: 0.42,
      responsiveClass: 'hidden md:block',
    },
  ],
  'welcome-approach': [
    {
      id: 'wa-teal',
      bodyColor: '#08BFC1',
      wingColor: '#FFBA08',
      size: 36,
      direction: 'left-to-right',
      top: '32%',
      duration: 21,
      delay: 1,
      dutyCycle: '75',
      curveProfile: 'gentle',
      curveDuration: 4.6,
      wingStyle: 'glide',
      wingDuration: 1.95,
    },
    {
      id: 'wa-coral',
      bodyColor: '#FF3F68',
      wingColor: '#A75CE2',
      size: 28,
      direction: 'right-to-left',
      top: '60%',
      duration: 19,
      delay: 8,
      dutyCycle: '65',
      curveProfile: 'wave',
      curveDuration: 3.7,
      wingStyle: 'flutter',
      wingDuration: 0.4,
      responsiveClass: 'hidden sm:block',
    },
  ],
  'approach-programs': [
    {
      id: 'ap-yellow',
      bodyColor: '#FFBA08',
      wingColor: '#08BFC1',
      size: 40,
      direction: 'right-to-left',
      top: '38%',
      duration: 23,
      delay: -5.5,
      dutyCycle: '70',
      curveProfile: 'swoop',
      curveDuration: 5.3,
      wingStyle: 'glide',
      wingDuration: 2.0,
    },
  ],
  'programs-journey': [
    {
      id: 'pj-coral',
      bodyColor: '#FF3F68',
      wingColor: '#FFBA08',
      size: 34,
      direction: 'left-to-right',
      top: '30%',
      duration: 19,
      delay: 2,
      dutyCycle: '75',
      curveProfile: 'wave',
      curveDuration: 4.1,
      wingStyle: 'flutter',
      wingDuration: 0.45,
    },
    {
      id: 'pj-purple',
      bodyColor: '#A75CE2',
      wingColor: '#08BFC1',
      size: 38,
      direction: 'right-to-left',
      top: '58%',
      duration: 26,
      delay: 9,
      dutyCycle: '65',
      curveProfile: 'gentle',
      curveDuration: 4.9,
      wingStyle: 'glide',
      wingDuration: 1.85,
      responsiveClass: 'hidden md:block',
    },
  ],
  'journey-why': [
    {
      id: 'jw-teal',
      bodyColor: '#08BFC1',
      wingColor: '#FF3F68',
      size: 35,
      direction: 'right-to-left',
      top: '40%',
      duration: 20,
      delay: -3,
      dutyCycle: '75',
      curveProfile: 'gentle',
      curveDuration: 4.4,
      wingStyle: 'flutter',
      wingDuration: 0.46,
    },
  ],
  'why-environment': [
    {
      id: 'we-yellow',
      bodyColor: '#FFBA08',
      wingColor: '#A75CE2',
      size: 40,
      direction: 'left-to-right',
      top: '32%',
      duration: 24,
      delay: 3.5,
      dutyCycle: '70',
      curveProfile: 'swoop',
      curveDuration: 5.5,
      wingStyle: 'glide',
      wingDuration: 1.95,
    },
    {
      id: 'we-teal',
      bodyColor: '#08BFC1',
      wingColor: '#FFBA08',
      size: 29,
      direction: 'right-to-left',
      top: '62%',
      duration: 18,
      delay: 10,
      dutyCycle: '65',
      curveProfile: 'wave',
      curveDuration: 3.8,
      wingStyle: 'flutter',
      wingDuration: 0.41,
      responsiveClass: 'hidden sm:block',
    },
  ],
  'environment-cta': [
    {
      id: 'ec-yellow',
      bodyColor: '#FFBA08',
      wingColor: '#FF3F68',
      size: 38,
      direction: 'right-to-left',
      top: '38%',
      duration: 21,
      delay: -4,
      dutyCycle: '75',
      curveProfile: 'gentle',
      curveDuration: 4.7,
      wingStyle: 'glide',
      wingDuration: 1.85,
    },
  ],
  'cta-contact': [
    {
      id: 'cc-teal',
      bodyColor: '#08BFC1',
      wingColor: '#FFBA08',
      size: 36,
      direction: 'left-to-right',
      top: '32%',
      duration: 22,
      delay: 1.5,
      dutyCycle: '70',
      curveProfile: 'wave',
      curveDuration: 4.2,
      wingStyle: 'glide',
      wingDuration: 1.9,
    },
    {
      id: 'cc-coral',
      bodyColor: '#FF3F68',
      wingColor: '#FFBA08',
      size: 30,
      direction: 'right-to-left',
      top: '60%',
      duration: 19,
      delay: 7.5,
      dutyCycle: '65',
      curveProfile: 'swoop',
      curveDuration: 5.1,
      wingStyle: 'flutter',
      wingDuration: 0.43,
      responsiveClass: 'hidden sm:block',
    },
  ],
  'contact-footer': [
    {
      id: 'cf-purple',
      bodyColor: '#A75CE2',
      wingColor: '#FFBA08',
      size: 34,
      direction: 'left-to-right',
      top: '38%',
      duration: 23,
      delay: -5,
      dutyCycle: '70',
      curveProfile: 'gentle',
      curveDuration: 4.8,
      wingStyle: 'glide',
      wingDuration: 1.9,
    },
  ],
};

interface FlyingBirdsProps {
  band?: FlyingBirdsBand;
  className?: string;
}

export default function FlyingBirds({ band = 'hero', className = '' }: FlyingBirdsProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined' || shouldReduceMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsNearViewport(entry.isIntersecting);
        }
      },
      { rootMargin: '350px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const birds = BAND_CONFIGS[band];
  const playState = isNearViewport ? 'running' : 'paused';

  if (shouldReduceMotion) {
    if (band !== 'hero') {
      return null;
    }

    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-x-clip z-[5] ${className}`}
        aria-hidden="true"
      >
        <CuteBird
          bodyColor="#FFBA08"
          wingColor="#08BFC1"
          size={40}
          interactive={false}
          className="top-[3%] left-[44%]"
        />
        <CuteBird
          bodyColor="#08BFC1"
          wingColor="#FF3F68"
          size={32}
          interactive={false}
          className="hidden sm:block bottom-[5%] left-[12%]"
        />
      </div>
    );
  }

  const birdNodes = birds.map((bird) => (
    <CuteBird
      key={bird.id}
      bodyColor={bird.bodyColor}
      wingColor={bird.wingColor}
      size={bird.size}
      direction={bird.direction}
      top={bird.top}
      bottom={bird.bottom}
      duration={bird.duration}
      delay={bird.delay}
      dutyCycle={bird.dutyCycle}
      curveProfile={bird.curveProfile}
      curveDuration={bird.curveDuration}
      wingStyle={bird.wingStyle}
      wingDuration={bird.wingDuration}
      interactive={false}
      playState={playState}
      className={bird.responsiveClass}
    />
  ));

  if (band === 'hero') {
    return (
      <div
        ref={containerRef}
        className={`pointer-events-none absolute inset-0 overflow-x-clip z-[5] ${className}`}
        aria-hidden="true"
      >
        {birdNodes}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-0 overflow-visible pointer-events-none z-[5] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute left-0 right-0 -top-20 sm:-top-24 h-40 sm:h-48 overflow-x-clip">
        {birdNodes}
      </div>
    </div>
  );
}
