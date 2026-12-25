import { useEffect, useRef } from 'react';
import { REDUCE } from '../lib/motion';

/* The scattered tools a team juggles before SyncIntent. */
const TOOLS = [
  'Spreadsheets', 'Chat threads', 'attendance_final_v3', 'Email chains', 'Meeting notes', 'Paper forms',
  'Sprint board', 'Score sheets', 'Shared drive', 'Task lists', 'Old ERP login', 'reports (copy).pdf'
];

const clamp01 = v => Math.min(1, Math.max(0, v));
const smooth = v => { v = clamp01(v); return v * v * (3 - 2 * v); };

/* Opening-page animation, one rAF loop writing straight to the DOM:
   1. tool fragments drift, scattered around the screen
   2. one by one, a thread draws from each fragment to a letter slot of the title and pulls it in
   3. as a fragment lands it shrinks and dissolves, and its letter(s) appear (onLetters)
   so the scattered tools literally come together to form "SyncIntent".
   `letters` is a ref to the list of title letter elements to aim at. */
export default function SyncField({ letters, onSynced, onLetters }) {
  const chips = useRef([]), lines = useRef([]);

  const n = typeof window !== 'undefined' && window.innerWidth < 620 ? 8 : TOOLS.length;
  const tools = TOOLS.slice(0, n);

  useEffect(() => {
    const L = letters.current.length || 10;
    // which fragment builds which letter: letters are shared out evenly across fragments
    const owner = Array.from({ length: L }, (_, l) => Math.min(n - 1, Math.floor((l * n) / L)));
    const targetsOf = i => {
      const own = owner.map((o, l) => (o === i ? l : -1)).filter(l => l >= 0);
      // spare fragments (more fragments than letters) merge into a nearby letter
      return own.length ? own : [Math.min(L - 1, Math.round((i * (L - 1)) / Math.max(n - 1, 1)))];
    };
    const seeds = tools.map((_, i) => ({
      a: (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.4,
      rr: 0.78 + Math.random() * 0.28, ph: Math.random() * 6.28, targets: targetsOf(i), landed: false
    }));
    // pull order: left to right across the word, so the name builds up in reading order
    const order = seeds.map((s, i) => [i, s.targets[0], i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).map(x => x[0]);
    const slot = new Array(n); order.forEach((i, k) => (slot[i] = k));

    const shown = new Array(L).fill(false);
    let raf, synced = -1;
    const t0 = performance.now() - (REDUCE ? 100000 : 0);

    const frame = now => {
      raf = requestAnimationFrame(frame);
      const t = (now - t0) / 1000;
      const w = window.innerWidth, h = window.innerHeight;
      const cx = w / 2, cy = h * 0.46;
      const rects = letters.current.map(el => el && el.getBoundingClientRect());
      let done = 0, finished = 0, changed = false;

      seeds.forEach((s, i) => {
        // 1. scattered position: around the edges, gently floating
        const fx = cx + Math.cos(s.a) * w * 0.42 * s.rr + Math.sin(t * 0.5 + s.ph) * 10;
        const fy = cy + Math.sin(s.a) * h * 0.36 * s.rr + Math.cos(t * 0.4 + s.ph) * 8;
        const sx = Math.min(Math.max(fx, 70), w - 70), sy = Math.min(Math.max(fy, 90), h - 60);
        // target: centre of this fragment's letter(s)
        let tx = cx, ty = cy, c = 0;
        s.targets.forEach(l => {
          const r = rects[l]; if (!r) return;
          tx = (c * tx + r.left + r.width / 2) / (c + 1); ty = (c * ty + r.top + r.height / 2) / (c + 1); c++;
        });
        // 2. the pull, staggered in reading order
        const p = smooth((t - 0.9 - slot[i] * 0.16) / 1.15);
        const appear = smooth((t - i * 0.05) / 0.6);
        // 3. landing: over the last stretch the fragment shrinks and dissolves into its letter
        const land = smooth((p - 0.72) / 0.28);
        const x = sx + (tx - sx) * p, y = sy + (ty - sy) * p;
        const el = chips.current[i];
        if (el) {
          el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${1 - 0.75 * land})`;
          el.style.opacity = appear * (1 - land);
        }
        const ln = lines.current[i];
        if (ln) {
          ln.setAttribute('x1', x); ln.setAttribute('y1', y); ln.setAttribute('x2', tx); ln.setAttribute('y2', ty);
          ln.style.opacity = Math.sin(p * Math.PI) * 0.55 * appear * (1 - land);
        }
        if (p > 0.88 && !s.landed) {
          s.landed = true;
          s.targets.forEach(l => { if (!shown[l]) { shown[l] = true; changed = true; } });
        }
        if (s.landed) done++;
        if (p >= 1) finished++;
      });

      if (changed) onLetters?.([...shown]);
      if (done !== synced) { synced = done; onSynced?.(done, n); }
      if (finished === n) cancelAnimationFrame(raf); // every fragment fully dissolved: nothing left to animate
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <svg className="op-lines" aria-hidden="true">
        {tools.map((_, i) => <line key={i} ref={el => (lines.current[i] = el)} stroke="#fff" strokeWidth="1" style={{ opacity: 0 }} />)}
      </svg>
      {tools.map((t, i) => (
        <span key={t} className="op-chip" aria-hidden="true" ref={el => (chips.current[i] = el)} style={{ opacity: 0 }}>{t}</span>
      ))}
    </>
  );
}
