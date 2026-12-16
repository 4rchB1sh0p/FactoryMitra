/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  // The browser calls /backend/*; Next.js proxies it to the private .NET API container.
  // Rewrites are fixed at build time, so API_INTERNAL_URL must be set during `next build`.
  async rewrites() {
    return [
      { source: '/backend/:path*', destination: `${process.env.API_INTERNAL_URL || 'http://localhost:8080'}/:path*` },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
