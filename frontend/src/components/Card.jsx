import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import useTilt from '../hooks/useTilt';
import { Arrow } from './Icons';
import Glyph from './Glyph';

const cardV = { rest: { color: '#fff' }, hover: { color: '#000' } };
const fillV = { rest: { scaleY: 0 }, hover: { scaleY: 1 } };
const arrowV = { rest: { rotate: 0 }, hover: { rotate: -45 } };

export default function Card({ p, i, onOpen }) {
  const tilt = useTilt(9);
  return (
    <motion.div initial={{ opacity: 0, y: 120, rotateX: 35 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease, delay: i * 0.14 }} style={{ transformOrigin: '50% 100%' }}>
      <motion.button className="card" layoutId={'card-' + p.id} onClick={() => onOpen(p.id)} data-cursor="Open"
        style={{ borderRadius: 28, ...tilt.style }} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}
        variants={cardV} initial="rest" animate="rest" whileHover="hover" whileFocus="hover" whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.45, ease }} aria-label={'Open ' + p.name}>
        <motion.span className="fill" variants={fillV} transition={{ duration: 0.55, ease }} />
        <span><span className="chip">{p.status}</span></span>
        <span className="glyph"><Glyph kind={p.glyph} /></span>
        <h3>{p.name}</h3>
        <p className="line">{p.line}</p>
        <span className="foot">
          <span className="num">{p.headline[0]}<small>{p.headline[1]}</small></span>
          <motion.span className="arrow" variants={arrowV} transition={{ duration: 0.4, ease }}><Arrow /></motion.span>
        </span>
      </motion.button>
    </motion.div>
  );
}
