import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ease } from '../lib/motion';
import { STEPS } from '../data/content';
import Mask from './Mask';
import Scramble from './Scramble';

const Step = ({ s, i, prog }) => {
  const a = i / STEPS.length;
  const on = useTransform(prog, [a, a + 0.08], [0.35, 1]); // step label brightens as the line reaches it
  return (
    <motion.div className="ps" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease, delay: i * 0.1 }}>
      <motion.small className="serif" style={{ opacity: on }}>Step 0{i + 1}</motion.small>
      <h3>{s[0]}</h3>
      <p>{s[1]}</p>
    </motion.div>
  );
};

/* four steps along a line that fills as you scroll */
export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });
  return (
    <section className="band wrap" id="process" ref={ref}>
      <p className="label"><Scramble text="How we work" auto /></p>
      <h2>
        <Mask>From first call</Mask>
        <Mask delay={0.1}><span className="serif" style={{ fontWeight: 400 }}>to daily use.</span></Mask>
      </h2>
      <div className="steps">
        <div className="ptrack" aria-hidden="true"><motion.div style={{ scaleX: scrollYProgress }} /></div>
        {STEPS.map((s, i) => <Step key={s[0]} s={s} i={i} prog={scrollYProgress} />)}
      </div>
    </section>
  );
}
