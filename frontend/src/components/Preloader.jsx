import { useEffect, useState } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { ease, REDUCE } from '../lib/motion';
import { TAGLINE } from '../data/content';

/* counting preloader that splits open */
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (REDUCE) { onDone(); setOpen(true); return; }
    let t;
    const c = animate(0, 100, {
      duration: 2.2, ease: [0.65, 0, 0.35, 1], onUpdate: v => setN(Math.round(v)),
      onComplete: () => { t = setTimeout(() => { setOpen(true); onDone(); }, 150); }
    });
    return () => { c.stop(); clearTimeout(t); };
  }, []);

  const out = { duration: 1.1, ease: [0.76, 0, 0.24, 1] };
  return (
    <AnimatePresence>
      {!open && (
        <div className="pre" key="pre">
          <motion.div className="half t" exit={{ y: '-100%' }} transition={out} />
          <motion.div className="half b" exit={{ y: '100%' }} transition={out} />
          <motion.div className="meta" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <b className="syne">SyncIntent</b><span>Loading the studio</span>
          </motion.div>
          <motion.div className="meter" style={{ scaleX: n / 100 }} exit={{ scaleY: 0 }} />
          <motion.div className="num" exit={{ y: '-30%', opacity: 0 }} transition={{ duration: 0.5, ease }}>{n}</motion.div>
          <motion.div className="tag serif" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{TAGLINE}</motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
