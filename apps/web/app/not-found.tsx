import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found (404)',
  description: 'This FactoryMitra page does not exist. Return to the homepage or open the demo workspace.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <div className="alarm-panel" role="img" aria-label="Machine alarm display showing fault code E-404, route not found">
        <div className="alarm-head">
          <span className="alarm-lamp" /> ALARM ACTIVE
        </div>
        <pre>{`FAULT   E-404
SOURCE  URL ROUTER
STATE   ROUTE NOT FOUND
ACTION  RETURN TO HOME`}</pre>
      </div>
      <div className="eyebrow">SYSTEM MESSAGE / 404</div>
      <h1>
        This page is off the shop floor<span>.</span>
      </h1>
      <p>The address does not exist or has moved. No machine or record was affected.</p>
      <div className="hero-ctas">
        <Link className="button primary" href="/">
          Return to home →
        </Link>
        <Link className="button link-cta" href="/app">
          Open the demo workspace
        </Link>
      </div>
    </section>
  );
}
