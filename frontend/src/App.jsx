import { useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Grain from './components/Grain';
import Cursor from './components/Cursor';
import Opening from './components/Opening';
import Site from './Site';

/* white sheet that slides up off the website after the opening page's wipe */
const Reveal = () => {
  const [done, setDone] = useState(false);
  if (done) return null;
  return (
    <motion.div className="op-reveal" initial={{ y: '0%' }} animate={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }} onAnimationComplete={() => setDone(true)} />
  );
};

export default function App() {
  // a link straight to a section or case study (e.g. #work, #cdc-explorer) skips the opening page
  const [phase, setPhase] = useState(() => (window.location.hash ? 'site' : 'opening'));
  const direct = useRef(phase === 'site');
  const [startAt, setStartAt] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <Grain />
      <Cursor />
      {phase === 'opening' ? (
        <Opening onEnter={target => { setStartAt(target); setPhase('site'); }} />
      ) : (
        <>
          <Site preload={direct.current} startAt={startAt} />
          {!direct.current && <Reveal />}
        </>
      )}
    </MotionConfig>
  );
}
