'use client';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { MACHINE_BANDS, validateContact } from '@/lib/contact.mjs';

const empty = { name: '', email: '', phone: '', company: '', machines: '', message: '', website: '' };
type Field = keyof typeof empty;

export default function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: Field, v: string) => {
    setForm({ ...form, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: '' });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setServerError('');
    const check = validateContact(form);
    if (!check.ok) {
      setErrors(check.errors);
      document.getElementById(`cf-${Object.keys(check.errors)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.errors || {});
        setServerError(data.message || 'The server did not accept the enquiry. Try again.');
        return;
      }
      router.push('/thank-you');
    } catch {
      setServerError('No connection to the server. Check your network and try again.');
    } finally {
      setBusy(false);
    }
  }

  const control = (k: Field, label: string, input: ReactNode) => (
    <div className={errors[k] ? 'form-control has-error' : 'form-control'}>
      <label htmlFor={`cf-${k}`}>{label}</label>
      {input}
      {errors[k] && (
        <p className="field-error" id={`cf-${k}-error`} role="alert">
          {errors[k]}
        </p>
      )}
    </div>
  );
  const aria = (k: Field) => ({
    id: `cf-${k}`,
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `cf-${k}-error` : undefined,
  });

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="eyebrow">FREE PILOT · 30 DAYS</div>
      <h2>Book a shop-floor demo</h2>
      {control('name', 'Name', <input {...aria('name')} autoComplete="name" maxLength={100} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" />)}
      {control('email', 'Work email', <input {...aria('email')} type="email" autoComplete="email" maxLength={120} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="owner@yourcompany.in" />)}
      {control('phone', 'Mobile (optional)', <input {...aria('phone')} type="tel" autoComplete="tel" maxLength={18} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 98220 12345" />)}
      {control('company', 'Company / MIDC unit', <input {...aria('company')} autoComplete="organization" maxLength={120} value={form.company} onChange={(e) => set('company', e.target.value)} placeholder="e.g. Shree Precision Components, Bhosari" />)}
      {control(
        'machines',
        'Machines you maintain',
        <select {...aria('machines')} value={form.machines} onChange={(e) => set('machines', e.target.value)}>
          <option value="">Select a range</option>
          {MACHINE_BANDS.map((b) => (
            <option key={b} value={b}>
              {b} machines
            </option>
          ))}
        </select>,
      )}
      {control('message', 'What do you want to improve?', <textarea {...aria('message')} rows={4} maxLength={2000} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Example: our VMC spindles fail without warning and PM is tracked in a register." />)}
      <input className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => set('website', e.target.value)} name="website" />
      {serverError && (
        <p className="error-text" role="alert">
          {serverError}
        </p>
      )}
      <button disabled={busy} className="button primary">
        {busy ? (
          <>
            <LoaderCircle size={17} className="spin" /> Sending…
          </>
        ) : (
          <>
            Request my demo <ArrowRight size={17} />
          </>
        )}
      </button>
      <p className="form-note">We use your details only to answer this enquiry. See the privacy policy.</p>
    </form>
  );
}
