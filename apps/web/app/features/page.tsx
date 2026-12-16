import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Factory,
  Globe2,
  PackageSearch,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import './features.css';
export const metadata: Metadata = {
  title: 'Platform features',
  description:
    'Explore FactoryMitra asset monitoring, work orders, preventive plans, inventory, vendors, simulated analytics and mobile-first maintenance workflows.',
};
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
          Connected maintenance work for precision manufacturing. Start with the fundamentals. Keep the
          decisions visible. Move from a reactive process to a planned one.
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
          <Globe2 size={32} />
          <h2>Designed for many sites. Grounded in one plant.</h2>
          <p>
            The demo uses separate in-memory sample regions. A commercial multi-tenant product still requires
            authenticated access, persistent storage, audit records, disaster recovery and plant-specific
            integration.
          </p>
        </div>
        <div>
          <ShieldCheck size={32} />
          <h2>Human safety stays with qualified teams.</h2>
          <p>
            FactoryMitra does not authorize maintenance, issue lockout permits or control production machines.
            The safety checkbox is not evidence that a site procedure was completed.
          </p>
        </div>
      </section>
      <section className="feature-bottom">
        <div className="container">
          <Wrench size={35} />
          <h2>See how a smarter workday feels.</h2>
          <p>Open the simulated console. No account or machine connection is required.</p>
          <Link className="button light" href="/app">
            Launch the demo <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
