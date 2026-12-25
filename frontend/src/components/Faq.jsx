import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ease } from '../lib/motion';
import { FAQ } from '../data/content';
import Mask from './Mask';
import Scramble from './Scramble';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="band wrap" id="faq">
      <div className="faqgrid">
        <div>
          <p className="label"><Scramble text="Questions" auto /></p>
          <h2>
            <Mask>Good</Mask>
            <Mask delay={0.1}><span className="serif" style={{ fontWeight: 400 }}>to know.</span></Mask>
          </h2>
        </div>
        <div className="faq">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div className="qa" key={q}>
                <button className="q" aria-expanded={isOpen} aria-controls={'faq-' + i} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{q}</span>
                  <motion.span className="plus" animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? '#fff' : '#000', color: isOpen ? '#000' : '#fff' }}
                    transition={{ duration: 0.4, ease }} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={'faq-' + i} className="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }}>
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
