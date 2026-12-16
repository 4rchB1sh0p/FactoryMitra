import Link from 'next/link';
import { addressLines, site } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            Factory<span>Mitra</span>
            <span className="footer-sun"> ✳</span>
          </div>
          <p>{site.tagline}</p>
          <address className="muted footer-address">
            {addressLines().map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </div>
        <div className="footer-links">
          <Link href="/features">Platform</Link>
          <Link href="/features#pricing">Pricing</Link>
          <Link href="/docs">Manual</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-bottom">
          © 2026 FactoryMitra · Made in Pune for MSME machine shops · Demo workspace uses simulated data
        </div>
      </div>
    </footer>
  );
}
