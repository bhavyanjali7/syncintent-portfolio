import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

const SPOTS = [[-38, -30, -8], [30, -34, 6], [-30, 4, 4], [34, 8, -5], [-4, 30, -3]];

/* scattered tools collapse into one product */
export default function BeforeAfter({ p }) {
  const [after, setAfter] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAfter(true), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="ba" aria-label={'Before: ' + p.before.join(', ') + '. After: ' + p.name}>
      {p.before.map((b, i) => {
        const [x, y, r] = SPOTS[i % SPOTS.length];
        return (
          <motion.span key={b} className="bit" style={{ x: '-50%', y: '-50%' }}
            animate={after
              ? { left: '50%', top: '50%', rotate: 0, scale: 0.2, opacity: 0 }
              : { left: 50 + x + '%', top: 50 + y + '%', rotate: r, scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease, delay: after ? i * 0.06 : 0.1 + i * 0.05 }}>{b}</motion.span>
        );
      })}
      <motion.span className="one" style={{ x: '-50%', y: '-50%' }}
        animate={after ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0, rotate: -10 }}
        transition={after ? { type: 'spring', stiffness: 260, damping: 14, delay: 0.5 } : { duration: 0.3 }}>{p.name}</motion.span>
      <div className="toggle" role="group" aria-label="Before and after">
        {[['Before', false], ['After', true]].map(([t, v]) => (
          <button key={t} className={after === v ? 'on' : ''} onClick={() => setAfter(v)} aria-pressed={after === v}>
            {after === v && <motion.span className="knob" layoutId={'knob-' + p.id} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span>{t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
