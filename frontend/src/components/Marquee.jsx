import { Fragment, useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { REDUCE } from '../lib/motion';

/* marquee that follows scroll speed and direction */
export default function Marquee({ words }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skew = useTransform(vel, [-3000, 0, 3000], [8, 0, -8]);
  const track = useRef(null);

  useEffect(() => {
    if (REDUCE) return;
    let raf, last = performance.now(), dir = 1;
    const tick = t => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      const v = vel.get();
      if (v < -5) dir = -1; else if (v > 5) dir = 1;
      const w = track.current ? track.current.scrollWidth / 2 : 1;
      let nx = x.get() - dir * (70 + Math.min(Math.abs(v) * 0.5, 1400)) * dt;
      if (nx <= -w) nx += w;
      if (nx > 0) nx -= w;
      x.set(nx);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = words.map(([w, o], i) => (
    <Fragment key={i}><b className={o ? 'o' : ''}>{w}</b><i>✕</i></Fragment>
  ));

  return (
    <div className="marq" aria-hidden="true">
      <motion.div ref={track} className="track" style={{ x, skewX: skew }}>{row}{row}</motion.div>
    </div>
  );
}
