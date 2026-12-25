import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ease } from '../lib/motion';

/* masked line reveal */
export default function Mask({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <span ref={ref} className={'mask ' + className}>
      <motion.span initial={{ y: '110%', rotate: 3 }} animate={inView ? { y: '0%', rotate: 0 } : { y: '110%', rotate: 3 }}
        transition={{ duration: 1.1, ease, delay }}>{children}</motion.span>
    </span>
  );
}
