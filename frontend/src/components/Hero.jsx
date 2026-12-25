import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ease } from '../lib/motion';
import { TAGLINE, HERO_SUB } from '../data/content';
import { Arrow } from './Icons';
import Magnetic from './Magnetic';
import Particles from './Particles';
import { FlipWord } from './Tagline';

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useTransform(scrollYProgress, [0, 0.75], [0, 1]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const clickable = useTransform(scrollYProgress, v => (v > 0.18 ? 'none' : 'auto'));
  const cap = useTransform(scrollYProgress, [0.55, 0.75, 0.95, 1], [0, 1, 1, 0.6]);
  const capY = useTransform(scrollYProgress, [0.55, 0.8], [40, 0]);

  return (
    <section className="hero" id="top" ref={ref}>
      <h1 className="sr">SyncIntent: {HERO_SUB}</h1>
      <div className="stage">
        <Particles progress={p} ready={ready} />
        <motion.div className="hk" style={{ opacity: fadeOut }} initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.6 }}>
          <span>Full-stack product studio</span><span>Move your cursor · click to scatter</span>
        </motion.div>
        <motion.div className="hb" style={{ opacity: fadeOut, y: lift }}>
          <p className="htag serif" aria-label={TAGLINE}>
            {TAGLINE.split(' ').map((w, i) => (
              <span className="w" key={i} aria-hidden="true">
                <motion.span initial={{ y: '110%' }} animate={{ y: ready ? '0%' : '110%' }}
                  transition={{ duration: 1.2, ease, delay: 0.5 + i * 0.08 }}>{w === 'skills' ? <FlipWord /> : w}</motion.span>
              </span>
            ))}
          </p>
          <motion.div className="hside" style={{ pointerEvents: clickable }}
            initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, ease, delay: 1 }}>
            <p className="hsub">{HERO_SUB}</p>
            <div className="hcta">
              <Magnetic strength={0.25}>
                <a className="btn solid" href="#contact">Start a project <Arrow /></a>
              </Magnetic>
              <a className="btn" href="#work">See our work</a>
            </div>
          </motion.div>
        </motion.div>
        <motion.p className="gcap serif" style={{ opacity: cap, y: capY }}>Scattered tools, one connected system.</motion.p>
      </div>
    </section>
  );
}
