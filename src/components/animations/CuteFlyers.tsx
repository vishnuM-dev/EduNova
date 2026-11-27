'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, type Transition } from 'motion/react';

export type FlyerType =
  | 'bird'
  | 'butterfly'
  | 'bee'
  | 'airplane'
  | 'kite'
  | 'balloon'
  | 'bubbles';

export type FlyerDirection = 'left-to-right' | 'right-to-left' | 'hover-drift';
export type FlyerCurveProfile = 'gentle' | 'wave' | 'swoop';
export type FlyerDutyCycle = '65' | '70' | '75';

export interface BaseFlyerProps {
  type?: FlyerType;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  size?: number;
  initialX?: string | number;
  initialY?: string | number;
  duration?: number;
  delay?: number;
  direction?: FlyerDirection;
  className?: string;
  top?: string | number;
  bottom?: string | number;
  curveProfile?: FlyerCurveProfile;
  curveDuration?: number;
  dutyCycle?: FlyerDutyCycle;
  interactive?: boolean;
  playState?: 'running' | 'paused';
}

interface IllustrationProps {
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  playState: 'running' | 'paused';
  reducedMotion: boolean;
  flipped?: boolean;
  hovered?: boolean;
}

/**
 * 1. Cute Butterfly with 3D Fluttering Wings & Antennae
 */
export function ButterflyIllustration({
  primaryColor = '#FF3F68',
  secondaryColor = '#08BFC1',
  accentColor = '#FFBA08',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
        perspective: 450,
      }}
    >
      <svg viewBox="0 0 58 48" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        {/* Back / Far Wing */}
        <g
          className="butterfly-wing-back"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'butterfly-wing-right',
                  animationDuration: hovered ? '0.14s' : '0.28s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                  transformOrigin: '28px 24px',
                }
          }
        >
          {/* Upper far wing */}
          <path
            d="M30,22 C34,8 48,6 54,16 C58,23 48,28 32,26 Z"
            fill={secondaryColor}
            opacity={0.88}
          />
          {/* Lower far wing */}
          <path
            d="M30,25 C34,31 46,38 48,44 C44,48 34,44 29,32 Z"
            fill={secondaryColor}
            opacity={0.78}
          />
          <circle cx="44" cy="16" r="2.4" fill={accentColor} opacity={0.9} />
          <circle cx="40" cy="38" r="1.8" fill="#FFFFFF" opacity={0.8} />
        </g>

        {/* Slender Body */}
        <ellipse cx="28" cy="26" rx="3.5" ry="12" fill="#07194F" />

        {/* Big Cartoon Eyes & Cheerful Smile */}
        <circle cx="28" cy="16" r="4.2" fill="#07194F" />
        <ellipse cx="27" cy="15.5" rx="1.5" ry="1.8" fill="#FFFFFF" />
        <ellipse cx="29" cy="15.5" rx="1.5" ry="1.8" fill="#FFFFFF" />
        <circle cx="27.3" cy="15.3" r="0.7" fill="#07194F" />
        <circle cx="29.3" cy="15.3" r="0.7" fill="#07194F" />
        {/* Sweet Rosy Cheeks */}
        <circle cx="25.5" cy="17.8" r="1.2" fill="#FF3F68" />
        <circle cx="30.5" cy="17.8" r="1.2" fill="#FF3F68" />

        {/* Antennae with Colorful Rounded Bulbs */}
        <path d="M27,13 Q22,5 17,6" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16.5" cy="6" r="2.2" fill={accentColor} />
        <path d="M29,13 Q34,5 39,6" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="39.5" cy="6" r="2.2" fill={accentColor} />

        {/* Front Wing */}
        <g
          className="butterfly-wing-front"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'butterfly-wing-left',
                  animationDuration: hovered ? '0.14s' : '0.28s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                  transformOrigin: '28px 24px',
                }
          }
        >
          {/* Upper front wing */}
          <path
            d="M26,22 C22,6 6,8 3,18 C1,26 14,28 25,25 Z"
            fill={primaryColor}
            opacity={0.96}
          />
          {/* Wing highlight curve */}
          <path
            d="M22,18 C18,10 10,12 8,18 C7,22 14,23 20,20 Z"
            fill="#FFFFFF"
            opacity={0.35}
          />
          {/* Lower front wing */}
          <path
            d="M26,25 C22,32 10,38 8,44 C12,48 22,44 27,32 Z"
            fill={primaryColor}
            opacity={0.88}
          />
          {/* Decorative wing dots */}
          <circle cx="12" cy="18" r="3" fill={accentColor} />
          <circle cx="16" cy="38" r="2.2" fill="#FFFFFF" opacity={0.9} />
          <circle cx="9" cy="24" r="1.6" fill="#FFFFFF" opacity={0.8} />
        </g>
      </svg>
    </div>
  );
}

