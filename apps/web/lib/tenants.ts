// Demo shops. Keys must match MockFactory tenants in the .NET core library.
export const tenants = [
  { id: 'bhosari', name: 'MIDC Bhosari', shop: 'Precision turning & VMC shop' },
  { id: 'chakan', name: 'MIDC Chakan', shop: 'Auto-component machining' },
  { id: 'talegaon', name: 'MIDC Talegaon', shop: 'Fabrication & machining' },
] as const;
export type TenantId = (typeof tenants)[number]['id'];
export const DEFAULT_TENANT: TenantId = 'bhosari';
/** Default technician labour rate, INR per hour. Matches MockFactory.LaborRate. */
export const LABOR_RATE_INR = 450;
