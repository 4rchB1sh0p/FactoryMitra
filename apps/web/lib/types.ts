export type AssetState = 'Running' | 'Warning' | 'Down' | 'PlannedStop';
export type OrderState = 'Open' | 'Assigned' | 'InProgress' | 'Completed';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export interface Asset {
  id: string;
  name: string;
  type: string;
  plant: string;
  cell: string;
  state: AssetState;
  runHours: number;
  pmEveryHours: number;
  lastPmHours: number;
  costPerDowntimeHour: number;
  vibrationMmS: number;
  temperatureC: number;
}
export interface Order {
  id: string;
  assetId: string;
  title: string;
  type: string;
  priority: Priority;
  state: OrderState;
  assignee: string;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  laborMinutes: number;
  laborRatePerHour: number;
  partsCost: number;
  note: string;
  safetyReviewed: boolean;
}
export interface Part {
  id: string;
  name: string;
  onHand: number;
  min: number;
  max: number;
  unitCost: number;
  vendorId: string;
}
export interface Vendor {
  id: string;
  name: string;
  typicalLeadDays: number;
  onTimePercent: number;
  contact: string;
  agreement: string;
}
export interface Event {
  id: string;
  assetId: string;
  orderId: string;
  action: string;
  at: string;
  downtimeMinutes: number;
  cost: number;
}
export interface Kpis {
  assetCount: number;
  running: number;
  openOrders: number;
  duePm: number;
  lowStockParts: number;
  mtbfHours: number | null;
  mttrHours: number | null;
  estimatedDowntimeCost: number;
  recordedMaintenanceCost: number;
}
export interface Snapshot {
  tenant: string;
  plant: string;
  mode: string;
  sampledAt: string;
  assets: Asset[];
  orders: Order[];
  parts: Part[];
  vendors: Vendor[];
  history: Event[];
  notifications: { id: string; level: string; message: string; assetId: string }[];
  kpis: Kpis;
}
