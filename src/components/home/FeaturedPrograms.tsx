'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { programs } from '@/data/programs';
import AnimatedCard from '@/components/animations/AnimatedCard';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Butterfly } from '@/components/animations/FlyingButterflies';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const program3dImages: Record<string, string> = {
  preschool: '/images/programs/playgroup-3d.png',
  lkg: '/images/programs/lkg-3d.png',
  ukg: '/images/programs/ukg-3d.png',
};

const badgeConfig: Record<string, { emoji: string; text: string; color: string }> = {
  preschool: { emoji: '🧸', text: 'Sensory & Play', color: '#FF3F68' },
  lkg: { emoji: '🔤', text: 'ABC Phonics & Math', color: '#08BFC1' },
  ukg: { emoji: '🚀', text: 'School Readiness', color: '#A75CE2' },
};

export default function FeaturedPrograms() {
  return (
    <section className="py-20 lg:py-24 bg-white relative select-none">
      {/* Decorative Fluttering Butterfly */}
      <div className="absolute top-10 right-12 hidden lg:block z-10 pointer-events-auto">
        <Butterfly color="#FFBA08" size={26} duration={10} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            badge="Age-Tailored Learning"
            badgeColor="#08BFC1"
            badgeBg="#F0FAFA"
            title="Our Dedicated Programs"
            subtitle="Thoughtfully structured, age-appropriate learning journeys crafted for Preschool, LKG, and UKG."
            center
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
          {programs.map((program, i) => {
            const badge = badgeConfig[program.id] || { emoji: '🎈', text: 'Joyful Play', color: program.color };

            return (
              <ScrollReveal key={program.id} delay={i * 0.1}>
                <AnimatedCard className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100 hover:border-[#FF3F68]/20 group">
                  {/* 3D Cartoon Illustration Header */}
                  <div className="relative h-56 sm:h-52 overflow-hidden bg-gradient-to-b from-[#F0FAFA] to-white">
                    <Image
                      src={program3dImages[program.id] || '/images/programs/playgroup-3d.png'}
                      alt={`EduNova ${program.name} 3D Cartoon Learning`}
                      width={450}
                      height={320}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />

                    {/* Shimmer gradient at bottom of image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

                    {/* Themed floating badge */}
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2.8 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl shadow-xs text-xs font-bold flex items-center gap-1.5 z-10"
                      style={{ color: badge.color }}
                    >
                      <span>{badge.emoji}</span>
                      <span>{badge.text}</span>
                    </motion.div>
                  </div>

                  {/* Program Info */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name & Age Range */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3
                          className="text-2xl font-semibold text-[#07194F]"
                          style={{ fontFamily: 'var(--font-fredoka)' }}
                        >
                          {program.name}
                        </h3>
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: `${program.color}15`,
                            color: program.color,
                            fontFamily: 'var(--font-nunito)',
                          }}
                        >
                          {program.ageRange}
                        </span>
                      </div>

                      {/* Tagline */}
                      <p
                        className="text-xs font-bold uppercase tracking-wider mb-3"
                        style={{ color: program.color, fontFamily: 'var(--font-nunito)' }}
                      >
                        {program.tagline}
                      </p>

                      {/* Description */}
                      <p
                        className="text-sm text-gray-600 leading-relaxed mb-5"
                        style={{ fontFamily: 'var(--font-nunito)' }}
                      >
                        {program.description}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-6">
                        {program.highlights.slice(0, 4).map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                            <CheckCircle2 size={15} style={{ color: program.color }} className="flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Learn More link */}
                    <Link
                      href="/programs"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-sm font-bold text-white transition-all shadow-2xs hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        backgroundColor: program.color,
                        fontFamily: 'var(--font-nunito)',
                      }}
                    >
                      <span>Explore {program.name} Curriculum</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </AnimatedCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
