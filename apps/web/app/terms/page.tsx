import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Terms of use (demo)',
  description: 'FactoryMitra demonstration terms, exclusions and limitations.',
};
export default function Terms() {
  return (
    <section className="container simple-page">
      <div className="eyebrow">DEMO TERMS / LAST UPDATED 16 DEC 2026</div>
      <h1>
        Terms of use<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p>
          <strong>Prototype use only.</strong> FactoryMitra is an independent software demonstration. It is
          not endorsed by Cummins or any machine manufacturer. All displayed plant regions, machine signals,
          personnel and suppliers are fictional examples.
        </p>
        <h2>1. Not for production</h2>
        <p>
          The prototype does not connect to an industrial control system. Do not use the demo to authorize
          maintenance, implement lockout/tagout (LOTO), control equipment or support safety decisions.
        </p>
        <h2>2. No service commitment</h2>
        <p>
          The demo has no availability guarantee, customer support agreement, service-level commitment or
          warranty. Data is transient and may reset at any time.
        </p>
        <h2>3. Estimates</h2>
        <p>
          Displayed reliability and cost figures are calculated from synthetic records. They are not
          operational, financial, regulatory or predictive results.
        </p>
        <h2>4. Commercial terms</h2>
        <p>
          Before sales launch, the owner must publish the legal provider name, registered and service address,
          governing terms, pricing, liability provisions, payment and cancellation terms and a signed
          data-processing agreement where required.
        </p>
      </article>
    </section>
  );
}
