import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Consent from '@/components/Consent';
import Analytics from '@/components/Analytics';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'FactoryMitra | CMMS for machine shops in MIDC Pune', template: '%s | FactoryMitra' },
  description:
    'FactoryMitra is a maintenance (CMMS) SaaS for MSME machine shops in MIDC Pune: assets, preventive maintenance, work orders, spare parts, vendors and MTBF/MTTR reports.',
  applicationName: site.name,
  openGraph: {
    title: 'FactoryMitra — A trusted companion for factory owners',
    description: 'Plan maintenance, cut unplanned downtime and keep spare parts in stock. Try the live demo.',
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'FactoryMitra homepage: “Maintenance, without the guesswork” beside an illustrated CNC machine shop',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eeeae0' },
    { media: '(prefers-color-scheme: dark)', color: '#19231f' },
  ],
};

// Applies the saved (or system) theme before first paint to avoid a light flash in night mode.
const themeScript = `try{var t=localStorage.getItem('factorymitra-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'}document.documentElement.dataset.theme=t}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Consent />
        <Analytics />
      </body>
    </html>
  );
}
