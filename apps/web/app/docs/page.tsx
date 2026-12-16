import type { Metadata } from 'next';
import Link from 'next/link';
import './docs.css';
export const metadata: Metadata = {
  title: 'User manual (ASD-STE100)',
  description:
    'FactoryMitra user manual in ASD-STE100 Simplified Technical English: work orders, preventive maintenance, spare parts, MTBF/MTTR rules and safety notes.',
  alternates: { canonical: '/docs' },
};
const tasks = [
  {
    title: 'Start the demonstration',
    steps: [
      'Open the workspace.',
      'Select a demo shop (MIDC Bhosari, Chakan or Talegaon).',
      'Read the asset status and the work-order queue.',
      'Select Reset to restore the initial data.',
    ],
  },
  {
    title: 'Create and close a work order',
    steps: [
      'Select Create work order.',
      'Select the asset.',
      'Enter the task title and priority.',
      'Assign a technician and create the order.',
      'Open the order and select Start work.',
      'Enter the labor minutes and a note.',
      'Record the safety review.',
      'Select Complete & record.',
    ],
  },
  {
    title: 'Issue a spare part',
    steps: [
      'Open Spare parts.',
      'Select Issue for the part.',
      'Enter a positive quantity.',
      'Select an active work order.',
      'Select Issue stock.',
      'Check the new stock level.',
    ],
  },
  {
    title: 'Read the preventive maintenance schedule',
    steps: [
      'Open Preventive plans.',
      'Read the machine run hours and the service interval.',
      'Find machines with status Due.',
      'Select Advance 15 min to run a mock update.',
      'Complete a preventive work order to update the service meter.',
    ],
  },
];
export default function Docs() {
  return (
    <>
      <section className="container inner-hero">
        <div className="eyebrow">DOCUMENTATION / CONTROLLED ENGLISH</div>
        <h1>
          Clear instructions. Safer decisions<span style={{ color: 'var(--orange)' }}>.</span>
        </h1>
        <p>
          This online guide uses short, direct sentences in the style of ASD-STE100 Simplified Technical
          English. It has not been checked or certified for full ASD-STE100 compliance.
        </p>
        <a className="button primary" href="/manual.html" target="_blank" rel="noreferrer">
          Open the full HTML manual ↗
        </a>
      </section>
      <section className="container docs-layout">
        <div className="doc-notice">
          <strong>IMPORTANT SAFETY NOTICE</strong>
          <p>
            Do not use the demonstration to control machines or approve a safe work permit. Apply your site's
            safety procedure. Only qualified personnel can release equipment for maintenance.
          </p>
        </div>
        <div className="doc-procedures">
          {tasks.map((t, i) => (
            <article key={t.title}>
              <div className="eyebrow">PROCEDURE 0{i + 1}</div>
              <h2>{t.title}</h2>
              <ol>
                {t.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="doc-notice alternate">
          <strong>METRIC RULES</strong>
          <p>
            MTBF = recorded operating hours ÷ corrective failure count. MTTR = completed corrective repair
            labor hours ÷ completed corrective repairs. The demo does not separate active repair from waiting
            time for all events. A blank denominator gives “N/A,” not zero.
          </p>
        </div>
        <p className="docs-contact">
          For deployment requirements, see the README and the decision files in the repository.{' '}
          <Link href="/features">Return to platform features →</Link>
        </p>
      </section>
    </>
  );
}
