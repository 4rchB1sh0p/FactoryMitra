'use client';
import { useEffect, useState } from 'react';
export default function Consent() {
  const [choice, setChoice] = useState<string | null>('unread');
  useEffect(() => setChoice(localStorage.getItem('fm-consent')), []);
  function save(value: 'accepted' | 'rejected') {
    localStorage.setItem('fm-consent', value);
    setChoice(value);
  }
  if (choice !== null && choice !== 'unread') return null;
  return (
    <div className="consent" role="dialog" aria-label="Cookie preferences">
      <div>
        <strong>Privacy is part of the build.</strong>
        <p>
          FactoryMitra uses local settings. Optional anonymous page-view analytics run only after you accept.
          No advertising cookies.
        </p>
      </div>
      <div className="consent-actions">
        <button className="button ghost" onClick={() => save('rejected')}>
          Reject optional
        </button>
        <button className="button primary" onClick={() => save('accepted')}>
          Allow analytics
        </button>
      </div>
    </div>
  );
}
