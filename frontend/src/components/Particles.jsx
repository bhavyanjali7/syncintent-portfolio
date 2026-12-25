import { useEffect, useRef } from 'react';
import { REDUCE } from '../lib/motion';

/* particles that spell the name, then fold into a spinning globe as `progress` goes 0 → 1 */
export default function Particles({ progress, ready }) {
  const ref = useRef(null);
  const go = useRef(false);
  useEffect(() => { go.current = ready; }, [ready]);

  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d');
    let W = 0, H = 0, P = [], raf, vis = true, mx = -9999, my = -9999, bt = 0;
    const t0 = performance.now();

    const build = () => {
      W = c.clientWidth; H = c.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const o = document.createElement('canvas'); o.width = W; o.height = H;
      const g = o.getContext('2d', { willReadFrequently: true });

      // Fit the wordmark into the free band between the top captions (.hk) and the
      // tagline block (.hb), so it never runs into them on short or narrow screens.
      const stage = c.parentElement;
      const hk = stage.querySelector('.hk'), hb = stage.querySelector('.hb');
      const top = (hk ? hk.offsetTop + hk.offsetHeight : 96) + 20;
      const bottom = (hb ? hb.offsetTop : H * 0.7) - 24;
      const band = Math.max(bottom - top, 60);
      const lines = W < 700 ? ['Sync', 'Intent'] : ['SyncIntent'];
      const GAP = 0.95; // line spacing, in font sizes
      const font = s => `800 ${s}px Sora, "Arial Black", sans-serif`;
      g.font = font(100);
      const ms = lines.map(t => g.measureText(t));
      const asc = Math.max(...ms.map(m => m.actualBoundingBoxAscent)) / 100;
      const desc = Math.max(...ms.map(m => m.actualBoundingBoxDescent)) / 100;
      const wid = Math.max(...ms.map(m => m.width)) / 100;
      const hPer = asc + desc + (lines.length - 1) * GAP; // block height per 1px of font size
      const fs = Math.min(band / hPer, (W * 0.92) / wid, W < 700 ? 200 : 270);
      const blockTop = top + (band - hPer * fs) / 2;
      g.font = font(fs); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
      lines.forEach((t, i) => g.fillText(t, W / 2, blockTop + asc * fs + i * GAP * fs));
      const img = g.getImageData(0, 0, W, H).data;
      const gap = W < 600 ? 3 : W < 1100 ? 4 : 5;
      const pts = [];
      for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap) if (img[(y * W + x) * 4 + 3] > 140) pts.push([x, y]);
      const old = P;
      P = pts.map(([x, y], i) => {
        const q = old[i];
        return {
          hx: x, hy: y, x: q ? q.x : Math.random() * W, y: q ? q.y : Math.random() * H, vx: 0, vy: 0,
          th: Math.random() * Math.PI * 2, ph: Math.acos(2 * Math.random() - 1), s: Math.random() < 0.12 ? 2.4 : 1.5,
          k: 0.02 + Math.random() * 0.035, o: Math.random() * 6.28
        };
      });
      if (REDUCE) P.forEach(p => { p.x = p.hx; p.y = p.hy; });
    };

    const frame = now => {
      raf = requestAnimationFrame(frame);
      if (!vis) return;
      const t = (now - t0) / 1000;
      const e0 = Math.min(Math.max(progress.get(), 0), 1);
      const e = e0 * e0 * (3 - 2 * e0);
      const R = Math.min(W * (W < 600 ? 0.36 : 0.32), H * 0.3), cx = W / 2, cy = H * 0.44, f = R * 3.2, rot = t * 0.22 + e * 3;
      const MR = W < 600 ? 70 : 120, MR2 = MR * MR;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#fff';
      const live = go.current;
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        let tx, ty, sz = 1, al = 1;
        if (!live) { tx = p.x + Math.sin(t + p.o) * 0.4; ty = p.y + Math.cos(t + p.o) * 0.4; }
        else {
          const a = p.th + rot, sp = Math.sin(p.ph);
          const X = sp * Math.cos(a) * R, Z = sp * Math.sin(a) * R, Y = Math.cos(p.ph) * R;
          const sc = f / (f + Z);
          const gx = cx + X * sc, gy = cy + Y * sc;
          tx = p.hx + (gx - p.hx) * e + Math.sin(t * 1.4 + p.o) * 0.7;
          ty = p.hy + (gy - p.hy) * e + Math.cos(t * 1.1 + p.o) * 0.7;
          sz = 1 + e * (sc - 1) * 1.6;
          al = 1 - e * (1 - Math.min(1, Math.max(0.15, (sc - 0.72) * 1.8)));
        }
        p.vx += (tx - p.x) * p.k; p.vy += (ty - p.y) * p.k;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < MR2) { const d = Math.sqrt(d2) || 1, fo = (1 - d / MR) * 4.2; p.vx += dx / d * fo; p.vy += dy / d * fo; }
        if (bt) {
          const bx = p.x - bt.x, by = p.y - bt.y, bd = Math.sqrt(bx * bx + by * by) || 1;
          const fo = Math.max(0, 1 - bd / 420) * 38; p.vx += bx / bd * fo; p.vy += by / bd * fo;
        }
        p.vx *= 0.87; p.vy *= 0.87; p.x += p.vx; p.y += p.vy;
        const s = p.s * sz;
        if (al < 0.99) { ctx.globalAlpha = al; ctx.fillRect(p.x, p.y, s, s); ctx.globalAlpha = 1; }
        else ctx.fillRect(p.x, p.y, s, s);
      }
      bt = 0;
    };

    const pm = e => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const pl = () => { mx = my = -9999; };
    const pd = e => { const r = c.getBoundingClientRect(); bt = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    c.addEventListener('pointermove', pm); c.addEventListener('pointerleave', pl); c.addEventListener('pointerdown', pd);
    const io = new IntersectionObserver(([en]) => { vis = en.isIntersecting; }); io.observe(c);
    let to;
    const ro = new ResizeObserver(() => { clearTimeout(to); to = setTimeout(build, 120); }); ro.observe(c);
    build();
    // rebuild once fonts are in: both the wordmark and the tagline it must clear depend on them
    if (document.fonts) {
      document.fonts.load('800 100px Sora').then(build).catch(() => {});
      document.fonts.ready.then(build).catch(() => {});
    }
    if (REDUCE) { frame(performance.now()); cancelAnimationFrame(raf); }
    else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf); clearTimeout(to); io.disconnect(); ro.disconnect();
      c.removeEventListener('pointermove', pm); c.removeEventListener('pointerleave', pl); c.removeEventListener('pointerdown', pd);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" data-cursor="Play" />;
}
