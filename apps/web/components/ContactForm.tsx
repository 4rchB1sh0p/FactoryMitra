'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
export default function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) {
      setError('Enter your name (at least two characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (form.company.trim().length < 2) {
      setError('Enter your company name.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Enter a message of at least ten characters.');
      return;
    }
    setBusy(true);
    setTimeout(() => router.push('/thank-you'), 350);
  }
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="eyebrow">PILOT DISCUSSION / DEMO</div>
      <h2>Share your requirements</h2>
      <label className="form-control">
        Name
        <input
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your full name"
        />
      </label>
      <label className="form-control">
        Work email
        <input
          type="email"
          autoComplete="email"
          maxLength={120}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@company.com"
        />
      </label>
      <label className="form-control">
        Company / plant
        <input
          maxLength={120}
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          placeholder="Company name"
        />
      </label>
      <label className="form-control">
        What do you want to improve?
        <textarea
          rows={5}
          maxLength={2000}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your maintenance workflow..."
        />
      </label>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      <div className="info-banner">
        Demonstration only: this form does not submit data to a server or contact a sales representative.
      </div>
      <button disabled={busy} className="button primary">
        {busy ? 'Validating…' : 'See confirmation'} <ArrowRight size={17} />
      </button>
    </form>
  );
}
