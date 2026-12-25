import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { ease, REDUCE } from '../lib/motion';
import { TAGLINE, OPENING_BLURB } from '../data/content';
import { Logo } from './Icons';
import Magnetic from './Magnetic';
import Tagline from './Tagline';
import SyncField from './SyncField';

const NAME = 'SyncIntent';
const SECTIONS = [['Work', '#work'], ['Vision', '#vision'], ['Contact', '#contact']];
const wipeEase = [0.76, 0, 0.24, 1];

/* Full-screen opening page shown before the website: a "sync" sequence.
   Scattered tool fragments are pulled in (SyncField) while two discs (the logo's two
   circles) slide in from the sides and overlap, cut out by mix-blend-mode: difference.
   Each fragment lands on a letter slot and dissolves into it, so the tools come together
   to form "SyncIntent"; the tagline and Enter follow once the name is complete.
   Hovering Enter merges the discs ("in sync"); entering wipes the screen white. */
export default function Opening({ onEnter }) {
  const [started, setStarted] = useState(REDUCE);
  const [hover, setHover] = useState(false);
  const [sync, setSync] = useState([0, 0]); // fragments synced, total
  const [shown, setShown] = useState(() => NAME.split('').map(() => REDUCE)); // title letters assembled so far
  const complete = shown.every(Boolean);
  const letterEls = useRef([]);
  const [leaving, setLeaving] = useState(null);
  const leavingRef = useRef(false);
  const btn = useRef(null);

  // pointer position in -1..1, and disc separation in units of the disc radius
  const mx = useSpring(0, { stiffness: 60, damping: 16 });
  const my = useSpring(0, { stiffness: 60, damping: 16 });
  const sep = useSpring(REDUCE ? 0.5 : 3.4, { stiffness: 38, damping: 13 });
  const drift = useSpring(1, { stiffness: 60, damping: 16 }); // 0 while "in sync", so the discs line up exactly

  // x/y as a percentage of the disc's own width (100% = 2 radii)
  const lx = useTransform([sep, mx, drift], ([s, m, d]) => `${-s * 50 + m * d * 11}%`);
  const rx = useTransform([sep, mx, drift], ([s, m, d]) => `${s * 50 - m * d * 5}%`);
  const ly = useTransform([my, drift], ([m, d]) => `${m * d * 8}%`);
  const ry = useTransform([my, drift], ([m, d]) => `${-m * d * 5}%`);
  const ring = useTransform(sep, [0, 0.12], [1, 0]);

  useEffect(() => { const t = setTimeout(() => setStarted(true), 1500); return () => clearTimeout(t); }, []); // discs arrive as the fragments do
  useEffect(() => { sep.set(!started ? 3.4 : hover ? 0 : 0.5); drift.set(hover ? 0 : 1); }, [started, hover]);

  const enter = (target = null, origin) => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    if (REDUCE) { onEnter(target); return; }
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    if (origin) { x = origin.x; y = origin.y; }
    else if (btn.current) { const r = btn.current.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    setHover(true);
    setLeaving({ x, y, target });
  };

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const move = e => { mx.set((e.clientX / window.innerWidth - 0.5) * 2); my.set((e.clientY / window.innerHeight - 0.5) * 2); };
    const key = e => { if (['Enter', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); enter(); } };
    const wheel = e => { if (e.deltaY > 12) enter(); };
    let ty = null;
    const ts = e => { ty = e.touches[0].clientY; };
    const tm = e => { if (ty !== null && ty - e.touches[0].clientY > 60) enter(); };
    window.addEventListener('pointermove', move);
    window.addEventListener('keydown', key);
    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('touchstart', ts, { passive: true });
    window.addEventListener('touchmove', tm, { passive: true });
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('pointermove', move);
      window.removeEventListener('keydown', key);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', ts);
      window.removeEventListener('touchmove', tm);
    };
  }, []);

  const fade = delay => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } });
  const after = (delay = 0) => ({ initial: { opacity: 0, y: 16 }, animate: complete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }, transition: { duration: 0.9, ease, delay } });
  const diag = Math.hypot(window.innerWidth, window.innerHeight);

  return (
    <section className="op" aria-label="SyncIntent opening">
      {!REDUCE && <SyncField letters={letterEls} onSynced={(a, b) => setSync([a, b])} onLetters={setShown} />}
      <motion.div className="op-disc" style={{ x: lx, y: ly }} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease, delay: REDUCE ? 0 : 1.3 }} />
      <motion.div className="op-disc" style={{ x: rx, y: ry }} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease, delay: REDUCE ? 0 : 1.4 }} />
      <motion.div className="op-ring" style={{ opacity: ring }} aria-hidden="true" />

      <h1 className="op-title" aria-label={NAME}>
        {NAME.split('').map((c, i) => (
          <span className="ol" key={i} aria-hidden="true" ref={el => (letterEls.current[i] = el)}>
            {/* each letter blooms out of the fragment that lands on it */}
            <motion.span initial={{ opacity: 0, scale: 1.5, filter: 'blur(12px)' }}
              animate={shown[i] ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 1.5, filter: 'blur(12px)' }}
              transition={{ duration: 0.7, ease }}>{c}</motion.span>
          </span>
        ))}
      </h1>
      <motion.p className="op-tag serif" aria-label={TAGLINE} {...after(0.15)}><Tagline /></motion.p>

      <motion.header className="op-top" {...fade(0.3)}>
        <span className="logo syne"><Logo /> SyncIntent</span>
        <div className="op-menu" role="navigation" aria-label="Jump to">
          {SECTIONS.map(([t, h]) => (
            <button key={t} onClick={e => enter(h, { x: e.clientX, y: e.clientY })}>{t}</button>
          ))}
        </div>
      </motion.header>

      <div className="op-bot">
        <motion.p {...after(0.5)}>{OPENING_BLURB}</motion.p>
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={complete ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.35 }}>
          <Magnetic strength={0.3}>
            <button ref={btn} className="op-enter" onClick={e => enter(null, e.clientX ? { x: e.clientX, y: e.clientY } : null)}
              onPointerEnter={() => setHover(true)} onPointerLeave={() => !leavingRef.current && setHover(false)}
              onFocus={() => setHover(true)} onBlur={() => !leavingRef.current && setHover(false)}>
              <motion.svg viewBox="0 0 200 200" aria-hidden="true" animate={REDUCE ? {} : { rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}>
                <defs><path id="op-circle" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" /></defs>
                <text><textPath href="#op-circle" textLength="520">ENTER THE STUDIO • GOOD SKILLS, GOOD COMPANY •</textPath></text>
              </motion.svg>
              <span>Enter</span>
            </button>
          </Magnetic>
        </motion.div>
        <motion.p className="r" aria-live="polite" {...fade(0.4)}>
          {hover ? 'In sync.'
            : sync[1] && sync[0] < sync[1] ? `Syncing tools · ${String(sync[0]).padStart(2, '0')}/${String(sync[1]).padStart(2, '0')}`
            : 'In sync · Scroll or press Enter'}
        </motion.p>
      </div>

      {leaving && (
        <motion.div className="op-wipe"
          initial={{ clipPath: `circle(0px at ${leaving.x}px ${leaving.y}px)` }}
          animate={{ clipPath: `circle(${diag}px at ${leaving.x}px ${leaving.y}px)` }}
          transition={{ duration: 0.9, ease: wipeEase, delay: 0.25 }}
          onAnimationComplete={() => onEnter(leaving.target)} />
      )}
    </section>
  );
}