/**
 * 2. Chubby Bumblebee with Yellow/Navy Stripes, Rosy Cheeks & Rapid Wings
 */
export function BeeIllustration({
  primaryColor = '#FFBA08',
  secondaryColor = '#07194F',
  accentColor = '#08BFC1',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 62 48" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        {/* Back Rapid Flapping Wing */}
        <g
          className="bee-wing-back"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'bee-wing-back-rapid',
                  animationDuration: hovered ? '0.06s' : '0.12s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          <ellipse cx="23" cy="14" rx="8" ry="12" fill="#E3F9F8" stroke={accentColor} strokeWidth="1.4" opacity={0.85} />
          <path d="M23,8 L23,19" stroke={accentColor} strokeWidth="1" strokeLinecap="round" opacity={0.6} />
        </g>

        {/* Chubby Yellow Body */}
        <ellipse cx="30" cy="27" rx="18" ry="14" fill={primaryColor} />

        {/* Navy Stripes across Body */}
        <path d="M20,15 C23,17 23,37 20,39 C18,37 17,17 20,15 Z" fill={secondaryColor} />
        <path d="M28,13 C31,16 31,38 28,41 C25,38 25,16 28,13 Z" fill={secondaryColor} />
        <path d="M36,14 C38,17 38,37 36,40 C34,37 34,17 36,14 Z" fill={secondaryColor} />

        {/* Cute Rounded Stinger at tail */}
        <path d="M12,27 L6,25 Q9,27 6,29 Z" fill={secondaryColor} />

        {/* Friendly Face Area */}
        <ellipse cx="40" cy="27" rx="9" ry="11" fill={primaryColor} />

        {/* Big Cartoon Eye */}
        <ellipse cx="41" cy="23" rx="4.5" ry="5.5" fill="#FFFFFF" />
        <ellipse cx="42" cy="23" rx="2.6" ry="3.5" fill={secondaryColor} />
        <circle cx="43.5" cy="21.5" r="1.2" fill="#FFFFFF" />

        {/* Sweet Rosy Cheek */}
        <ellipse cx="38" cy="29" rx="3.2" ry="2.2" fill="#FF3F68" opacity={0.7} />

        {/* Joyful Smile */}
        <path d="M41,30 Q44,34 47,30" stroke={secondaryColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Antennae */}
        <path d="M39,16 Q42,9 47,10" stroke={secondaryColor} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="47" cy="10" r="1.8" fill="#FF3F68" />

        {/* Front Rapid Flapping Wing */}
        <g
          className="bee-wing-front"
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'bee-wing-rapid',
                  animationDuration: hovered ? '0.06s' : '0.12s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          <ellipse cx="26" cy="16" rx="9.5" ry="14" fill="#FFFFFF" stroke={accentColor} strokeWidth="1.6" opacity={0.92} />
          <path d="M26,9 Q28,16 26,23" stroke={accentColor} strokeWidth="1.2" strokeLinecap="round" opacity={0.7} />
          <path d="M21,14 Q26,16 31,14" stroke={accentColor} strokeWidth="1" strokeLinecap="round" opacity={0.5} />
        </g>

        {/* Little Cute Tucked Feet */}
        <line x1="26" y1="39" x2="24" y2="44" stroke={secondaryColor} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="33" y1="39" x2="31" y2="44" stroke={secondaryColor} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * 3. Origami Paper Airplane with Crisp Folds & Trailing Contrail
 */
export function PaperPlaneIllustration({
  primaryColor = '#FFFFFF',
  secondaryColor = '#08BFC1',
  accentColor = '#FF3F68',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 64 44" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        {/* Playful Dotted Vapor Trail */}
        <path
          d="M6,26 C-2,30 -4,18 2,14 C8,10 16,22 10,26"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeDasharray="3 3"
          strokeLinecap="round"
          opacity={0.75}
        />

        {/* Aerodynamic Pitch Motion */}
        <g
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'plane-pitch',
                  animationDuration: hovered ? '1.2s' : '2.4s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                  transformOrigin: '32px 22px',
                }
          }
        >
          {/* Far Wing Fold */}
          <polygon points="56,22 10,12 20,6" fill={secondaryColor} opacity={0.85} />

          {/* Underbody Keel */}
          <polygon points="56,22 28,24 24,35 32,26" fill={secondaryColor} opacity={0.95} />

          {/* Main Top Wing */}
          <polygon points="56,22 10,12 28,24" fill={primaryColor} />

          {/* Wing Accent Stripe */}
          <path d="M42,21 L16,14" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />

          {/* Subtle Crease Lines for Origami Depth */}
          <line x1="56" y1="22" x2="10" y2="12" stroke="#07194F" strokeWidth="1.2" strokeLinecap="round" opacity={0.35} />
          <line x1="56" y1="22" x2="28" y2="24" stroke="#07194F" strokeWidth="1" strokeLinecap="round" opacity={0.25} />

          {/* Sparkle on Plane Nose */}
          <circle cx="56" cy="22" r="1.5" fill={accentColor} />
        </g>
      </svg>
    </div>
  );
}

