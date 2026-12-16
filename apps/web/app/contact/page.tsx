import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
export const metadata: Metadata = {
  title: 'Contact and pilot enquiry',
  description:
    'Contact FactoryMitra about an industrial CMMS pilot. This is a simulated demonstration enquiry flow, not a live sales channel.',
};
export default function Contact() {
  return (
    <section className="container inner-hero contact-layout">
      <div>
        <div className="eyebrow">LET'S TALK MAINTENANCE</div>
        <h1>
          Better shifts start with a conversation<span style={{ color: 'var(--orange)' }}>.</span>
        </h1>
        <p>
          Tell us what your machine shop needs from a CMMS. This demo validates the form locally; it does not
          send or store your enquiry.
        </p>
        <div className="contact-meta">
          <strong>Prototype location:</strong> Marktheidenfeld, Bavaria, Germany.
          <br />
          <strong>Business postal address:</strong> Not provided. Configure before public launch.
          <br />
          <strong>Demo email:</strong> Not configured. Do not send sensitive information.
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
