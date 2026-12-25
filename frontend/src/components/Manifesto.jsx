import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { MANIFESTO } from '../data/content';
import Lit from './Lit';
import Scramble from './Scramble';

export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  return (
    <section className="band wrap mani" id="about" ref={ref}>
      <p className="label"><Scramble text="Who we are" auto /></p>
      <p className="txt" aria-label={MANIFESTO.replace(/\*/g, '')}><Lit text={MANIFESTO} prog={scrollYProgress} /></p>
    </section>
  );
}
