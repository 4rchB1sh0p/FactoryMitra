import type { Snapshot } from './types';
export const API = process.env.NEXT_PUBLIC_API_BASE || '/backend';
export async function request<T>(
  path: string,
  tenant = 'americas',
  method = 'GET',
  payload?: unknown,
): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    method,
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', 'X-Demo-Tenant': tenant },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'The server did not respond.' }));
    throw new Error(error.message ?? `Request failed (${response.status})`);
  }
  return response.json();
}
export const getSnapshot = (tenant: string) => request<Snapshot>('/api/snapshot', tenant);
