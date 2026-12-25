import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ease } from '../lib/motion';

/* rolling odometer digits */
export default function Odo({ value, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  return (
    <span ref={ref} className="odo" aria-label={value}>
      {value.split('').map((ch, i) => /\d/.test(ch) ? (
        <span className="col" key={i} aria-hidden="true">
          <motion.span initial={{ y: '0%' }} animate={{ y: inView ? `-${(+ch + 10) * (100 / 20)}%` : '0%' }}
            transition={{ duration: 2 + i * 0.15, ease, delay: delay + i * 0.06 }}>
            {[...Array(20)].map((_, d) => <i key={d}>{d % 10}</i>)}
          </motion.span>
        </span>
      ) : (
        <span key={i} aria-hidden="true">{ch}</span>
      ))}
    </span>
  );
}
