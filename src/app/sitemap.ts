import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/seo';

const SECTIONS = ['about', 'experience', 'projects', 'skills', 'writing', 'recognition', 'contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: siteUrl, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...SECTIONS.map((section) => ({
      url: `${siteUrl}/#${section}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
