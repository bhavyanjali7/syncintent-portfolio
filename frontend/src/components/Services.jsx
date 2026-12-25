import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { SERVICES } from '../data/content';
import { Arrow, Icon } from './Icons';
import Mask from './Mask';
import Scramble from './Scramble';

const cardV = { rest: { color: '#fff' }, hover: { color: '#000' } };
const fillV = { rest: { scaleY: 0 }, hover: { scaleY: 1 } };

export default function Services() {
  return (
    <section className="band wrap" id="services">
      <div className="workhead">
        <div>
          <p className="label"><Scramble text="What we build" auto /></p>
          <h2>
            <Mask>Platforms shaped</Mask>
            <Mask delay={0.1}><span className="serif" style={{ fontWeight: 400 }}>around your work.</span></Mask>
          </h2>
        </div>
        <p>Three shipped. Plenty more to build.</p>
      </div>
      <div className="svc">
        {SERVICES.map((s, i) => {
          const Tag = s.link ? motion.a : motion.div;
          return (
            <Tag className={'sv' + (s.link ? ' sv-open' : '')} key={s.title} href={s.link} data-cursor={s.link ? 'Talk' : undefined}
              variants={cardV} initial="rest" animate="rest" whileHover="hover" transition={{ duration: 0.4 }}>
              <motion.span className="fl" variants={fillV} transition={{ duration: 0.55, ease }} />
              <motion.div className="svin" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}>
                <div className="svtop"><span className="svn serif">0{i + 1}</span><Icon k={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={'chip' + (s.tag.startsWith('Built') ? '' : ' chip-open')}>{s.tag}{s.link && <Arrow size={14} />}</span>
              </motion.div>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}
