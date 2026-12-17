import type { Snapshot } from './types';
import { createEngine, type KeyValueStore } from './demo-engine.mjs';

// 'server': calls go to the .NET API through the /backend rewrite (Docker deployment).
// 'browser': no API is configured (for example on Vercel), so the demo engine runs in the visitor's browser.
export const BACKEND_MODE = process.env.NEXT_PUBLIC_BACKEND === 'server' ? 'server' : 'browser';
export const API = process.env.NEXT_PUBLIC_API_BASE || '/backend';

const memory = new Map<string, string>();
const fallbackStore: KeyValueStore = { getItem: (k: string) => memory.get(k) ?? null, setItem: (k: string, v: string) => void memory.set(k, v) };
let engine: ReturnType<typeof createEngine> | undefined;
function browserEngine() {
  if (!engine) {
    let store: KeyValueStore = fallbackStore;
    try {
      if (typeof window !== 'undefined' && window.localStorage) store = window.localStorage;
    } catch {
      /* storage blocked: keep the demo in memory */
    }
    engine = createEngine(store);
  }
  return engine;
}

export async function request<T>(path: string, tenant = 'bhosari', method = 'GET', payload?: unknown): Promise<T> {
  if (BACKEND_MODE === 'browser') {
    await new Promise((resolve) => setTimeout(resolve, 120)); // keep the loading states visible
    const result = browserEngine().handle(path, tenant, method, payload === undefined ? undefined : JSON.parse(JSON.stringify(payload)));
    if (result.status >= 400) throw new Error((result.body as { message?: string }).message ?? `Request failed (${result.status})`);
    return result.body as T;
  }
  const response = await fetch(`${API}${path}`, { method, cache: 'no-store', headers: { 'Content-Type': 'application/json', 'X-Demo-Tenant': tenant }, body: payload === undefined ? undefined : JSON.stringify(payload) });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'The server did not respond.' }));
    throw new Error(error.message ?? `Request failed (${response.status})`);
  }
  return response.json();
}
export const getSnapshot = (tenant: string) => request<Snapshot>('/api/snapshot', tenant);
