const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

// API_INTERNAL_URL is set by docker compose at build time: the workspace then uses the .NET API.
// Without it (for example on Vercel) there is no API to proxy to, so the demo runs in the browser.
const apiUrl = process.env.API_INTERNAL_URL;

const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BACKEND: apiUrl ? 'server' : 'browser' },
  async rewrites() {
    return apiUrl ? [{ source: '/backend/:path*', destination: `${apiUrl}/:path*` }] : [];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
