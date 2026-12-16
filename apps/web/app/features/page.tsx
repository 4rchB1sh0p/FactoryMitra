import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Factory,
  Check,
  Smartphone,
  PackageSearch,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import './features.css';
export const metadata: Metadata = {
  title: 'Features & pricing',
  description:
    'FactoryMitra features for Pune MSME machine shops: asset register, preventive maintenance, work orders, spare parts, vendors, MTBF/MTTR reports. Plans from ₹2,499/month.',
  alternates: { canonical: '/features' },
};
// Indicative launch prices. See docs/decisions/007-pune-msme-market.md.
const plans = [
  {
    name: 'Starter',
    for: 'Job shops with up to 15 machines',
    price: '₹2,499',
    unit: '/ month',
    points: ['15 assets, 3 users', 'Work orders & PM schedules', 'Spare-part stock alerts', 'Mobile web access'],
    cta: 'Start free pilot',
  },
  {
    name: 'Growth',
    for: 'Tier-2 / Tier-3 suppliers, up to 60 machines',
    price: '₹5,999',
    unit: '/ month',
    points: ['60 assets, 12 users', 'Everything in Starter', 'Vendors & reorder lists', 'MTBF / MTTR & cost reports'],
    cta: 'Start free pilot',
    featured: true,
  },
  {
    name: 'Plant',
    for: 'Multi-unit MSMEs and larger plants',
    price: 'Custom',
    unit: '',
    points: ['Unlimited assets & users', 'Several MIDC units', 'Sensor (IoT) data import', 'Priority on-site support'],
    cta: 'Talk to us',
  },
];
const features = [
  {
    icon: Factory,
    tag: 'ASSET MANAGEMENT',
    title: 'Every asset. One record.',
    desc: 'See operating state, hours, condition samples, machine cell and maintenance events. Track each asset with a stable identifier.',
    points: ['Machine hierarchy and status', 'Operating-hour PM triggers', 'Service event history'],
  },
  {
    icon: ClipboardList,
    tag: 'WORK ORDER MANAGEMENT',
    title: 'Work that moves forward.',
    desc: 'Create a work order. Assign a technician. Start work. Record a safety review before you close it. Each transition follows a clear rule.',
    points: [
      'Priority and technician assignment',
      'Status-based task sequence',
      'Labor, parts and completion notes',
    ],
  },
  {
    icon: CalendarCheck,
    tag: 'PREVENTIVE MAINTENANCE',
    title: 'Plan ahead of a failure.',
    desc: 'Set run-hour service intervals for each machine. The demo shows tasks that are due. The operator can advance a deterministic simulation.',
    points: ['Run-hour rules', 'Due maintenance queue', 'PM completion updates the meter'],
  },
  {
    icon: PackageSearch,
    tag: 'SPARES & PROCUREMENT',
    title: 'Right part. Right time.',
    desc: 'Set minimum and maximum stock levels. Issue a part to an active job. Calculate a suggested reorder quantity from the stock position.',
    points: ['Stock thresholds', 'Work-order part consumption', 'Vendor-linked restocking signals'],
  },
  {
    icon: Truck,
    tag: 'VENDOR MANAGEMENT',
    title: 'Suppliers in the picture.',
    desc: 'Keep supplier contacts, sample service agreements, lead times and delivery performance in one location.',
    points: ['Supplier profiles', 'Illustrative SLA indicators', 'Parts-to-vendor mapping'],
  },
  {
    icon: Activity,
    tag: 'REPORTING & RELIABILITY',
    title: 'Make the numbers mean something.',
    desc: 'Calculate reliability KPIs with explicit inputs. Export work orders, inventory and maintenance events as CSV files.',
    points: ['MTBF and MTTR demo formulas', 'Downtime and repair costs', 'Traceable maintenance records'],
  },
];
export default function Features() {
  return (
    <>
      <div className="container inner-hero">
        <div className="eyebrow">FACTORYMITRA / PLATFORM</div>
        <h1>
          Purpose-built for the people who keep things running
          <span style={{ color: 'var(--orange)' }}>.</span>
        </h1>
        <p>
          Built for the owner who runs a VMC line in Bhosari, the maintenance in-charge in Chakan and the
          technician on the night shift. Start with the fundamentals. Move from breakdown repair to planned
          maintenance.
        </p>
        <Link href="/app" className="button primary">
          Explore the workspace <ArrowUpRight size={17} />
        </Link>
      </div>
      <section className="features-list container">
        {features.map(({ icon: Icon, tag, title, desc, points }, i) => (
          <article key={tag} className="feature-row">
            <div className="feature-symbol">
              <Icon size={43} strokeWidth={1.4} />
              <span>0{i + 1} / 06</span>
            </div>
            <div>
              <div className="eyebrow">{tag}</div>
              <h2>{title}</h2>
              <p>{desc}</p>
              <ul>
                {points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
      <section className="container feature-world">
        <div>
          <Smartphone size={32} />
          <h2>Made for the phone in the technician&apos;s pocket.</h2>
          <p>
            Technicians open their work orders, check spare-part stock and record the repair from the shop floor.
            The supervisor sees the update at once. No separate app install is necessary.
          </p>
        </div>
        <div>
          <ShieldCheck size={32} />
          <h2>Human safety stays with qualified teams.</h2>
          <p>
            FactoryMitra does not authorize maintenance, issue lockout permits or control production machines.
            A work order cannot close until the technician records the safety review, but your site LOTO
            procedure still applies.
          </p>
        </div>
      </section>
      <section className="container pricing" id="pricing" aria-labelledby="pricing-title">
        <div className="eyebrow">PRICING / BILLED IN INR, EXCLUDING GST</div>
        <h2 id="pricing-title">Priced for MSMEs. Cancel any month.</h2>
        <div className="pricing-grid">
          {plans.map((p) => (
            <article key={p.name} className={p.featured ? 'plan featured' : 'plan'}>
              {p.featured && <span className="plan-badge">MOST CHOSEN</span>}
              <h3>{p.name}</h3>
              <p className="plan-for">{p.for}</p>
              <p className="plan-price">
                <strong>{p.price}</strong>
                {p.unit && <span>{p.unit}</span>}
              </p>
              <ul>
                {p.points.map((x) => (
                  <li key={x}>
                    <Check size={15} /> {x}
                  </li>
                ))}
              </ul>
              <Link className={p.featured ? 'button primary' : 'button ghost'} href="/contact">
                {p.cta} <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
        <p className="plan-note">Every plan starts with a free 30-day pilot and on-site asset setup within Pune district.</p>
      </section>
      <section className="feature-bottom">
        <div className="container">
          <Wrench size={35} />
          <h2>See how a smarter workday feels.</h2>
          <p>Open the demo workspace with three simulated MIDC machine shops. No account is required.</p>
          <Link className="button light" href="/app">
            Launch the demo <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
