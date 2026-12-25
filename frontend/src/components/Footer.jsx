import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TAGLINE } from '../data/content';
import Tagline from './Tagline';

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const clip = useTransform(scrollYProgress, [0.1, 0.95], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  return (
    <footer ref={ref} className="wrap">
      <div className="giant" aria-hidden="true">
        <span className="o">SyncIntent</span>
        <motion.span className="f" style={{ clipPath: clip }}>SyncIntent</motion.span>
      </div>
      <div className="bot">
        <span className="serif" style={{ color: '#fff', fontSize: 22, whiteSpace: 'nowrap' }} aria-label={TAGLINE}><Tagline /></span>
        <span>© 2026 SyncIntent</span>
      </div>
    </footer>
  );
}
