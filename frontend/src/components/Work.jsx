import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { PROJECTS } from '../data/content';
import { Arrow } from './Icons';
import Card from './Card';
import Mask from './Mask';
import Scramble from './Scramble';

const ncV = { rest: { color: '#fff' }, hover: { color: '#000' } };
const fillV = { rest: { scaleX: 0 }, hover: { scaleX: 1 } };
const arrowV = { rest: { rotate: 0 }, hover: { rotate: -45 } };

/* the open slot after the shipped work: the next platform is the visitor's */
const NextCard = () => (
  <motion.a className="nextcard" href="#contact" data-cursor="Talk"
    initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 1, ease, delay: 0.2 }}>
    <motion.span className="nc-in" variants={ncV} initial="rest" animate="rest" whileHover="hover" transition={{ duration: 0.4 }}>
      <motion.span className="fill" variants={fillV} transition={{ duration: 0.6, ease }} />
      <span className="nc-num serif">0{PROJECTS.length + 1}</span>
      <span className="nc-main">
        <span className="chip">Ready to build</span>
        <h3>Your platform could be next.</h3>
        <p>Portals, ERPs, trackers, dashboards or something entirely new. Bring the problem; we’ll shape the product.</p>
      </span>
      <motion.span className="arrow" variants={arrowV} transition={{ duration: 0.4, ease }}><Arrow /></motion.span>
    </motion.span>
  </motion.a>
);

export default function Work({ onOpen }) {
  return (
    <section className="band wrap" id="work">
      <div className="workhead">
        <div>
          <p className="label"><Scramble text="Selected work" auto /></p>
          <h2>
            <Mask>Three platforms,</Mask>
            <Mask delay={0.1}><span className="serif" style={{ fontWeight: 400 }}>and counting.</span></Mask>
          </h2>
        </div>
        <p>Tap a card to see the story. The next one could be yours.</p>
      </div>
      <div className="cards">
        {PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} onOpen={onOpen} />)}
      </div>
      <NextCard />
    </section>
  );
}
