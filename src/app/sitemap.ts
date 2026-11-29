import type { MetadataRoute } from 'next';

const siteUrl = process.env.SITE_URL || 'https://landing-codice.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/', siteUrl).href,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${siteUrl}/media/codice-share-v1.png`,
        `${siteUrl}/media/corretor-site.webp`,
        `${siteUrl}/media/nexfort-shot.webp`,
        `${siteUrl}/media/roger-shot.webp`,
      ],
    },
    ...['/about', '/contact', '/privacy', '/docs', '/developers'].map(path => ({
      url: new URL(path, siteUrl).href,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}