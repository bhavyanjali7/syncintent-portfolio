import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { PRINCIPLES } from '../data/content';
import Mask from './Mask';
import Scramble from './Scramble';

const rowV = { rest: { color: '#fff' }, hover: { color: '#000' } };
const flV = { rest: { scaleX: 0 }, hover: { scaleX: 1 } };

export default function Principles() {
  return (
    <section className="band wrap">
      <p className="label"><Scramble text="How we build" auto /></p>
      <div className="rows">
        {PRINCIPLES.map(([h, t], i) => (
          <motion.div className="row" key={h} variants={rowV} initial="rest" whileHover="hover" animate="rest" transition={{ duration: 0.4 }}>
            <motion.span className="fl" variants={flV} transition={{ duration: 0.55, ease }} />
            <Mask delay={i * 0.08}><b>{h}</b></Mask>
            <motion.span initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.08 }}>{t}</motion.span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
