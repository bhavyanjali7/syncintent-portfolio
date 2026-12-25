import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { REDUCE } from '../lib/motion';

const GLYPHS = '!<>-_/[]{}=+*^?#01';

/* text scramble on hover / on view */
export default function Scramble({ text, auto = false, className }) {
  const [out, setOut] = useState(text);
  const ref = useRef(null);
  const timer = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  const run = () => {
    if (REDUCE) return;
    clearInterval(timer.current);
    let f = 0;
    const total = 18;
    timer.current = setInterval(() => {
      f++;
      setOut(text.split('').map((c, i) => (c === ' ' || i < (f / total) * text.length) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join(''));
      if (f >= total) { clearInterval(timer.current); setOut(text); }
    }, 32);
  };

  useEffect(() => { if (auto && inView) run(); }, [inView]);
  useEffect(() => () => clearInterval(timer.current), []);

  return (
    <span ref={ref} className={className} onPointerEnter={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
