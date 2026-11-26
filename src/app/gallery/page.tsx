import type { Metadata } from 'next';
import GalleryView from '@/components/gallery/GalleryView';

export const metadata: Metadata = {
  title: 'Gallery | EduNova Preschool',
  description: 'A visual walkthrough of the joyful smiles, creative masterpieces and vibrant campus moments at EduNova Preschool.',
  openGraph: {
    title: 'Gallery | EduNova Preschool',
    description: 'A visual walkthrough of the joyful smiles, creative masterpieces and vibrant campus moments at EduNova Preschool.',
  },
};

export default function GalleryPage() {
  return <GalleryView />;
}
