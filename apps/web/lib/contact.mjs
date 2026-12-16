/** Contact-form validation shared by the browser form and the /api/contact route. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s-]{7,16}$/;

export const MACHINE_BANDS = ['1-10', '11-25', '26-60', '60+'];

/**
 * @param {Record<string, unknown>} input
 * @returns {{ ok: boolean, errors: Record<string, string>, value: Record<string, string> }}
 */
export function validateContact(input) {
  const s = (k) => (typeof input?.[k] === 'string' ? input[k].trim() : '');
  const value = {
    name: s('name'),
    email: s('email').toLowerCase(),
    phone: s('phone'),
    company: s('company'),
    machines: s('machines'),
    message: s('message'),
  };
  const errors = {};
  if (value.name.length < 2 || value.name.length > 100) errors.name = 'Enter your name (2 to 100 characters).';
  if (!EMAIL.test(value.email) || value.email.length > 120) errors.email = 'Enter a valid work email address.';
  if (value.phone && !PHONE.test(value.phone)) errors.phone = 'Enter a valid phone number, for example +91 98220 12345.';
  if (value.company.length < 2 || value.company.length > 120) errors.company = 'Enter your company or plant name.';
  if (!MACHINE_BANDS.includes(value.machines)) errors.machines = 'Select how many machines you maintain.';
  if (value.message.length < 10 || value.message.length > 2000)
    errors.message = 'Describe your maintenance need in 10 to 2000 characters.';
  return { ok: Object.keys(errors).length === 0, errors, value };
}
