import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Privacy policy (demo)',
  description:
    'How the FactoryMitra prototype handles local preferences, simulation data and optional analytics.',
};
export default function Privacy() {
  return (
    <section className="container simple-page">
      <div className="eyebrow">DEMO POLICY / LAST UPDATED 16 DEC 2026</div>
      <h1>
        Privacy policy<span style={{ color: 'var(--orange)' }}>.</span>
      </h1>
      <article>
        <p>
          <strong>This is a prototype notice, not a final commercial privacy policy.</strong> FactoryMitra
          does not collect production machine data. The contact form validates fields in the browser and does
          not send the fields anywhere.
        </p>
        <h2>1. Demo information</h2>
        <p>
          The workspace uses synthetic assets, events, names and suppliers. Demo changes are in server memory.
          They are lost when the server restarts.
        </p>
        <h2>2. Local settings and cookies</h2>
        <p>
          The site stores a display-theme choice and an optional analytics-consent choice in localStorage.
          These settings help the site remember your choices. You can remove them in your browser settings.
        </p>
        <h2>3. Analytics</h2>
        <p>
          After you select “Allow analytics,” the browser makes a page-path POST request to the site's own
          analytics endpoint. The endpoint checks the path and discards it. It does not store user IDs,
          persistent events or IP addresses in application code. Hosting platforms can still create access
          logs. No analytics request is sent before consent.
        </p>
        <h2>4. Data controller and rights</h2>
        <p>
          A legal entity, postal contact address, DPO contact where required, retention schedule, subprocessor
          list, transfer basis and rights process must be specified by the real operator before public launch.
          No such entity is represented by this demo.
        </p>
        <h2>5. External content</h2>
        <p>
          The demo uses system font fallbacks and does not install an advertising SDK. A future operator must
          assess all external services before public release.
        </p>
      </article>
    </section>
  );
}
