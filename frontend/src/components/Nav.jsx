import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ease } from '../lib/motion';
import { NAV_LINKS } from '../data/content';
import { Logo } from './Icons';
import Scramble from './Scramble';

export default function Nav({ ready }) {
  const { scrollY } = useScroll();
  const [hide, setHide] = useState(false);
  const last = useRef(0);
  useMotionValueEvent(scrollY, 'change', v => { setHide(v > last.current && v > 300); last.current = v; });

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: ready && !hide ? 0 : -100 }} transition={{ duration: 0.7, ease }}>
      <div className="wrap">
        <a className="logo syne" href="#top">
          <motion.span style={{ display: 'flex' }} whileHover={{ rotate: 180 }} transition={{ duration: 0.6, ease }}><Logo /></motion.span> SyncIntent
        </a>
        <div className="navr">
          <div className="links">
            {NAV_LINKS.map(([t, h]) => <a key={t} href={h}><Scramble text={t} /></a>)}
          </div>
          <a className="navcta" href="#contact">Start a project</a>
        </div>
      </div>
    </motion.nav>
  );
}
