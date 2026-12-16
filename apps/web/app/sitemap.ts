import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://factorymitra.example';
  return ['/', '/features', '/docs', '/contact', '/privacy', '/terms'].map((path) => ({
    url: origin + path,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.6,
  }));
}
