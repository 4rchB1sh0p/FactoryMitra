import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This FactoryMitra page does not exist.',
};
export default function NotFound() {
  return (
    <section className="container not-found">
      <div className="eyebrow">SYSTEM MESSAGE / 404</div>
      <h1>
        This page is off the map<span>.</span>
      </h1>
      <p>The route does not exist. Your factory data is not affected.</p>
      <Link className="button primary" href="/">
        Return to home →
      </Link>
    </section>
  );
}
