import type { Metadata } from 'next';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { addressLines, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact & free pilot',
  description:
    'Book a FactoryMitra demo for your machine shop in Bhosari, Chakan, Talegaon, Ranjangaon or Pimpri-Chinchwad MIDC. 30-day free pilot for MSMEs.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  const { email, phone } = site.contact;
  return (
    <section className="container inner-hero contact-layout">
      <div>
        <div className="eyebrow">LET&apos;S TALK MAINTENANCE</div>
        <h1>
          Better shifts start with a conversation<span style={{ color: 'var(--orange)' }}>.</span>
        </h1>
        <p>
          Tell us about your machines and your maintenance routine. We visit MIDC units across Pune, set up your
          asset list with you, and run a 30-day pilot on your own shop floor.
        </p>
        <ul className="contact-meta">
          <li>
            <MapPin size={17} />
            <address>
              {addressLines().map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </li>
          {email && (
            <li>
              <Mail size={17} />
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          )}
          {phone && (
            <li>
              <Phone size={17} />
              <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
            </li>
          )}
          <li>
            <Clock3 size={17} />
            <span>Monday to Saturday, 09:30 to 18:30 IST</span>
          </li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