/**
 * 4. Colorful Diamond Kite with Fluttering Ribbon Bows
 */
export function KiteIllustration({
  primaryColor = '#FF3F68',
  secondaryColor = '#FFBA08',
  accentColor = '#08BFC1',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 54 74" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        {/* Kite Body with Sway */}
        <g
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'kite-sway',
                  animationDuration: hovered ? '1.8s' : '3.6s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                  transformOrigin: '27px 28px',
                }
          }
        >
          {/* Top-Left Quadrant */}
          <polygon points="27,6 27,28 7,28" fill={primaryColor} />
          {/* Top-Right Quadrant */}
          <polygon points="27,6 47,28 27,28" fill={secondaryColor} />
          {/* Bottom-Left Quadrant */}
          <polygon points="7,28 27,28 27,50" fill={accentColor} />
          {/* Bottom-Right Quadrant */}
          <polygon points="27,28 47,28 27,50" fill="#A75CE2" />

          {/* Wooden Cross Spars */}
          <line x1="27" y1="6" x2="27" y2="50" stroke="#FFFFFF" strokeWidth="1.8" opacity={0.8} />
          <line x1="7" y1="28" x2="47" y2="28" stroke="#FFFFFF" strokeWidth="1.8" opacity={0.8} />

          {/* Center Sparkle Knot */}
          <circle cx="27" cy="28" r="2.4" fill="#FFFFFF" />

          {/* Fluttering Tail */}
          <g
            className="kite-tail"
            style={
              reducedMotion
                ? undefined
                : {
                    animationName: 'kite-tail-sway',
                    animationDuration: hovered ? '1.4s' : '2.8s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    animationPlayState: playState,
                  }
            }
          >
            {/* Curving Tail String */}
            <path d="M27,50 Q23,58 28,64 T25,72" stroke="#07194F" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity={0.7} />

            {/* Ribbon Bow 1 */}
            <polygon points="24,56 22,54 22,58" fill={primaryColor} />
            <polygon points="26,56 28,54 28,58" fill={primaryColor} />
            <circle cx="25" cy="56" r="1.2" fill="#FFFFFF" />

            {/* Ribbon Bow 2 */}
            <polygon points="27,63 25,61 25,65" fill={secondaryColor} />
            <polygon points="29,63 31,61 31,65" fill={secondaryColor} />
            <circle cx="28" cy="63" r="1.2" fill="#FFFFFF" />

            {/* Ribbon Bow 3 */}
            <polygon points="24,70 22,68 22,72" fill={accentColor} />
            <polygon points="26,70 28,68 28,72" fill={accentColor} />
            <circle cx="25" cy="70" r="1.2" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * 5. Mini Hot Air Balloon with Striped Envelope & Woven Basket
 */
