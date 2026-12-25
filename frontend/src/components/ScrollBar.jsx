import { motion, useScroll, useSpring } from 'framer-motion';

/* page progress bar */
export default function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="bar" style={{ scaleX }} />;
}
