import { NextRequest, NextResponse } from 'next/server';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { validateContact } from '@/lib/contact.mjs';

// Stores enquiries as JSON lines. In Docker the file lives on the `web-data` volume.
const LOG = process.env.CONTACT_LOG_PATH || '/tmp/factorymitra/enquiries.jsonl';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  // Honeypot: real users never fill the hidden "website" field.
  if (typeof body.website === 'string' && body.website) return NextResponse.json({ ok: true });
  const result = validateContact(body);
  if (!result.ok)
    return NextResponse.json({ message: 'Correct the marked fields.', errors: result.errors }, { status: 422 });
  try {
    await mkdir(dirname(LOG), { recursive: true });
    await appendFile(LOG, JSON.stringify({ ...result.value, receivedAt: new Date().toISOString() }) + '\n');
  } catch {
    return NextResponse.json({ message: 'We could not save your enquiry. Try again later.' }, { status: 503 });
  }
  console.log(`[contact] enquiry from ${result.value.company}`);
  return NextResponse.json({ ok: true });
}
