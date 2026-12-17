'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ElementType, ReactNode } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Boxes,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Download,
  Factory,
  History,
  LayoutDashboard,
  Package,
  Play,
  Plus,
  RefreshCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  TriangleAlert,
  Truck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { BACKEND_MODE, getSnapshot, request } from '@/lib/api';
import { DEFAULT_TENANT, LABOR_RATE_INR, tenants } from '@/lib/tenants';
import type { Snapshot, Asset, Order, Part } from '@/lib/types';
type Tab = 'overview' | 'assets' | 'orders' | 'pm' | 'inventory' | 'vendors' | 'analytics' | 'history';
const tabs: { id: Tab; name: string; icon: ElementType }[] = [
  { id: 'overview', name: 'Overview', icon: LayoutDashboard },
  { id: 'assets', name: 'Assets', icon: Factory },
  { id: 'orders', name: 'Work orders', icon: ClipboardList },
  { id: 'pm', name: 'Preventive plans', icon: CalendarDays },
  { id: 'inventory', name: 'Spare parts', icon: Boxes },
  { id: 'vendors', name: 'Vendors', icon: Truck },
  { id: 'analytics', name: 'Analytics', icon: Activity },
  { id: 'history', name: 'Maintenance history', icon: History },
];
const money = (v: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v);
const badge = (s: string) => (
  <span className={`status-badge status-${s.toLowerCase().replace(/\s|_/g, '')}`}>
    <i />
    {s.replace('InProgress', 'In progress').replace('PlannedStop', 'Planned stop')}
  </span>
);
export default function Workspace() {
  const [tenant, setTenant] = useState<string>(DEFAULT_TENANT);
  const [tab, setTab] = useState<Tab>('overview');
  const [data, setData] = useState<Snapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState<Order | null>(null);
  const [newOrder, setNewOrder] = useState({
    assetId: 'CNC-101',
    title: '',
    type: 'Preventive',
    priority: 'Medium',
    assignee: '',
  });
  const [formError, setFormError] = useState('');
  const [assignee, setAssignee] = useState('');
  const [review, setReview] = useState(false);
  const [minutes, setMinutes] = useState('60');
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [partOrder, setPartOrder] = useState('WO-101');
  const [issuePart, setIssuePart] = useState<Part | null>(null);
  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setData(await getSnapshot(tenant));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [tenant]);
  useEffect(() => {
    refresh();
  }, [refresh]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 4200);
    return () => clearTimeout(id);
  }, [toast]);
  const mutation = async (path: string, payload?: unknown) => {
    setBusy(true);
    setFormError('');
    try {
      const result = await request<{ message?: string } | Snapshot>(path, tenant, 'POST', payload);
      setData(await getSnapshot(tenant));
      setToast('message' in result ? result.message || 'Saved' : 'Simulation updated.');
      setSelected(null);
      setModal(false);
      return true;
    } catch (e) {
      setFormError((e as Error).message);
      return false;
    } finally {
      setBusy(false);
    }
  };
  const filteredAssets = useMemo(
    () =>
      data?.assets.filter((x) =>
        `${x.name} ${x.id} ${x.cell}`.toLowerCase().includes(search.toLowerCase()),
      ) || [],
    [data, search],
  );
  const filteredOrders = useMemo(
    () =>
      data?.orders.filter((x) =>
        `${x.title} ${x.id} ${x.assetId} ${x.assignee}`.toLowerCase().includes(search.toLowerCase()),
      ) || [],
    [data, search],
  );
  const csv = (rows: Record<string, unknown>[], name: string) => {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const escape = (v: unknown) =>
      `"${String(v ?? '')
        .replace(/^[=+@\-]/, '\t$&')
        .replace(/"/g, '""')}"`;
    const content = [keys.join(','), ...rows.map((r) => keys.map((k) => escape(r[k])).join(','))].join(
      '\r\n',
    );
    const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };
  function details(o: Order) {
    setSelected(o);
    setAssignee(o.assignee);
    setNotes(o.note);
    setMinutes(String(o.laborMinutes || 60));
    setReview(false);
    setFormError('');
  }
  const tableOrders = (rows: Order[]) => (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Order / task</th>
            <th>Asset</th>
            <th>Priority</th>
            <th>Assignee</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.id}>
              <td>
                <strong>{o.id}</strong>
                <small>{o.title}</small>
              </td>
              <td>{o.assetId}</td>
              <td>
                <span className={`priority priority-${o.priority.toLowerCase()}`}>{o.priority}</span>
              </td>
              <td>{o.assignee || 'Unassigned'}</td>
              <td>{badge(o.state)}</td>
              <td>
                <button className="text-button" onClick={() => details(o)}>
                  Manage <ArrowUpRight size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <div className="empty">No work orders match this view.</div>}
    </div>
  );
  return (
    <>
      <div className="workspace">
        <aside className="work-sidebar">
          <div className="work-sidebar-head">
            <span className="sidebar-avatar">FM</span>
            <div>
              <strong>FactoryMitra</strong>
              <small>OPERATIONS CONSOLE</small>
            </div>
          </div>
          <div className="work-plant">
            <span className="work-plant-icon">
              <Factory size={21} />
            </span>
            <div>
              <small>ACTIVE DEMO SITE</small>
              <strong>
                {tenants.find((t) => t.id === tenant)?.name}
              </strong>
            </div>
            <ChevronDown size={15} />
          </div>
          <div className="nav-label">WORKSPACE</div>
          <nav className="work-tabs" aria-label="Workspace sections">
            {tabs.map((t) => (
              <button
                key={t.id}
                className={tab === t.id ? 'active' : ''}
                onClick={() => {
                  setTab(t.id);
                  setSearch('');
                }}
              >
                <t.icon size={18} />
                {t.name}
                {t.id === 'orders' && data ? <span className="tab-count">{data.kpis.openOrders}</span> : null}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="status-box">
              <span>
                <i /> DEMO MODE ONLINE
              </span>
              <p>
                {BACKEND_MODE === 'server'
                  ? 'Data is simulated in memory. No live machine connection.'
                  : 'Data is simulated in your browser. No live machine connection.'}
              </p>
            </div>
            <div className="user-chip">
              <span>FM</span>
              <div>
                <strong>Plant operator</strong>
                <small>Demo administrator</small>
              </div>
            </div>
          </div>
        </aside>
        <div className="work-content">
          <div className="work-topbar">
            <div className="breadcrumb">
              WORKSPACE <span>/</span> {tabs.find((t) => t.id === tab)?.name.toUpperCase()}
            </div>
            <div className="work-top-actions">
              <span className="mock-pill">
                <span /> MOCK DATA ONLY
              </span>
              <button
                title="Reset demo data"
                aria-label="Reset demo data"
                className="icon-button"
                disabled={busy || loading}
                onClick={() => {
                  if (window.confirm('Reset this demo site to its initial data?'))
                    mutation('/api/simulate/reset');
                }}
              >
                <RefreshCcw size={16} />
              </button>
              <button
                title="Notifications"
                aria-label="View notifications"
                className="icon-button bell-button"
                onClick={() => {
                  setTab('overview');
                  document.getElementById('alerts')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Bell size={17} />
                {data && data.notifications.length > 0 && <i />}
              </button>
              <span className="user-dot">FM</span>
            </div>
          </div>
          <div className="work-body">
            <div className="work-heading">
              <div>
                <div className="work-kicker">
                  {data?.plant || 'DEMONSTRATION PLANT'} <span> / </span>{' '}
                  {data?.sampledAt
                    ? new Date(data.sampledAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        timeZone: 'Asia/Kolkata',
                      })
                    : '—'}
                </div>
                <h1>
                  {tab === 'overview' ? 'Namaste, plant team' : tabs.find((t) => t.id === tab)?.name}
                  <span className="work-h1-dot">.</span>
                </h1>
                <p>
                  {tab === 'overview'
                    ? 'Here is what your maintenance operation needs today.'
                    : tab === 'assets'
                      ? 'Know the condition and maintenance profile of every machine.'
                      : tab === 'orders'
                        ? 'Assign, progress and close work without losing context.'
                        : tab === 'pm'
                          ? 'Use equipment run hours to plan the next intervention.'
                          : tab === 'inventory'
                            ? 'Track stock thresholds, issue spare parts and prepare restocking.'
                            : tab === 'vendors'
                              ? 'Review supplier terms and illustrative performance.'
                              : tab === 'analytics'
                                ? 'Maintenance metrics built from the same sample records.'
                                : 'Every completed event, linked to its machine and order.'}
                </p>
              </div>
              <div className="heading-tools">
                <select
                  aria-label="Select demo machine shop"
                  value={tenant}
                  onChange={(e) => setTenant(e.target.value)}
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} · demo
                    </option>
                  ))}
                </select>
                <button
                  className="button work-button"
                  disabled={busy}
                  onClick={() => {
                    setTab('orders');
                    setModal(true);
                    setFormError('');
                  }}
                >
                  <Plus size={16} /> Create work order
                </button>
              </div>
            </div>
            {error && (
              <div className="app-error" role="alert">
                <TriangleAlert size={17} />
                <span>
                  {error.replace(/\.+$/, '')}.{' '}
                  {BACKEND_MODE === 'server' ? 'Start the .NET API container and try again.' : 'Reload the page and try again.'}
                </span>
                <button onClick={refresh}>Retry</button>
              </div>
            )}
            {loading ? (
              <div className="skeleton-grid" role="status" aria-label="Loading simulated factory data">
                {Array.from({ length: 4 }, (_, i) => (
                  <div className="skeleton" key={i} />
                ))}
              </div>
            ) : (
              data && (
                <>
                  {tab === 'overview' && (
                    <>
                      <div className="kpi-grid">
                        <Kpi
                          label="RUNNING ASSETS"
                          value={`${data.kpis.running} / ${data.kpis.assetCount}`}
                          change="Shop floor status"
                          icon={<Factory size={19} />}
                          tone="green"
                        />
                        <Kpi
                          label="OPEN WORK ORDERS"
                          value={String(data.kpis.openOrders).padStart(2, '0')}
                          change="In current queue"
                          icon={<ClipboardList size={19} />}
                          tone="amber"
                        />
                        <Kpi
                          label="PM TASKS DUE"
                          value={String(data.kpis.duePm).padStart(2, '0')}
                          change="Usage-based trigger"
                          icon={<CalendarDays size={19} />}
                          tone="amber"
                        />
                        <Kpi
                          label="EST. DOWNTIME COST"
                          value={money(data.kpis.estimatedDowntimeCost)}
                          change="From sample events"
                          icon={<TrendingUp size={19} />}
                          tone="red"
                        />
                      </div>
                      <div className="dashboard-grid">
                        <section className="work-panel asset-panel">
                          <div className="panel-title">
                            <div>
                              <h2>
                                Machine status <span className="title-muted">/ live simulation</span>
                              </h2>
                              <p>Condition snapshots and operating hours</p>
                            </div>
                            <button className="text-button" onClick={() => setTab('assets')}>
                              View all <ArrowUpRight size={15} />
                            </button>
                          </div>
                          <div className="machine-list">
                            {data.assets.map((a) => (
                              <div className="machine-row" key={a.id}>
                                <div className="machine-icon">
                                  <Factory size={21} />
                                </div>
                                <div className="machine-ident">
                                  <strong>{a.name}</strong>
                                  <span>
                                    {a.id} · {a.cell}
                                  </span>
                                </div>
                                {badge(a.state)}
                                <div className="machine-vibration">
                                  <strong>{a.vibrationMmS.toFixed(1)}</strong>
                                  <small>mm/s vib.</small>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                        <section className="work-panel alerts-panel" id="alerts">
                          <div className="panel-title">
                            <div>
                              <h2>Needs attention</h2>
                              <p>{data.notifications.length} actionable signals</p>
                            </div>
                            <Bell size={19} />
                          </div>
                          <div className="alert-list">
                            {data.notifications.slice(0, 6).map((n) => (
                              <div className="alert-item" key={n.id}>
                                <span className={n.level === 'critical' ? 'alert-icon danger' : 'alert-icon'}>
                                  <TriangleAlert size={16} />
                                </span>
                                <div>
                                  <strong>
                                    {n.level === 'critical' ? 'Attention required' : 'Service due'}
                                  </strong>
                                  <p>{n.message}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>
                      <section className="work-panel orders-panel">
                        <div className="panel-title">
                          <div>
                            <h2>Work order board</h2>
                            <p>Your latest maintenance tasks</p>
                          </div>
                          <button className="text-button" onClick={() => setTab('orders')}>
                            Manage all orders <ArrowUpRight size={15} />
                          </button>
                        </div>
                        {tableOrders(data.orders.slice(0, 5))}
                      </section>
                    </>
                  )}
                  {tab === 'assets' && (
                    <>
                      <div className="work-toolbar">
                        <SearchBox value={search} change={setSearch} placeholder="Search assets or cells" />
                        <span>{filteredAssets.length} assets</span>
                      </div>
                      <div className="asset-card-grid">
                        {filteredAssets.map((a) => (
                          <article className="asset-card" key={a.id}>
                            <div className="asset-card-top">
                              <span className="asset-graphic">
                                <Factory size={32} strokeWidth={1.4} />
                              </span>
                              {badge(a.state)}
                            </div>
                            <div className="asset-number">
                              {a.id} / {a.cell.toUpperCase()}
                            </div>
                            <h3>{a.name}</h3>
                            <p>{a.type}</p>
                            <div className="asset-metrics">
                              <div>
                                <small>OPERATING HOURS</small>
                                <strong>{a.runHours.toLocaleString()}</strong>
                              </div>
                              <div>
                                <small>TEMPERATURE</small>
                                <strong>{a.temperatureC.toFixed(1)} °C</strong>
                              </div>
                              <div>
                                <small>VIBRATION</small>
                                <strong>{a.vibrationMmS.toFixed(1)} mm/s</strong>
                              </div>
                              <div>
                                <small>HISTORY EVENTS</small>
                                <strong>{data.history.filter((h) => h.assetId === a.id).length}</strong>
                              </div>
                            </div>
                            <div className="asset-card-bottom">
                              <span>
                                {a.runHours - a.lastPmHours} / {a.pmEveryHours} h since PM
                              </span>
                              <button
                                className="text-button"
                                onClick={() => {
                                  setTab('history');
                                  setSearch(a.id);
                                }}
                              >
                                View history →
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  )}
                  {tab === 'orders' && (
                    <section className="work-panel">
                      <div className="panel-title">
                        <div>
                          <h2>Maintenance queue</h2>
                          <p>All corrective, preventive and inspection tasks</p>
                        </div>
                        <button
                          className="text-button"
                          onClick={() =>
                            csv(
                              data.orders as unknown as Record<string, unknown>[],
                              'factorymitra-orders.csv',
                            )
                          }
                        >
                          <Download size={15} /> Export CSV
                        </button>
                      </div>
                      <div className="work-toolbar">
                        <SearchBox
                          value={search}
                          change={setSearch}
                          placeholder="Search orders, assignees, assets"
                        />
                        <span>{filteredOrders.length} records</span>
                      </div>
                      {tableOrders(filteredOrders)}
                    </section>
                  )}
                  {tab === 'pm' && (
                    <>
                      <div className="section-note">
                        <CalendarDays size={18} />
                        <div>
                          <strong>Usage-based scheduling simulation</strong>
                          <p>
                            Service becomes due when (current run hours − hours at last service) ≥ service
                            interval. Click “Advance simulation” to increase hours on running assets.
                          </p>
                        </div>
                        <button
                          className="button work-button"
                          disabled={busy}
                          onClick={() => mutation('/api/simulate/tick')}
                        >
                          <Play size={15} /> Advance 15 min
                        </button>
                      </div>
                      <div className="work-panel">
                        <div className="panel-title">
                          <div>
                            <h2>Preventive service schedule</h2>
                            <p>Machine-hour trigger, not calendar prediction</p>
                          </div>
                          <span className="mini-pill">{data.kpis.duePm} DUE NOW</span>
                        </div>
                        <div className="table-scroll">
                          <table>
                            <thead>
                              <tr>
                                <th>Machine</th>
                                <th>Hours since service</th>
                                <th>Interval</th>
                                <th>Next service at</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {data.assets.map((a) => (
                                <tr key={a.id}>
                                  <td>
                                    <strong>{a.id}</strong>
                                    <small>{a.name}</small>
                                  </td>
                                  <td>{a.runHours - a.lastPmHours} h</td>
                                  <td>{a.pmEveryHours} h</td>
                                  <td>{a.lastPmHours + a.pmEveryHours} h</td>
                                  <td>
                                    {badge(
                                      a.runHours - a.lastPmHours >= a.pmEveryHours ? 'Due' : 'Scheduled',
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  )}
                  {tab === 'inventory' && (
                    <>
                      <div className="kpi-grid mini">
                        <Kpi
                          label="STOCK ITEMS"
                          value={`${data.parts.length}`}
                          change="Sample catalog"
                          icon={<Boxes size={18} />}
                          tone="green"
                        />
                        <Kpi
                          label="BELOW / AT MINIMUM"
                          value={`${data.kpis.lowStockParts}`}
                          change="Restocking signals"
                          icon={<TriangleAlert size={18} />}
                          tone="red"
                        />
                        <Kpi
                          label="STOCK VALUE"
                          value={money(data.parts.reduce((s, p) => s + p.onHand * p.unitCost, 0))}
                          change="Sample list valuation"
                          icon={<Package size={18} />}
                          tone="green"
                        />
                      </div>
                      <section className="work-panel">
                        <div className="panel-title">
                          <div>
                            <h2>Spare parts & consumables</h2>
                            <p>Min/max stock policy and controlled issue to active orders</p>
                          </div>
                          <button
                            className="text-button"
                            onClick={() =>
                              csv(
                                data.parts.map((p) => ({ ...p, reorder: Math.max(0, p.max - p.onHand) })),
                                'factorymitra-inventory.csv',
                              )
                            }
                          >
                            <Download size={15} /> Export CSV
                          </button>
                        </div>
                        <div className="table-scroll">
                          <table>
                            <thead>
                              <tr>
                                <th>Part</th>
                                <th>On hand</th>
                                <th>Limits</th>
                                <th>Unit cost</th>
                                <th>Reorder suggestion</th>
                                <th>Issue part</th>
                              </tr>
                            </thead>
                            <tbody>
                              {data.parts.map((p) => (
                                <tr key={p.id}>
                                  <td>
                                    <strong>{p.name}</strong>
                                    <small>{p.id}</small>
                                  </td>
                                  <td>
                                    <strong>{p.onHand}</strong>
                                    {p.onHand <= p.min && <small className="warning-text">LOW STOCK</small>}
                                  </td>
                                  <td>
                                    {p.min} – {p.max}
                                  </td>
                                  <td>{money(p.unitCost)}</td>
                                  <td>{p.onHand <= p.min ? `${p.max - p.onHand} units` : '—'}</td>
                                  <td>
                                    <button
                                      className="text-button"
                                      onClick={() => {
                                        setQuantity('1');
                                        setPartOrder(
                                          data.orders.find((o) => o.state !== 'Completed')?.id || '',
                                        );
                                        setFormError('');
                                        setIssuePart(p);
                                      }}
                                    >
                                      Issue <ArrowRight size={14} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    </>
                  )}
                  {tab === 'vendors' && (
                    <div className="vendor-grid">
                      {data.vendors.map((v) => (
                        <div className="work-panel vendor-card" key={v.id}>
                          <div className="vendor-top">
                            <span className="vendor-icon">
                              <Truck size={23} />
                            </span>
                            <span className="mini-pill">SAMPLE DATA</span>
                          </div>
                          <h2>{v.name}</h2>
                          <p>{v.agreement}</p>
                          <div className="vendor-metrics">
                            <div>
                              <small>TYPICAL LEAD TIME</small>
                              <strong>{v.typicalLeadDays} days</strong>
                            </div>
                            <div>
                              <small>ON-TIME DELIVERY</small>
                              <strong>{v.onTimePercent.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <span className="vendor-contact">{v.contact}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {tab === 'analytics' && (
                    <>
                      <div className="kpi-grid">
                        <Kpi
                          label="MTBF (DEMO COHORT)"
                          value={
                            data.kpis.mtbfHours === null ? 'N/A' : `${data.kpis.mtbfHours.toLocaleString()} h`
                          }
                          change="Run hours ÷ failures"
                          icon={<Clock3 size={19} />}
                          tone="green"
                        />
                        <Kpi
                          label="MTTR (CORRECTIVE)"
                          value={data.kpis.mttrHours === null ? 'N/A' : `${data.kpis.mttrHours} h`}
                          change="Repair labor hours ÷ repairs"
                          icon={<Wrench size={19} />}
                          tone="amber"
                        />
                        <Kpi
                          label="RECORDED REPAIR COST"
                          value={money(data.kpis.recordedMaintenanceCost)}
                          change="Completed WO labor + parts"
                          icon={<TrendingUp size={19} />}
                          tone="green"
                        />
                        <Kpi
                          label="EST. DOWNTIME COST"
                          value={money(data.kpis.estimatedDowntimeCost)}
                          change="Event hours × asset rate"
                          icon={<ArrowDownRight size={19} />}
                          tone="red"
                        />
                      </div>
                      <div className="analytics-grid">
                        <section className="work-panel">
                          <div className="panel-title">
                            <h2>Asset condition profile</h2>
                            <span className="mini-pill">MOCK SIGNALS</span>
                          </div>
                          <div className="bar-list">
                            {data.assets.map((a) => (
                              <div key={a.id}>
                                <div>
                                  <span>{a.id}</span>
                                  <strong>{a.vibrationMmS.toFixed(1)} mm/s</strong>
                                </div>
                                <span className="bar-track">
                                  <span style={{ width: `${Math.min(100, (a.vibrationMmS / 10) * 100)}%` }} />
                                </span>
                              </div>
                            ))}
                          </div>
                        </section>
                        <section className="work-panel">
                          <div className="panel-title">
                            <h2>KPI method</h2>
                            <ShieldCheck size={18} />
                          </div>
                          <p className="method-copy">
                            These are sample estimates, not certified reliability metrics. MTBF uses all
                            listed asset run hours divided by the count of corrective work orders. MTTR uses
                            recorded labor time for completed corrective orders, not elapsed wall-clock
                            downtime. Undefined denominators produce N/A. Cohort selection and failure coding
                            must be validated before use in production.
                          </p>
                          <div className="section-note compact">
                            No AI model, IoT feed, or predictive engine is active in this prototype.
                          </div>
                        </section>
                      </div>
                    </>
                  )}
                  {tab === 'history' && (
                    <section className="work-panel">
                      <div className="panel-title">
                        <div>
                          <h2>Recorded maintenance events</h2>
                          <p>Completed sample events and new work order closures</p>
                        </div>
                        <button
                          className="text-button"
                          onClick={() =>
                            csv(
                              data.history as unknown as Record<string, unknown>[],
                              'factorymitra-history.csv',
                            )
                          }
                        >
                          <Download size={15} /> Export CSV
                        </button>
                      </div>
                      <div className="work-toolbar">
                        <SearchBox
                          value={search}
                          change={setSearch}
                          placeholder="Search asset, order, action"
                        />
                        <span>{data.history.length} events</span>
                      </div>
                      <div className="table-scroll">
                        <table>
                          <thead>
                            <tr>
                              <th>Event</th>
                              <th>Asset</th>
                              <th>Linked order</th>
                              <th>Date (IST)</th>
                              <th>Downtime</th>
                              <th>Recorded cost</th>
                            </tr>
                          </thead>
                          <tbody>
                            {data.history
                              .filter((h) =>
                                `${h.assetId} ${h.orderId} ${h.action}`
                                  .toLowerCase()
                                  .includes(search.toLowerCase()),
                              )
                              .map((h) => (
                                <tr key={h.id}>
                                  <td>
                                    <strong>{h.action}</strong>
                                    <small>{h.id}</small>
                                  </td>
                                  <td>{h.assetId}</td>
                                  <td>{h.orderId}</td>
                                  <td>{new Date(h.at).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata' })}</td>
                                  <td>{h.downtimeMinutes} min</td>
                                  <td>{money(h.cost)}</td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}
                </>
              )
            )}
            <div className="workspace-footnote">
              FactoryMitra v0.1 · In-memory simulation · No live industrial control or production access
            </div>
          </div>
        </div>
      </div>
      {toast && (
        <div className="app-toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
          <button aria-label="Dismiss notification" onClick={() => setToast('')}>
            <X size={15} />
          </button>
        </div>
      )}
      {modal && data && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <div className="app-modal" role="dialog" aria-modal="true" aria-label="Create work order">
            <div className="modal-head">
              <div>
                <span className="eyebrow">NEW REQUEST</span>
                <h2>Create work order</h2>
              </div>
              <button className="icon-button" onClick={() => setModal(false)} aria-label="Close">
                <X size={19} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newOrder.title.trim()) {
                  setFormError('Enter a work order title.');
                  return;
                }
                mutation('/api/orders', newOrder);
              }}
              className="modal-form"
            >
              <label className="form-control">
                Asset
                <select
                  value={newOrder.assetId}
                  onChange={(e) => setNewOrder({ ...newOrder, assetId: e.target.value })}
                >
                  {data.assets.map((a) => (
                    <option value={a.id} key={a.id}>
                      {a.id} · {a.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-control">
                Task title
                <input
                  maxLength={140}
                  value={newOrder.title}
                  onChange={(e) => setNewOrder({ ...newOrder, title: e.target.value })}
                  placeholder="e.g. Inspect spindle bearing"
                />
              </label>
              <div className="form-two">
                <label className="form-control">
                  Work type
                  <select
                    value={newOrder.type}
                    onChange={(e) => setNewOrder({ ...newOrder, type: e.target.value })}
                  >
                    <option>Preventive</option>
                    <option>Corrective</option>
                    <option>Inspection</option>
                  </select>
                </label>
                <label className="form-control">
                  Priority
                  <select
                    value={newOrder.priority}
                    onChange={(e) => setNewOrder({ ...newOrder, priority: e.target.value })}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </label>
              </div>
              <label className="form-control">
                Assigned technician (optional)
                <input
                  value={newOrder.assignee}
                  onChange={(e) => setNewOrder({ ...newOrder, assignee: e.target.value })}
                  placeholder="Name"
                />
              </label>
              {formError && (
                <p className="error-text" role="alert">
                  {formError}
                </p>
              )}
              <button className="button work-button" disabled={busy}>
                {busy ? 'Saving…' : 'Create order'} <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="app-modal" role="dialog" aria-modal="true" aria-label={`Manage ${selected.id}`}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">
                  {selected.id} · {selected.assetId}
                </span>
                <h2>{selected.title}</h2>
              </div>
              <button className="icon-button" onClick={() => setSelected(null)} aria-label="Close">
                <X size={19} />
              </button>
            </div>
            <div className="modal-form">
              <div className="detail-strip">
                {badge(selected.state)}
                <span>
                  {selected.type} / {selected.priority}
                </span>
              </div>
              {selected.state === 'Open' && (
                <>
                  <label className="form-control">
                    Assign technician
                    <input
                      value={assignee}
                      onChange={(e) => setAssignee(e.target.value)}
                      placeholder="Technician name"
                    />
                  </label>
                  <button
                    className="button work-button"
                    disabled={busy}
                    onClick={() =>
                      mutation(`/api/orders/${selected.id}`, {
                        action: 'assign',
                        assignee,
                        laborMinutes: 0,
                        laborRatePerHour: LABOR_RATE_INR,
                        partsCost: 0,
                        safetyReviewed: false,
                      })
                    }
                  >
                    Assign work <ArrowRight size={15} />
                  </button>
                </>
              )}
              {selected.state === 'Assigned' && (
                <button
                  className="button work-button"
                  disabled={busy}
                  onClick={() =>
                    mutation(`/api/orders/${selected.id}`, {
                      action: 'start',
                      laborMinutes: 0,
                      laborRatePerHour: LABOR_RATE_INR,
                      partsCost: 0,
                      safetyReviewed: false,
                    })
                  }
                >
                  <Play size={15} /> Start work
                </button>
              )}
              {selected.state === 'InProgress' && (
                <>
                  <label className="form-control">
                    Labor minutes
                    <input
                      type="number"
                      min="0"
                      max="100000"
                      value={minutes}
                      onChange={(e) => setMinutes(e.target.value)}
                    />
                  </label>
                  <label className="form-control">
                    Maintenance notes
                    <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
                  </label>
                  <label className="safety-check">
                    <input type="checkbox" checked={review} onChange={(e) => setReview(e.target.checked)} />
                    <span>
                      I confirm the safety review was recorded. This is a demo acknowledgement, not a
                      lockout/tagout permit.
                    </span>
                  </label>
                  <div className="section-note compact">
                    Safety-critical tasks require site procedures and qualified authorization outside this
                    software.
                  </div>
                  <button
                    className="button work-button"
                    disabled={busy}
                    onClick={() =>
                      mutation(`/api/orders/${selected.id}`, {
                        action: 'complete',
                        laborMinutes: Number(minutes),
                        laborRatePerHour: LABOR_RATE_INR,
                        partsCost: 0,
                        note: notes,
                        safetyReviewed: review,
                      })
                    }
                  >
                    Complete & record <CheckCircle2 size={15} />
                  </button>
                </>
              )}
              {selected.state === 'Completed' && (
                <div className="info-banner">
                  Completed work. Labor: {selected.laborMinutes} min · Parts: {money(selected.partsCost)}.
                  Find the record under Maintenance history.
                </div>
              )}
              {formError && (
                <p className="error-text" role="alert">
                  {formError}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      {issuePart && data && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIssuePart(null);
          }}
        >
          <div className="app-modal" role="dialog" aria-modal="true" aria-label="Issue spare parts">
            <div className="modal-head">
              <div>
                <span className="eyebrow">PARTS TRANSACTION</span>
                <h2>Issue {issuePart.name}</h2>
              </div>
              <button className="icon-button" onClick={() => setIssuePart(null)} aria-label="Close">
                <X size={19} />
              </button>
            </div>
            <form
              className="modal-form"
              onSubmit={async (e) => {
                e.preventDefault();
                if (
                  await mutation(`/api/parts/${issuePart.id}/consume`, {
                    quantity: Number(quantity),
                    orderId: partOrder,
                  })
                )
                  setIssuePart(null);
              }}
            >
              <p>Available: {issuePart.onHand} units. Issue requires an active work order.</p>
              <label className="form-control">
                Quantity
                <input
                  type="number"
                  min="1"
                  max={issuePart.onHand}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </label>
              <label className="form-control">
                Work order
                <select value={partOrder} onChange={(e) => setPartOrder(e.target.value)}>
                  {data.orders
                    .filter((o) => o.state !== 'Completed')
                    .map((o) => (
                      <option key={o.id}>{o.id}</option>
                    ))}
                </select>
              </label>
              {formError && (
                <p className="error-text" role="alert">
                  {formError}
                </p>
              )}
              <button className="button work-button" disabled={busy}>
                Issue stock <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
function Kpi({
  label,
  value,
  change,
  icon,
  tone,
}: {
  label: string;
  value: string;
  change: string;
  icon: ReactNode;
  tone: string;
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <span>{label}</span>
        <span className={`kpi-icon ${tone}`}>{icon}</span>
      </div>
      <strong>{value}</strong>
      <div className="kpi-bottom">
        <span className={`kpi-line ${tone}`} />
        {change}
      </div>
    </div>
  );
}
function SearchBox({
  value,
  change,
  placeholder,
}: {
  value: string;
  change: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="work-search">
      <Search size={17} />
      <input
        value={value}
        onChange={(e) => change(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}
