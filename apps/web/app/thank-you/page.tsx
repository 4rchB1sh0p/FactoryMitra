import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thank you — enquiry received',
  description: 'FactoryMitra received your demo request. Here is what happens next.',
  robots: { index: false, follow: false },
};

const next = [
  'We read your enquiry and call you within one working day.',
  'We agree a date to visit your MIDC unit or to meet online.',
  'We load your machine list and start the 30-day free pilot.',
];

export default function Thanks() {
  return (
    <section className="container simple-page thank-you">
      <CheckCircle2 size={48} color="var(--olive)" aria-hidden="true" />
      <div className="eyebrow">ENQUIRY RECEIVED</div>
      <h1>
        Thank you. We will be in touch<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p>Your demo request is saved. This is what happens next:</p>
        <ol>
          {next.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </article>
      <div className="hero-ctas">
        <Link href="/app" className="button primary">
          Explore the demo workspace →
        </Link>
        <Link href="/docs" className="button link-cta">
          Read the user manual
        </Link>
      </div>
    </section>
  );
}
