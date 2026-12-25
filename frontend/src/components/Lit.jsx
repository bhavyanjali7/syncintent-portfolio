import { motion, useTransform } from 'framer-motion';

/* scroll-lit words: each word brightens as `prog` passes its slice of [from, to].
   Words wrapped in *asterisks* are set in the light accent face. */
const LitWord = ({ w, prog, a, b, serif }) => {
  const opacity = useTransform(prog, [a, b], [0.13, 1]);
  const y = useTransform(prog, [a, b], [12, 0]);
  return <motion.span className={'w' + (serif ? ' serif' : '')} style={{ opacity, y }}>{w}</motion.span>;
};

export default function Lit({ text, prog, from = 0, to = 1 }) {
  const words = text.split(' ');
  return words.map((raw, i) => {
    const serif = raw.startsWith('*');
    const w = raw.replace(/\*/g, '');
    const a = from + (to - from) * (i / words.length);
    const b = from + (to - from) * ((i + 1) / words.length);
    return <LitWord key={i} w={w} prog={prog} a={a} b={b} serif={serif} />;
  });
}