export function BalloonIllustration({
  primaryColor = '#FF3F68',
  secondaryColor = '#08BFC1',
  accentColor = '#FFBA08',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 52 68" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        <g
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'balloon-float',
                  animationDuration: hovered ? '2s' : '3.8s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          {/* Main Balloon Envelope */}
          <path
            d="M26,6 C13,6 8,18 12,30 C15,38 21,44 26,46 C31,44 37,38 40,30 C44,18 39,6 26,6 Z"
            fill={primaryColor}
          />

          {/* Left Stripe */}
          <path
            d="M26,6 C19,6 15,18 17,30 C19,38 23,43 26,46 C21,43 17,38 15,30 C12,18 17,6 26,6 Z"
            fill={secondaryColor}
          />

          {/* Center Stripe */}
          <path
            d="M26,6 C23,6 21,18 22,30 C23,38 25,43 26,46 C27,43 29,38 30,30 C31,18 29,6 26,6 Z"
            fill={accentColor}
          />

          {/* Decorative Star on Center Stripe */}
          <circle cx="26" cy="24" r="2.8" fill="#FFFFFF" />

          {/* Burner Ring */}
          <rect x="22" y="47" width="8" height="2" rx="1" fill="#FFBA08" />

          {/* Suspension Ropes */}
          <line x1="22" y1="49" x2="22" y2="54" stroke="#07194F" strokeWidth="1" opacity={0.6} />
          <line x1="30" y1="49" x2="30" y2="54" stroke="#07194F" strokeWidth="1" opacity={0.6} />
          <line x1="24" y1="49" x2="23" y2="54" stroke="#07194F" strokeWidth="0.8" opacity={0.4} />
          <line x1="28" y1="49" x2="29" y2="54" stroke="#07194F" strokeWidth="0.8" opacity={0.4} />

          {/* Wicker Basket */}
          <rect x="21" y="54" width="10" height="8" rx="2" fill="#E28743" stroke="#C46B25" strokeWidth="0.8" />
          <line x1="21" y1="58" x2="31" y2="58" stroke="#C46B25" strokeWidth="0.8" />

          {/* Little Pennant Flag */}
          <polygon points="31,56 37,58 31,60" fill={primaryColor} />
        </g>
      </svg>
    </div>
  );
}

/**
 * 6. Iridescent Floating Soap Bubbles Cluster
 */
export function SoapBubblesIllustration({
  primaryColor = '#08BFC1',
  secondaryColor = '#FF3F68',
  accentColor = '#FFBA08',
  playState,
  reducedMotion,
  flipped = false,
  hovered = false,
}: IllustrationProps) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        transform: flipped ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 60 50" className="w-full h-full drop-shadow-xs overflow-visible" fill="none">
        <g
          style={
            reducedMotion
              ? undefined
              : {
                  animationName: 'bubble-wobble',
                  animationDuration: hovered ? '1.8s' : '3.6s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationPlayState: playState,
                }
          }
        >
          {/* Main Large Bubble */}
          <circle cx="28" cy="24" r="16" fill="url(#bubble-grad-1)" stroke="#FFFFFF" strokeWidth="1.2" opacity={0.88} />
          <path d="M18,16 C22,12 34,12 38,16" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity={0.7} />
          <circle cx="36" cy="18" r="1.5" fill="#FFFFFF" opacity={0.8} />

          {/* Secondary Medium Bubble */}
          <circle cx="45" cy="14" r="9" fill="url(#bubble-grad-2)" stroke="#FFFFFF" strokeWidth="1" opacity={0.82} />
          <path d="M40,10 C42,8 48,8 50,10" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity={0.65} />

          {/* Small Baby Bubble */}
          <circle cx="12" cy="34" r="6" fill="url(#bubble-grad-3)" stroke="#FFFFFF" strokeWidth="0.8" opacity={0.75} />
          <circle cx="10" cy="32" r="1" fill="#FFFFFF" opacity={0.7} />

          {/* Tiny Sparkle Star */}
          <circle cx="48" cy="28" r="1.4" fill={accentColor} opacity={0.9} />
          <circle cx="20" cy="40" r="1.2" fill={secondaryColor} opacity={0.8} />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="bubble-grad-1" x1="12" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor={primaryColor} stopOpacity="0.28" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="1" stopColor={secondaryColor} stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="bubble-grad-2" x1="36" y1="5" x2="54" y2="23" gradientUnits="userSpaceOnUse">
            <stop stopColor={secondaryColor} stopOpacity="0.25" />
            <stop offset="1" stopColor={accentColor} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="bubble-grad-3" x1="6" y1="28" x2="18" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor={accentColor} stopOpacity="0.3" />
            <stop offset="1" stopColor={primaryColor} stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Flyer Tooltip Labels for Interactive Clicks & Hovers
 */
