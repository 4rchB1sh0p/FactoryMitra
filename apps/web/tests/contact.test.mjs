import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../lib/contact.mjs';

const valid = {
  name: 'Sunil Patil',
  email: 'Owner@ShreePrecision.in',
  phone: '+91 98220 12345',
  company: 'Shree Precision, Bhosari',
  machines: '11-25',
  message: 'Spindles fail without warning on our VMCs.',
};

test('accepts a complete enquiry and normalises email', () => {
  const r = validateContact(valid);
  assert.equal(r.ok, true);
  assert.equal(r.value.email, 'owner@shreeprecision.in');
});

test('phone is optional', () => {
  assert.equal(validateContact({ ...valid, phone: '' }).ok, true);
});

test('reports one error per invalid field', () => {
  const r = validateContact({ name: 'A', email: 'nope', phone: 'abc', company: '', machines: '999', message: 'short' });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ['company', 'email', 'machines', 'message', 'name', 'phone']);
});

test('ignores non-string input safely', () => {
  const r = validateContact({ name: 42, email: null });
  assert.equal(r.ok, false);
  assert.equal(r.value.name, '');
});
