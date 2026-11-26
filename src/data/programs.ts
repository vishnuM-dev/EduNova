import type { Program } from '@/types';

export const programs: Program[] = [
  {
    id: 'preschool',
    name: 'Preschool',
    tagline: 'First steps into wonder, curiosity & joyful discovery',
    ageRange: '2.0 – 3.5 years',
    description:
      'Our Preschool program nurtures toddler curiosity through sensory play, early language development, music, creative arts, and gentle social interactions in a safe, affectionate sanctuary.',
    highlights: [
      'Sensory & tactile exploration',
      'Early speech & storytelling',
      'Music, dance & rhythm play',
      'Fine & gross motor development',
      'Joyful social sharing & empathy',
      'Loving, child-proof environment',
    ],
    color: '#FF3F68',
    imagePath: '/images/programs/playgroup-3d.png',
  },
  {
    id: 'lkg',
    name: 'LKG',
    tagline: 'Building joyful foundations for lifelong learning',
    ageRange: '3.5 – 4.5 years',
    description:
      'Lower Kindergarten builds foundational phonics, early numeracy, storytelling, fine-motor coordination, and creative expression through structured, curiosity-led discovery.',
    highlights: [
      'Foundational phonics & alphabet joy',
      'Number awareness, patterns & shapes',
      'Creative arts, painting & sculpting',
      'Interactive picture-book discussions',
      'Collaborative play & emotional growth',
      'Curiosity-driven nature & science play',
    ],
    color: '#08BFC1',
    imagePath: '/images/programs/lkg-3d.png',
  },
  {
    id: 'ukg',
    name: 'UKG',
    tagline: 'Confident minds, ready for school & life',
    ageRange: '4.5 – 5.5 years',
    description:
      'Upper Kindergarten prepares children for elementary school with early reading, creative writing, logical reasoning, and confident collaboration through joyful group activities.',
    highlights: [
      'Elementary school readiness & independence',
      'Sentence building, reading & writing',
      'Math concepts, counting & simple logic',
      'Public speaking, show & tell confidence',
      'Problem-solving & cooperative teamwork',
      'Celebration of cultural & scientific wonders',
    ],
    color: '#A75CE2',
    imagePath: '/images/programs/ukg-3d.png',
  },
];
