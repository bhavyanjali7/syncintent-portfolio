import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

const SHAPES = {
  compass: ['M24 4a20 20 0 1 0 0.01 0', 'M31 17l-4 10-10 4 4-10z'],
  chart: ['M6 42h36', 'M12 36V24', 'M22 36V14', 'M32 36V20', 'M42 36V8'],
  folder: ['M4 12h14l4 5h22v25H4z', 'M4 22h40'],
  link: ['M20 28l8-8', 'M17 21l-5 5a7 7 0 0 0 10 10l5-5', 'M31 27l5-5a7 7 0 0 0-10-10l-5 5'],
  clock: ['M24 4a20 20 0 1 0 0.01 0', 'M24 12v12l8 6'],
  flag: ['M10 44V6', 'M10 8h26l-6 9 6 9H10'],
  down: ['M24 6v26', 'M14 22l10 10 10-10', 'M8 42h32'],
  check: ['M24 4a20 20 0 1 0 0.01 0', 'M15 24l6 6 12-13'],
  cal: ['M6 10h36v32H6z', 'M6 20h36', 'M16 4v10', 'M32 4v10', 'M14 28h6', 'M28 28h6', 'M14 35h6'],
  doc: ['M12 4h18l8 8v32H12z', 'M30 4v8h8', 'M18 24h14', 'M18 32h14'],
  bolt: ['M28 4 10 28h14l-4 16 18-24H24z']
};

/* line icon that draws itself when scrolled into view */
export const Icon = ({ k }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    {SHAPES[k].map((d, i) => (
      <motion.path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.12 }} />
    ))}
  </svg>
);

export const Arrow = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* brand mark, from public/logo.svg; fill follows the surrounding text colour */
export const Logo = () => (
  <svg height="32" viewBox="0 0 380 450" fill="currentColor" aria-hidden="true">
    <g transform="translate(0,450) scale(0.1,-0.1)">
      <path d="M1290 3759 c-171 -25 -330 -107 -461 -238 -176 -176 -260 -394 -246 -636 21 -355 254 -652 592 -754 67 -20 230 -42 240 -32 3 2 6 358 6 790 1 432 4 773 6 756 15 -110 79 -266 147 -360 119 -165 296 -284 492 -331 92 -22 285 -22 378 0 350 84 616 387 643 735 l6 81 -874 -1 c-481 -1 -899 -5 -929 -10z" />
      <path d="M1640 2403 l0 -510 83 -6 c145 -11 297 -60 439 -142 43 -25 80 -45 83 -45 3 0 5 227 5 504 l0 505 -42 5 c-24 3 -68 8 -98 11 -135 14 -332 90 -447 172 l-23 15 0 -509z" />
      <path d="M2469 1714 c-1 -521 -4 -785 -10 -759 -41 175 -78 263 -154 370 -241 339 -720 447 -1085 243 -235 -131 -402 -387 -426 -654 l-7 -74 887 0 c974 0 963 -1 1112 61 460 191 653 747 409 1184 -129 232 -387 399 -649 421 l-76 7 -1 -799z" />
    </g>
  </svg>
);

export const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);
