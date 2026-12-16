'use client';
import { useEffect, useRef } from 'react';

type Mode = 'portrait' | 'dither';
type P = { x: number; y: number; hx: number; hy: number; vx: number; vy: number };

// Draws the source shape on an offscreen canvas and returns the filled pixels as particle homes.
function sample(mode: Mode, w: number, h: number, step: number): { x: number; y: number }[] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  if (mode === 'portrait') {
    // Technician silhouette: safety helmet, head, shoulders.
    const cx = w / 2;
    g.beginPath();
    g.ellipse(cx, h * 0.38, w * 0.16, h * 0.17, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(cx, h * 0.25, w * 0.21, h * 0.11, 0, Math.PI, 0);
    g.fill();
    g.fillRect(cx - w * 0.25, h * 0.24, w * 0.5, h * 0.03);
    g.beginPath();
    g.ellipse(cx, h * 0.98, w * 0.42, h * 0.32, 0, Math.PI, 0);
    g.fill();
    const out: { x: number; y: number }[] = [];
    const d = g.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y += step)
      for (let x = 0; x < w; x += step) if (d[(y * w + x) * 4 + 3] > 128) out.push({ x, y });
    return out;
  }
  // Dither: a gear filled with a radial gradient, reduced to 1 bit with a 4×4 Bayer matrix.
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const cx = w / 2,
    cy = h / 2,
    r = Math.min(w, h) * 0.42;
  const out: { x: number; y: number }[] = [];
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step) {
      const dx = x - cx,
        dy = y - cy,
        dist = Math.hypot(dx, dy),
        a = Math.atan2(dy, dx);
      const edge = r * (Math.cos(a * 10) > 0.3 ? 1 : 0.84); // ten teeth
      if (dist > edge || dist < r * 0.22) continue; // outside gear or inside bore
      const tone = 1 - dist / edge; // 1 near centre, 0 at edge
      const threshold = (bayer[((y / step) % 4) * 4 + ((x / step) % 4)] + 0.5) / 16;
      if (tone + 0.25 > threshold) out.push({ x, y });
    }
  return out;
}

export default function ParticleCanvas({
  mode,
  exploded = false,
  label,
}: {
  mode: Mode;
  exploded?: boolean;
  label: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef({ exploded, pointer: { x: -999, y: -999 } });
  state.current.exploded = exploded;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const step = mode === 'portrait' ? 4 : 3;
    const size = mode === 'portrait' ? 2 : 2.4;
    const ps: P[] = sample(mode, w, h, step).map(({ x, y }) => ({ x, y, hx: x, hy: y, vx: 0, vy: 0 }));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const color = () => getComputedStyle(canvas).color;
    let raf = 0,
      wasExploded = false;

    const frame = () => {
      const { pointer, exploded } = state.current;
      if (exploded && !wasExploded)
        for (const p of ps) {
          const a = Math.atan2(p.y - h / 2, p.x - w / 2) + (Math.random() - 0.5) * 0.6;
          const f = 4 + Math.random() * 7;
          p.vx += Math.cos(a) * f;
          p.vy += Math.sin(a) * f;
        }
      wasExploded = exploded;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color();
      for (const p of ps) {
        if (!reduced) {
          const dx = p.x - pointer.x,
            dy = p.y - pointer.y,
            d2 = dx * dx + dy * dy;
          if (d2 < 1600) {
            const f = (1600 - d2) / 1600;
            p.vx += (dx / Math.sqrt(d2 + 1)) * f * 3;
            p.vy += (dy / Math.sqrt(d2 + 1)) * f * 3;
          }
          const spring = exploded ? 0.004 : 0.06;
          p.vx = (p.vx + (p.hx - p.x) * spring) * 0.86;
          p.vy = (p.vy + (p.hy - p.y) * spring) * 0.86;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.fillRect(p.x, p.y, size, size);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    frame();
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      state.current.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const leave = () => (state.current.pointer = { x: -999, y: -999 });
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [mode]);

  return <canvas ref={ref} className={`particle-canvas ${mode}`} role="img" aria-label={label} />;
}
