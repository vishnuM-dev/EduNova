import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://edunova.com/', lastModified: new Date() },
    { url: 'https://edunova.com/about', lastModified: new Date() },
    { url: 'https://edunova.com/programs', lastModified: new Date() },
    { url: 'https://edunova.com/gallery', lastModified: new Date() },
    { url: 'https://edunova.com/admissions-contact', lastModified: new Date() },
  ];
}
