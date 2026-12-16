import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of service',
  description:
    'Terms for using the FactoryMitra website, free pilot and paid CMMS subscription for MSME machine shops.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <section className="container simple-page legal">
      <div className="eyebrow">LAST UPDATED 16 DEC 2026</div>
      <h1>
        Terms of service<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p className="legal-note">
          Template terms for the FactoryMitra pilot. Have them reviewed by a qualified lawyer before you sign paid
          customers.
        </p>
        <h2>1. The service</h2>
        <p>
          {site.contact.company} provides FactoryMitra as software-as-a-service. A subscription gives your users
          access to asset, work-order, preventive-maintenance, inventory, vendor and reporting functions.
        </p>
        <h2>2. Free pilot</h2>
        <p>
          The pilot lasts 30 days. No payment is necessary. At the end of the pilot, you can start a paid plan or
          ask us to delete your data.
        </p>
        <h2>3. Fees and billing</h2>
        <p>
          Plans are billed monthly or yearly in Indian rupees. Prices on the website exclude GST. You can cancel at
          the end of any billing period.
        </p>
        <h2>4. Your data</h2>
        <p>
          Your maintenance records belong to you. You can export them at any time in CSV format. We process them
          only to deliver the service, as described in the privacy policy.
        </p>
        <h2>5. Safety</h2>
        <p>
          FactoryMitra records and plans maintenance work. It does not control machines. It does not replace your
          lockout/tagout (LOTO) procedure, your permit-to-work system or the judgement of qualified personnel.
        </p>
        <h2>6. Demo workspace</h2>
        <p>
          The public demo uses simulated data. Its figures are examples, not measurements or forecasts. It has no
          availability commitment and it can reset at any time.
        </p>
        <h2>7. Liability</h2>
        <p>
          Our total liability in any 12-month period is limited to the fees you paid in that period. We are not
          liable for lost production or indirect loss.
        </p>
        <h2>8. Law and jurisdiction</h2>
        <p>These terms are governed by the laws of India. Courts in Pune, Maharashtra have jurisdiction.</p>
      </article>
    </section>
  );
}
