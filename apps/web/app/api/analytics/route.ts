import { NextRequest, NextResponse } from 'next/server';
import { record, summary } from '@/lib/analytics.mjs';

// First-party, consent-gated page-view analytics. Counts live in memory and reset on restart.
// GET requires ANALYTICS_TOKEN (Authorization: Bearer <token>) so only the operator can read totals.
export async function POST(request: NextRequest) {
  const data = await request.json().catch(() => ({}));
  if (!record(data?.path)) return NextResponse.json({ message: 'Invalid path' }, { status: 400 });
  return new NextResponse(null, { status: 204 });
}

export async function GET(request: NextRequest) {
  const token = process.env.ANALYTICS_TOKEN;
  if (!token || request.headers.get('authorization') !== `Bearer ${token}`)
    return NextResponse.json({ message: 'Not authorised.' }, { status: 401 });
  return NextResponse.json(summary());
}
