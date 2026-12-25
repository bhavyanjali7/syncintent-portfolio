import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { FINE } from '../lib/motion';

export default function Cursor() {
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.5 });
  const [label, setLabel] = useState(null);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (!FINE) return;
    const mv = e => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest ? e.target.closest('[data-cursor]') : null;
      setLabel(t ? t.getAttribute('data-cursor') : null);
      setHot(!!(e.target.closest && e.target.closest('a,button,.row,.feat')));
    };
    let lx = -1, ly = -1;
    const track = e => { lx = e.clientX; ly = e.clientY; };
    const sc = () => {
      if (lx < 0) return;
      const el = document.elementFromPoint(lx, ly);
      if (el) mv({ clientX: lx, clientY: ly, target: el });
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointermove', track);
    window.addEventListener('scroll', sc, { passive: true });
    return () => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointermove', track);
      window.removeEventListener('scroll', sc);
    };
  }, []);

  const size = label ? 96 : hot ? 56 : 12;
  return (
    <motion.div className="cur" aria-hidden="true"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', mixBlendMode: label ? 'normal' : 'difference' }}
      animate={{ width: size, height: size, backgroundColor: label ? '#000' : '#fff', borderColor: '#fff' }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
      <AnimatePresence>
        {label && (
          <motion.span key={label}
            style={{ color: '#fff', border: '1px solid #fff', borderRadius: '50%', width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
