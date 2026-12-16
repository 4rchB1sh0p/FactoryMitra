import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
export const metadata: Metadata = {
  title: 'Demo form confirmation',
  description: 'FactoryMitra form validation demonstration confirmation. No message was delivered.',
};
export default function Thanks() {
  return (
    <section className="container simple-page">
      <CheckCircle2 size={48} color="var(--olive)" />
      <h1>
        Form check complete<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p>
          Your fields passed local validation.{' '}
          <strong>No message was transmitted, saved or delivered.</strong> A real enquiry channel must be set
          up before sales launch.
        </p>
      </article>
      <Link href="/app" className="button primary">
        Explore the demo →
      </Link>
    </section>
  );
}
