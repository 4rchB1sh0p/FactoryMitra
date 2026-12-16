import type { Metadata, Viewport } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Consent from '@/components/Consent';
import Analytics from '@/components/Analytics';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://factorymitra.example'),
  title: { default: 'FactoryMitra | Maintenance, without the guesswork', template: '%s | FactoryMitra' },
  description:
    'FactoryMitra is a machine-shop CMMS concept for assets, preventive maintenance, work orders, spares and reliability analytics. Explore a working mock demo.',
  openGraph: {
    title: 'FactoryMitra — A trusted companion for factory owners',
    description: 'Make every maintenance decision count. Explore the simulated factory workspace.',
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'FactoryMitra industrial maintenance dashboard preview',
      },
    ],
  },
  icons: { icon: '/favicon.ico' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#e8e6db' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Consent />
        <Analytics />
      </body>
    </html>
  );
}