const FLYER_TOOLTIPS: Record<FlyerType, { text: string; color: string }> = {
  bird: { text: '🎶 Tweet!', color: '#FF3F68' },
  butterfly: { text: '🌸 Flutter!', color: '#FF3F68' },
  bee: { text: '🍯 Buzzzz!', color: '#FFBA08' },
  airplane: { text: '✈️ Whoosh!', color: '#08BFC1' },
  kite: { text: '🪁 Soar high!', color: '#A75CE2' },
  balloon: { text: '🎈 Up we go!', color: '#FF3F68' },
  bubbles: { text: '🫧 Pop!', color: '#08BFC1' },
};

/**
 * Unified Flyer Renderer
 */
export function FlyerIllustrationPicker({
  type,
  primaryColor = '#FFBA08',
  secondaryColor = '#08BFC1',
  accentColor = '#FF3F68',
  playState = 'running',
  reducedMotion = false,
  flipped = false,
  hovered = false,
}: {
  type: FlyerType;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  playState?: 'running' | 'paused';
  reducedMotion?: boolean;
  flipped?: boolean;
  hovered?: boolean;
}) {
  switch (type) {
    case 'butterfly':
      return (
        <ButterflyIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'bee':
      return (
        <BeeIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'airplane':
      return (
        <PaperPlaneIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'kite':
      return (
        <KiteIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'balloon':
      return (
        <BalloonIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'bubbles':
      return (
        <SoapBubblesIllustration
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={reducedMotion}
          flipped={flipped}
          hovered={hovered}
        />
      );
    case 'bird':
    default:
      // Rendered by BirdIllustration
      return null;
  }
}

/**
 * Reusable CuteFlyer component supporting both cross-screen GPU flight paths
 * and standalone hover-drift decorations.
 */
export function CuteFlyer({
  type = 'butterfly',
  primaryColor = '#FF3F68',
  secondaryColor = '#08BFC1',
  accentColor = '#FFBA08',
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
  dutyCycle = '70',
  interactive,
  playState = 'running',
}: BaseFlyerProps) {
  const [chirping, setChirping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isHoverDrift = direction === 'hover-drift';
  const isInteractive = interactive ?? isHoverDrift;

  if (!isHoverDrift) {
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
          <FlyerIllustrationPicker
            type={type}
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            accentColor={accentColor}
            playState={playState}
            reducedMotion={false}
            flipped={isFlipped}
            hovered={false}
          />
        </div>
      </div>
    );
  }

  // Standalone hover-drift mode
  const transitionConfig: Transition = {
    duration,
    repeat: Infinity,
    ease: 'easeInOut',
    delay,
  };

  const tooltipInfo = FLYER_TOOLTIPS[type] || { text: '✨ Hello!', color: '#FF3F68' };

  return (
    <motion.div
      initial={{ x: initialX, y: initialY }}
      animate={{
        x: [0, 35, -15, 25, 0],
        y: [0, -16, 6, -20, 0],
        rotate: [0, 4, -4, 5, 0],
      }}
      transition={transitionConfig}
      whileHover={isInteractive ? { scale: 1.2, rotate: 6 } : undefined}
      whileTap={isInteractive ? { scale: 0.92, y: -8 } : undefined}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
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
      style={{ width: size, height: size * 0.85 }}
      aria-label={`Cheerful cartoon ${type}`}
    >
      <div className="relative w-full h-full">
        <AnimatePresence>
          {isInteractive && (chirping || isHovered) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: -24 }}
              exit={{ opacity: 0, scale: 0.6, y: -30 }}
              className="absolute -top-6 -right-2 bg-white px-2 py-0.5 rounded-full shadow-xs text-[10px] font-bold border border-gray-100 flex items-center gap-1 z-30 pointer-events-none whitespace-nowrap"
              style={{ color: tooltipInfo.color }}
            >
              <span>{tooltipInfo.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <FlyerIllustrationPicker
          type={type}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
          playState={playState}
          reducedMotion={false}
          flipped={false}
          hovered={isHovered}
        />
      </div>
    </motion.div>
  );
}
