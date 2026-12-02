import type { MetadataRoute } from 'next';
import { siteUrl } from '../data/site';


/** Last time the pages' content changed; update it with them. */
const lastModified = new Date('2026-12-02');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/', siteUrl).href,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${siteUrl}/media/codice-share-v1.png`,
        `${siteUrl}/media/corretor-site.webp`,
        `${siteUrl}/media/nexfort-shot.webp`,
        `${siteUrl}/media/roger-shot.webp`,
      ],
    },
    ...['/about', '/contact', '/privacy', '/terms', '/docs', '/developers'].map(path => ({
      url: new URL(path, siteUrl).href,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}