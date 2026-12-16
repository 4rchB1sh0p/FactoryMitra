import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Globe2,
  Layers3,
  PackageCheck,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import FactoryIllustration from '@/components/FactoryIllustration';
import EffectsLab from '@/components/EffectsLab';
import './home.css';
const capabilities = [
  {
    no: '01',
    icon: Factory,
    title: 'Asset intelligence',
    text: 'A clear record of every CNC, robot and utility. Track condition, usage hours and service history.',
  },
  {
    no: '02',
    icon: ClipboardCheck,
    title: 'Work order control',
    text: 'Create, assign, prioritize and close tasks with evidence and a safety review.',
  },
  {
    no: '03',
    icon: CalendarCheck,
    title: 'Maintenance on time',
    text: 'Schedule preventive work by operating hours. See what is due before it becomes urgent.',
  },
  {
    no: '04',
    icon: PackageCheck,
    title: 'Parts & purchasing',
    text: 'Follow stock levels, issue spare parts and calculate suggested purchase quantities.',
  },
  {
    no: '05',
    icon: ChartNoAxesCombined,
    title: 'Reliability that adds up',
    text: 'Understand downtime, repair time, spend and reliability with traceable calculations.',
  },
  {
    no: '06',
    icon: ShieldCheck,
    title: 'Built for shop-floor rigor',
    text: 'Clear status transitions, explicit limits and a record of completed work.',
  },
];
export const metadata: Metadata = {
  title: { absolute: 'FactoryMitra | Maintenance software (CMMS) for MSME machine shops in Pune' },
  description:
    'Cut unplanned downtime in your MIDC Pune machine shop. FactoryMitra plans preventive maintenance, tracks work orders, spares and vendors, and reports MTBF/MTTR. Free 30-day pilot.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text container">
          <div className="hero-copy">
            <span className="pill">
              <i /> CMMS FOR MIDC PUNE MACHINE SHOPS <ArrowUpRight size={13} />
            </span>
            <h1>
              Maintenance,
              <br />
              <em>without</em> the
              <br />
              guesswork<span>.</span>
            </h1>
            <p className="hero-tagline">A trusted companion for factory owners.</p>
            <p className="hero-description">
              Replace the breakdown register and the Excel PM sheet. Plan preventive maintenance, assign work
              orders, keep spares in stock and see MTBF and MTTR — on the office PC and the technician&apos;s
              phone.
            </p>
            <div className="hero-ctas">
              <Link href="/contact" className="button primary venom-cta">
                Book a free 30-day pilot <ArrowUpRight size={18} />
              </Link>
              <Link href="/app" className="button link-cta">
                Try the live demo <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-proof">
              <span>
                <CheckCircle2 size={15} /> From ₹2,499 per month
              </span>
              <span>
                <CheckCircle2 size={15} /> Works on any phone
              </span>
              <span>
                <CheckCircle2 size={15} /> On-site setup in Pune
              </span>
            </div>
          </div>
          <div className="hero-art">
            <FactoryIllustration />
          </div>
        </div>
        <div className="hero-bottom container">
          <span>DESIGNED FOR THE WORK THAT CAN&apos;T WAIT</span>
          <span className="hero-scroll">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>
      <section className="trust-strip">
        <div className="container trust-inner">
          <span>BUILT FOR PUNE&apos;S INDUSTRIAL BELT</span>
          <strong>BHOSARI</strong>
          <i>✳</i>
          <strong>PIMPRI-CHINCHWAD</strong>
          <i>✳</i>
          <strong>CHAKAN</strong>
          <i>✳</i>
          <strong>TALEGAON</strong>
          <i>✳</i>
          <strong>RANJANGAON</strong>
        </div>
      </section>
      <section className="intro-section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">01 / THE PROBLEM</div>
            <h2>
              Production doesn't wait.
              <br />
              <span>Neither should maintenance.</span>
            </h2>
          </div>
          <p>
            Paper records, reactive repairs and disconnected inventory cost more than time. They leave teams
            guessing when certainty matters.
          </p>
        </div>
        <div className="problem-grid">
          <div className="problem-feature">
            <div className="problem-number">01 / DOWNTIME</div>
            <div className="problem-visual">
              <div className="pulse-line">
                <Activity size={120} strokeWidth={0.65} />
              </div>
              <strong>
                Every minute
                <br />
                has a cost.
              </strong>
            </div>
            <p>Follow stoppages from the first report through repair and return to operation.</p>
          </div>
          <div className="problem-stack">
            <div>
              <span>02 / VISIBILITY</span>
              <h3>Know what needs attention. Before the shift starts.</h3>
              <p>One place for the status of every asset, overdue service and critical work order.</p>
            </div>
            <div>
              <span>03 / TRACEABILITY</span>
              <h3>Make maintenance history useful, not hard to find.</h3>
              <p>Turn completed jobs, labor and parts into a record that tells the whole story.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="capabilities-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">02 / THE PLATFORM</div>
              <h2>
                All the right tools.
                <br />
                <span>Nothing in the way.</span>
              </h2>
            </div>
            <p>
              Six connected capabilities. One calmer way to run maintenance for a 10-machine job shop or a
              60-machine Tier-2 supplier.
            </p>
          </div>
          <div className="capabilities-grid">
            {capabilities.map(({ no, icon: Icon, title, text }) => (
              <div className="capability-card" key={no}>
                <div className="cap-top">
                  <Icon size={28} strokeWidth={1.6} />
                  <span>{no} / 06</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ArrowUpRight className="cap-arrow" size={21} />
              </div>
            ))}
          </div>
          <div className="cap-cta">
            <span>Less firefighting. More forward planning.</span>
            <Link href="/features">
              See the platform <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="feature-spotlight container">
        <div className="spotlight-visual">
          <div className="spotlight-window">
            <div className="spotlight-top">
              <span>FM / WORKSPACE</span>
              <span>● SIMULATION ACTIVE</span>
            </div>
            <div className="mock-layout">
              <div className="mock-sidebar">
                <b>FM.</b>
                <span>▦</span>
                <span>▤</span>
                <span>◫</span>
                <span>◉</span>
              </div>
              <div className="mock-main">
                <span className="mock-label">OPERATIONS OVERVIEW</span>
                <h3>
                  A clearer picture
                  <br />
                  of your plant.
                </h3>
                <div className="mock-stats">
                  <div>
                    <small>UPTIME STATUS</small>
                    <strong>04/06</strong>
                    <i />
                  </div>
                  <div>
                    <small>OPEN WORK ORDERS</small>
                    <strong>04</strong>
                    <i />
                  </div>
                  <div>
                    <small>PM TASKS DUE</small>
                    <strong>02</strong>
                    <i />
                  </div>
                </div>
                <div className="mock-chart">
                  <span className="mock-chart-title">EQUIPMENT SIGNALS</span>
                  <svg viewBox="0 0 330 85" role="img" aria-label="Illustrative asset condition line chart">
                    <path
                      d="M0 50 L30 40 L60 46 L90 28 L120 39 L150 17 L180 36 L210 24 L240 32 L270 12 L300 20 L330 5"
                      fill="none"
                      stroke="#96ac89"
                      strokeWidth="3"
                    />
                    <path
                      d="M0 50 L30 40 L60 46 L90 28 L120 39 L150 17 L180 36 L210 24 L240 32 L270 12 L300 20 L330 5 L330 85 L0 85Z"
                      fill="#96ac8930"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="spotlight-sticker">
            <Layers3 size={20} />
            <div>
              ONE VIEW
              <br />
              <strong>ALL ASSETS</strong>
            </div>
          </div>
        </div>
        <div className="spotlight-copy">
          <div className="eyebrow">03 / A CONNECTED WORKSPACE</div>
          <h2>
            The shop floor,
            <br />
            in focus<span>.</span>
          </h2>
          <p>
            Give the shift leader the whole picture and the technician only what they need. Every demo action
            changes the same in-memory plant data.
          </p>
          <div className="spotlight-points">
            <span>
              <CheckCircle2 size={17} /> Guided work-order life cycle
            </span>
            <span>
              <CheckCircle2 size={17} /> Asset-by-asset service history
            </span>
            <span>
              <CheckCircle2 size={17} /> Deterministic maintenance simulation
            </span>
          </div>
          <Link href="/app" className="button primary">
            Enter the workspace <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <EffectsLab />
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow">MADE FOR THE PEOPLE WHO KEEP THINGS MOVING</div>
            <h2>
              Make every
              <br />
              shift count<span>.</span>
            </h2>
            <p>The machine shop moves fast. Your maintenance platform should move with it.</p>
            <div className="cta-buttons">
              <Link href="/app" className="button light">
                Try the interactive demo <ArrowUpRight size={18} />
              </Link>
              <Link href="/contact" className="button ghost">
                Discuss a pilot <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="cta-orbit" aria-hidden="true">
            <div className="orbit-ring a" />
            <div className="orbit-ring b" />
            <div className="orbit-core">
              <Wrench size={60} strokeWidth={1} />
            </div>
            <span className="orbit-label label-1">
              <Activity size={15} /> MONITOR
            </span>
            <span className="orbit-label label-2">
              <Globe2 size={15} /> CONNECT
            </span>
            <span className="orbit-label label-3">
              <CheckCircle2 size={15} /> IMPROVE
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
