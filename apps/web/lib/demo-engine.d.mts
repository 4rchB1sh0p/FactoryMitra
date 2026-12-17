import type { Snapshot } from './types';
export interface CommandResult { ok: boolean; message: string }
export interface KeyValueStore { getItem(key: string): string | null; setItem(key: string, value: string): void }
export const LABOR_RATE: number;
export const TENANTS: Record<string, string>;
export const DEFAULT_TENANT: string;
export function resolveTenant(tenant: string | null | undefined): string;
export function createEngine(store: KeyValueStore): {
  read(tenant: string): Snapshot;
  tick(tenant: string): Snapshot;
  reset(tenant: string): Snapshot;
  create(tenant: string, input: unknown): CommandResult;
  update(tenant: string, id: string, change: unknown): CommandResult;
  consume(tenant: string, partId: string, input: unknown): CommandResult;
  handle(path: string, tenant: string, method?: string, payload?: unknown): { status: number; body: unknown };
};
