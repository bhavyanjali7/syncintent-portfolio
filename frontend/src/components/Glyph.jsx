import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

/* animated illustration on each project card */
export default function Glyph({ kind }) {
  if (kind === 'compass') return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="100" cy="100" r="88" />
      <motion.circle cx="100" cy="100" r="64" strokeDasharray="3 8" animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '100px 100px' }} />
      <motion.g style={{ transformOrigin: '100px 100px' }} animate={{ rotate: [0, 50, -30, 120, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M100 30 L114 100 L100 170 L86 100 Z" fill="currentColor" fillOpacity=".15" />
        <path d="M100 30 L114 100 L86 100 Z" fill="currentColor" />
      </motion.g>
      <circle cx="100" cy="100" r="6" fill="currentColor" />
      {[0, 90, 180, 270].map(a => (
        <line key={a} x1="100" y1="6" x2="100" y2="20" transform={`rotate(${a} 100 100)`} strokeWidth="3" />
      ))}
    </svg>
  );

  if (kind === 'grid') {
    const cells = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) cells.push([r, c]);
    return (
      <svg viewBox="0 0 200 170" fill="none" stroke="currentColor" strokeWidth="2">
        {cells.map(([r, c], i) => (
          <motion.rect key={i} x={8 + c * 32} y={8 + r * 32} width="24" height="24" rx="5" fill="currentColor"
            animate={{ fillOpacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, times: [0, 0.15, 0.8, 1], repeat: Infinity, delay: ((r * 6 + c) * 0.11) % 3.2 + (r % 2) * 0.3 }} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 170" fill="none" stroke="currentColor" strokeWidth="2">
      {[0, 1, 2].map(c => <rect key={c} x={6 + c * 72} y="6" width="64" height="158" rx="10" />)}
      {[[0, 30], [0, 66], [1, 102], [2, 30], [2, 66]].map(([c, y], i) => (
        <rect key={i} x={14 + c * 72} y={y} width="48" height="28" rx="5" fill="currentColor" fillOpacity=".18" />
      ))}
      <motion.rect y="122" width="48" height="28" rx="5" fill="currentColor"
        animate={{ x: [14, 14, 86, 86, 158, 158, 14], y: [122, 122, 30, 30, 102, 102, 122] }}
        transition={{ duration: 6, repeat: Infinity, ease, times: [0, 0.15, 0.35, 0.5, 0.7, 0.85, 1] }} />
    </svg>
  );
}
