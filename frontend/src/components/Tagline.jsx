import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const FLIP_WORDS = ['skills', 'ideas'];
const INTERVAL = 3500; // ms between flips

/* Soft swap: the old word's letters drift up and dissolve one after another while the
   new word's letters rise in from below, both through a light blur. Ease-in-out on
   everything so nothing starts or stops abruptly. */
const SOFT = [0.65, 0, 0.35, 1];
const wordV = {
  enter: {},
  show: { transition: { staggerChildren: 0.04 } },
  leave: { transition: { staggerChildren: 0.03 } }
};
const charV = {
  enter: { y: '0.35em', opacity: 0, filter: 'blur(4px)' },
  show: { y: '0em', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.85, ease: SOFT } },
  leave: { y: '-0.35em', opacity: 0, filter: 'blur(4px)', transition: { duration: 0.6, ease: SOFT } }
};

/* a word that softly swaps to the next word every few seconds.
   The slot animates its width so the words around it stay snug. */
export function FlipWord({ words = FLIP_WORDS, interval = INTERVAL }) {
  const [i, setI] = useState(0);
  const [widths, setWidths] = useState(null);
  const sizers = useRef([]);

  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    const measure = () => setWidths(sizers.current.map(el => (el ? el.getBoundingClientRect().width : 0)));
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <motion.span className="flip" aria-hidden="true"
      animate={widths ? { width: widths[i] } : undefined} transition={{ duration: 1, ease: SOFT }}>
      <span className="flip-measure">
        {words.map((w, k) => <span key={w} ref={el => (sizers.current[k] = el)}>{w}</span>)}
      </span>
      <AnimatePresence initial={false}>
        <motion.span key={i} className="flip-word" variants={wordV} initial="enter" animate="show" exit="leave">
          {words[i].split('').map((c, k) => <motion.span key={k} className="flip-ch" variants={charV}>{c}</motion.span>)}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

/* "Good skills need good company." with the flipping word */
export default function Tagline() {
  return <>Good <FlipWord /> need good company.</>;
}
