'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';
import AnimatedCard from '@/components/animations/AnimatedCard';
import { CheckCircle2, ArrowRight, Sparkles, Compass, Heart, GraduationCap } from 'lucide-react';

const journeyStages = [
  {
    step: '01',
    id: 'preschool',
    title: 'Preschool',
    ageRange: 'Ages 2.0 – 3.5 Years',
    badge: 'Stage 1: First Steps',
    color: '#FF3F68',
    bg: '#FFF0F3',
    iconEmoji: '🧸',
    milestone: 'Sensory Discovery & Comfort',
    summary:
      'Gentle transition from home to school. Toddlers explore multi-sensory materials, build separation confidence, and learn through songs and joyful movement.',
    milestones: [
      'Gentle classroom separation confidence',
      'Tactile & sensory play (sand, water, clay)',
      'First words, rhymes & social chatter',
      'Fine & gross motor balance on play turf',
    ],
  },
  {
    step: '02',
    id: 'lkg',
    title: 'LKG',
    ageRange: 'Ages 3.5 – 4.5 Years',
    badge: 'Stage 2: Foundation',
    color: '#08BFC1',
    bg: '#F0FAFA',
    iconEmoji: '🔤',
    milestone: 'Curiosity, Phonics & Math',
    summary:
      'Active exploration of foundational literacy and numbers. Children develop phonetic awareness, pencil grip, pattern logic, and cooperative teamwork.',
    milestones: [
      'Phonics sound-letter mastery (A to Z)',
      'Number recognition, counting & patterns',
      'Creative art, clay modeling & crafts',
      'Storytelling discussions & peer sharing',
    ],
  },
  {
    step: '03',
    id: 'ukg',
    title: 'UKG',
    ageRange: 'Ages 4.5 – 5.5 Years',
    badge: 'Stage 3: School Ready',
    color: '#A75CE2',
    bg: '#F7F0FD',
    iconEmoji: '🚀',
    milestone: 'Confidence & Primary Transition',
    summary:
      'Preparing confident, independent learners for elementary school with early reading, logical reasoning, public speaking, and collaborative problem solving.',
    milestones: [
      'Sight words & early sentence reading',
      'Early math concepts, logic & reasoning',
      'Show & Tell stage confidence',
      'Elementary school routine readiness',
    ],
  },
];

export default function LearningJourney() {
  return (
    <section className="py-20 lg:py-24 bg-[#F4FAF9] relative select-none overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            badge="Developmental Roadmap"
            badgeColor="#572A8D"
            badgeBg="#F4EFF9"
            title="The Preschool → LKG → UKG Journey"
            subtitle="A thoughtfully guided 3-stage continuum that meets your child at every age and nurtures a lifelong love for learning."
            center
          />
        </ScrollReveal>

        {/* Desktop Connected Journey Roadmap */}
        <div className="relative mt-12 sm:mt-16">
          {/* Subtle Stepping Stone Connector Line for Desktop (lg+) */}
          <div
            className="hidden lg:block absolute top-28 left-[12%] right-[12%] h-1 bg-gradient-to-r from-[#FF3F68] via-[#08BFC1] to-[#A75CE2] rounded-full z-0 opacity-40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
            {journeyStages.map((stage, i) => (
              <ScrollReveal key={stage.id} delay={i * 0.1}>
                <AnimatedCard className="bg-white rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 group relative">
                  <div>
                    {/* Top Header with Step Number & Emoji */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xs transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: stage.bg }}
                      >
                        <span>{stage.iconEmoji}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: `${stage.color}15`,
                            color: stage.color,
                            fontFamily: 'var(--font-nunito)',
                          }}
                        >
                          {stage.badge}
                        </span>
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-2xs"
                          style={{ backgroundColor: stage.color, fontFamily: 'var(--font-fredoka)' }}
                        >
                          {stage.step}
                        </span>
                      </div>
                    </div>

                    {/* Program Title & Age Range */}
                    <h3
                      className="text-2xl font-semibold text-[#07194F] mb-1"
                      style={{ fontFamily: 'var(--font-fredoka)' }}
                    >
                      {stage.title}
                    </h3>

                    <p
                      className="text-xs font-bold uppercase tracking-wider mb-2"
                      style={{ color: stage.color, fontFamily: 'var(--font-nunito)' }}
                    >
                      {stage.ageRange}
                    </p>

                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gray-50 border border-gray-100 text-xs font-bold text-[#07194F] mb-4"
                      style={{ fontFamily: 'var(--font-nunito)' }}
                    >
                      <Sparkles size={12} style={{ color: stage.color }} />
                      <span>{stage.milestone}</span>
                    </div>

                    <p
                      className="text-sm text-gray-600 leading-relaxed mb-6"
                      style={{ fontFamily: 'var(--font-nunito)' }}
                    >
                      {stage.summary}
                    </p>

                    {/* Milestones Checklist */}
                    <div className="space-y-2.5 mb-6 pt-4 border-t border-gray-100">
                      <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                        Core Milestones:
                      </span>
                      {stage.milestones.map((m) => (
                        <div key={m} className="flex items-start gap-2 text-xs font-semibold text-gray-700">
                          <CheckCircle2 size={15} style={{ color: stage.color }} className="flex-shrink-0 mt-0.5" />
                          <span style={{ fontFamily: 'var(--font-nunito)' }}>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage Link to Curriculum */}
                  <Link
                    href={`/programs#${stage.id}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-xs sm:text-sm font-bold text-white transition-all shadow-2xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      backgroundColor: stage.color,
                      fontFamily: 'var(--font-nunito)',
                    }}
                  >
                    <span>Explore {stage.title} Curriculum</span>
                    <ArrowRight size={14} />
                  </Link>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Bottom Pathway Reassurance & CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/admissions-contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-bold text-sm sm:text-base shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all"
            style={{ backgroundColor: '#07194F', fontFamily: 'var(--font-nunito)' }}
          >
            <span>Begin Your Child&apos;s Journey at EduNova</span>
            <ArrowRight size={18} className="text-[#FFBA08]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
