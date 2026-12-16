// Single source for brand, URL and contact details.
// All contact values can be overridden at build time (see .env.example).
const env = (value: string | undefined, fallback: string) => (value && value.trim()) || fallback;

export const site = {
  name: 'FactoryMitra',
  tagline: 'A trusted companion for factory owners.',
  url: env(process.env.NEXT_PUBLIC_SITE_URL, 'http://localhost:3000').replace(/\/$/, ''),
  contact: {
    company: env(process.env.NEXT_PUBLIC_CONTACT_COMPANY, 'FactoryMitra'),
    street: env(process.env.NEXT_PUBLIC_CONTACT_STREET, 'MIDC Bhosari Industrial Area'),
    locality: env(process.env.NEXT_PUBLIC_CONTACT_LOCALITY, 'Pimpri-Chinchwad, Pune'),
    region: env(process.env.NEXT_PUBLIC_CONTACT_REGION, 'Maharashtra'),
    postalCode: env(process.env.NEXT_PUBLIC_CONTACT_POSTAL_CODE, '411026'),
    country: 'India',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || '',
  },
};

export const addressLines = () => [
  site.contact.company,
  site.contact.street,
  `${site.contact.locality} ${site.contact.postalCode}`,
  `${site.contact.region}, ${site.contact.country}`,
];
