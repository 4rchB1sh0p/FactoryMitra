/** @type {import('next').NextConfig} */
const nextConfig = { output: 'standalone', poweredByHeader: false, reactStrictMode: true, async rewrites() { return [{ source:'/backend/:path*',destination:`${process.env.API_INTERNAL_URL || 'http://localhost:8080'}/:path*` }]; } };
export default nextConfig;
