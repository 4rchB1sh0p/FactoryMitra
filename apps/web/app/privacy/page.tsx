import type { Metadata } from 'next';
import { addressLines, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'How FactoryMitra collects, uses and protects personal data of MSME customers and website visitors, in line with India’s DPDP Act 2023.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <section className="container simple-page legal">
      <div className="eyebrow">LAST UPDATED 16 DEC 2026</div>
      <h1>
        Privacy policy<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p className="legal-note">
          Template policy for the FactoryMitra pilot. Have it reviewed by a qualified lawyer before you sign paid
          customers.
        </p>
        <h2>1. Who we are</h2>
        <p>
          {site.contact.company} (“we”) provides FactoryMitra, a maintenance management (CMMS) service for
          manufacturing MSMEs. We are the Data Fiduciary for the website and for customer account data under the
          Digital Personal Data Protection Act, 2023 (DPDP Act). For maintenance records that customers enter, the
          customer decides the purpose and we process the data on the customer’s behalf.
        </p>
        <h2>2. Data we collect</h2>
        <ul>
          <li>Enquiry form: name, work email, optional mobile number, company, machine count and your message.</li>
          <li>Customer accounts: user names, roles and the maintenance records your team enters.</li>
          <li>Optional analytics, only after you accept: the page path you visit. No IP address or user ID is stored.</li>
          <li>Browser settings in localStorage: your day/night theme and your cookie choice.</li>
        </ul>
        <h2>3. Why we use it</h2>
        <p>
          We use enquiry data to answer you and to arrange a demo. We use account data to deliver the service. We use
          page-view counts to improve the website. We do not sell personal data and we do not use advertising
          cookies.
        </p>
        <h2>4. Storage and retention</h2>
        <p>
          We store data on servers that we control. We delete enquiry data 12 months after the last contact unless
          you become a customer. Customers can export their records and ask us to delete them when the contract ends.
        </p>
        <h2>5. Your rights</h2>
        <p>
          You can ask to access, correct or erase your personal data, withdraw consent, and nominate a person to
          act for you. Write to the grievance officer at the address below. We reply within 30 days. If you are not
          satisfied, you can complain to the Data Protection Board of India.
        </p>
        <h2>6. Demo workspace</h2>
        <p>
          The public demo at /app uses simulated machines, people and suppliers. Changes stay in server memory and
          reset when the server restarts. Do not enter real personal data in the demo.
        </p>
        <h2>7. Grievance officer and contact</h2>
        <address>
          {addressLines().map((l) => (
            <span key={l}>{l}</span>
          ))}
          {site.contact.email && <span>{site.contact.email}</span>}
        </address>
      </article>
    </section>
  );
}
