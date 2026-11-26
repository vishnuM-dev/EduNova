'use client';

import { teachers } from '@/data/teachers';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/animations/ScrollReveal';
import AnimatedCard from '@/components/animations/AnimatedCard';
import { Award, Clock, Heart, Sparkles } from 'lucide-react';

export default function TeachersSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F4FAF9] relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            badge="Loving & Certified"
            badgeColor="#FF3F68"
            badgeBg="#FFF0F3"
            title="Meet Our Caring Educators"
            subtitle="Trained, passionate and gentle early childhood educators who nurture every child with patience, respect and endless affection."
            center
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 mt-12">
          {teachers.map((teacher, i) => (
            <ScrollReveal key={teacher.id} delay={i * 0.08}>
              <AnimatedCard className="bg-white rounded-3xl p-6 h-full flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#FF3F68]/20 group">
                <div>
                  {/* Avatar & Experience Pill */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: teacher.bg }}
                    >
                      <span>{teacher.avatarEmoji}</span>
                    </div>

                    <span
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold text-gray-700 bg-gray-50 border border-gray-100"
                      style={{ fontFamily: 'var(--font-nunito)' }}
                    >
                      <Clock size={12} className="text-[#08BFC1]" />
                      <span>{teacher.experience}</span>
                    </span>
                  </div>

                  {/* Name & Role */}
                  <h3
                    className="text-xl font-semibold text-[#07194F] mb-1"
                    style={{ fontFamily: 'var(--font-fredoka)' }}
                  >
                    {teacher.name}
                  </h3>

                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-3"
                    style={{ color: teacher.color, fontFamily: 'var(--font-nunito)' }}
                  >
                    {teacher.role}
                  </p>

                  {/* Qualification */}
                  <div className="flex items-start gap-1.5 mb-3 text-xs text-gray-500 font-semibold" style={{ fontFamily: 'var(--font-nunito)' }}>
                    <Award size={14} className="text-[#FFBA08] flex-shrink-0 mt-0.5" />
                    <span>{teacher.qualification}</span>
                  </div>

                  {/* Bio */}
                  <p
                    className="text-xs leading-relaxed text-gray-600 mb-4"
                    style={{ fontFamily: 'var(--font-nunito)' }}
                  >
                    {teacher.bio}
                  </p>
                </div>

                {/* Favorite Quote */}
                <div
                  className="pt-3 border-t border-gray-100 text-[11px] italic text-gray-500 flex items-start gap-1.5"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  <Heart size={12} className="text-[#FF3F68] flex-shrink-0 mt-0.5" fill="#FF3F68" />
                  <span>{teacher.favoriteQuote}</span>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
