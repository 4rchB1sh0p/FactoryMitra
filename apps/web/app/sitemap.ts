import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const pages = ['/', '/features', '/docs', '/contact', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: site.url + path,
    lastModified: new Date('2026-12-16'),
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.6,
  }));
}
