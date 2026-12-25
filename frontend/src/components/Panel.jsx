import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { PROJECTS } from '../data/content';
import useTilt from '../hooks/useTilt';
import { Arrow, CloseIcon, Icon } from './Icons';
import BeforeAfter from './BeforeAfter';
import Magnetic from './Magnetic';
import Odo from './Odo';

const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };
const list = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } };
const flowList = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.6 } } };
const flowItem = { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } };

const Feat = ({ k, t }) => {
  const tilt = useTilt(12);
  return (
    <motion.div className="feat" variants={item} style={tilt.style} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}
      whileHover={{ backgroundColor: '#fff', color: '#000' }}>
      <Icon k={k} /><b>{t}</b>
    </motion.div>
  );
};

/* case study that expands out of its card */
export default function Panel({ p, onClose, onNext }) {
  const ref = useRef(null);
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    ref.current?.focus();
    return () => window.removeEventListener('keydown', k);
  }, []);

  const next = PROJECTS[PROJECTS.indexOf(p) + 1]; // undefined on the last project: the case studies end there

  return (
    <>
      <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="panel" layoutId={'card-' + p.id} style={{ borderRadius: 28 }} transition={{ duration: 0.75, ease }}
        role="dialog" aria-modal="true" aria-label={p.name}>
        <motion.button ref={ref} className="close" onClick={onClose} aria-label="Close"
          initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 20 }} whileHover={{ rotate: 90 }}>
          <CloseIcon />
        </motion.button>
        <motion.div className="scroll" data-lenis-prevent="" variants={list} initial="hidden" animate="show"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}>
          <div className="pin">
            <div className="ph">
              <motion.div variants={item}>
                <span className="chip">{p.status}</span>
                <h1>{p.name}</h1>
                <p className="line">{p.line}</p>
              </motion.div>
              <motion.div variants={item}><BeforeAfter p={p} /></motion.div>
            </div>

            <motion.div className="pstats" variants={item}>
              {p.stats.map(([v, t], i) => <div key={t}><Odo value={v} delay={0.4 + i * 0.1} /><p>{t}</p></div>)}
            </motion.div>

            <motion.section className="sec" variants={item}>
              <h4>What it does</h4>
              <motion.div className="feats" variants={list}>
                {p.feats.map(([k, t]) => <Feat key={t} k={k} t={t} />)}
              </motion.div>
            </motion.section>

            <motion.section className="sec" variants={item}>
              <h4>How it flows</h4>
              <motion.div className="flow" variants={flowList}>
                {p.flow.map((s, i) => (
                  <motion.div className="step" key={s} variants={flowItem}>
                    <motion.span whileHover={{ scale: 1.08 }}>{s}</motion.span>
                    {i < p.flow.length - 1 && <Arrow />}
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            <motion.section className="sec" variants={item}>
              <h4>Built with</h4>
              <div className="chips">
                {p.stack.map(x => <motion.span key={x} whileHover={{ y: -4, borderColor: '#fff' }}>{x}</motion.span>)}
              </div>
            </motion.section>

            <motion.div className="pend" variants={item}>
              <button className="btn" onClick={onClose}>All work</button>
              {next && (
                <Magnetic>
                  <motion.button className="btn solid" onClick={onNext}>Next: {next.name} <Arrow /></motion.button>
                </Magnetic>
              )}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
