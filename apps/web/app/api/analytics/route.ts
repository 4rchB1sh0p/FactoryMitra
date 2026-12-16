import { NextRequest, NextResponse } from 'next/server';
// Minimal demonstration analytics: no external tracker and no permanent storage.
// For production, route to an audited privacy-respecting collector after consent.
export async function POST(request: NextRequest) {
  const data = await request.json().catch(() => ({}));
  if (typeof data.path !== 'string' || !data.path.startsWith('/') || data.path.length > 150)
    return NextResponse.json({ message: 'Invalid path' }, { status: 400 });
  return NextResponse.json({ ok: true, mode: 'no-storage-demo' });
}
