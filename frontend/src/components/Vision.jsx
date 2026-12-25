import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { VISION, MISSION } from '../data/content';
import Lit from './Lit';
import Scramble from './Scramble';

/* vision and mission side by side on one screen: black | white.
   The white mission panel wipes in from the right while the words light up on scroll. */
export default function Vision() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.75'] });
  const wipe = useTransform(p, [0.2, 0.55], ['inset(0 0 0 100%)', 'inset(0 0 0 0%)']);

  return (
    <section className="vm wrap" id="vision" ref={ref}>
      <p className="label"><Scramble text="Why we exist" auto /></p>
      <div className="vm-grid">
        <div className="vm-col">
          <span className="pill">Our vision</span>
          <h3 className="serif">Where we’re headed</h3>
          <p className="vm-text"><Lit text={VISION} prog={p} from={0.05} to={0.5} /></p>
        </div>
        <motion.div className="vm-col wht" style={{ clipPath: wipe }}>
          <span className="pill">Our mission</span>
          <h3 className="serif">How we get there</h3>
          <p className="vm-text"><Lit text={MISSION} prog={p} from={0.45} to={0.95} /></p>
        </motion.div>
      </div>
    </section>
  );
}
