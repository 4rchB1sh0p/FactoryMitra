import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/app', '/thank-you', '/api/'] }],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://factorymitra.example'}/sitemap.xml`,
  };
}
