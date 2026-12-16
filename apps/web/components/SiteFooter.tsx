import Link from 'next/link';
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            Factory<span>Mitra</span>
            <span className="footer-sun"> ✳</span>
          </div>
          <p>A trusted companion for factory owners.</p>
          <p className="muted">Independent prototype. Not affiliated with or endorsed by Cummins.</p>
        </div>
        <div className="footer-links">
          <Link href="/features">Platform</Link>
          <Link href="/docs">Manual</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-bottom">© 2026 FactoryMitra · Demonstration data only</div>
      </div>
    </footer>
  );
}
