import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { REDUCE } from './lib/motion';
import { PROJECTS, PROJECT_IDS, MARQUEE_TOP, MARQUEE_WORK } from './data/content';

import Preloader from './components/Preloader';
import Nav from './components/Nav';
import ScrollBar from './components/ScrollBar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import Stats from './components/Stats';
import Vision from './components/Vision';
import Principles from './components/Principles';
import Services from './components/Services';
import Work from './components/Work';
import Process from './components/Process';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Panel from './components/Panel';

const fromHash = () => {
  const h = window.location.hash.slice(1);
  return PROJECT_IDS.includes(h) ? h : null;
};

/* the main website. `preload` shows the counting preloader (direct visits);
   `startAt` jumps to a section after entering from the opening page */
export default function Site({ preload = true, startAt = null }) {
  const [open, setOpen] = useState(fromHash);
  const [ready, setReady] = useState(!preload);
  const lenis = useRef(null);

  /* smooth scrolling, in-page anchor links, deep links to a case study */
  useEffect(() => {
    let raf;
    if (!REDUCE) {
      lenis.current = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
      const r = t => { lenis.current.raf(t); raf = requestAnimationFrame(r); };
      raf = requestAnimationFrame(r);
      lenis.current.stop();
    }
    const onClick = e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      if (lenis.current) lenis.current.scrollTo(el, { duration: 1.6 });
      else el.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
    };
    const onHash = () => setOpen(fromHash());
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    return () => {
      cancelAnimationFrame(raf);
      lenis.current?.destroy();
      lenis.current = null;
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  /* lock scroll while loading or while a case study is open */
  useEffect(() => {
    const lock = open || !ready;
    if (lenis.current) lock ? lenis.current.stop() : lenis.current.start();
    document.documentElement.style.overflow = lock ? 'hidden' : '';
  }, [open, ready]);

  useEffect(() => {
    if (!startAt) return;
    const t = setTimeout(() => {
      const el = document.querySelector(startAt);
      if (!el) return;
      if (lenis.current) lenis.current.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView();
    }, 30);
    return () => clearTimeout(t);
  }, []);

  const go = id => {
    setOpen(id);
    try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (e) { /* ignore */ }
  };
  const p = PROJECTS.find(x => x.id === open);

  return (
    <>
      {preload && <Preloader onDone={() => setReady(true)} />}
      <Nav ready={ready} />
      <ScrollBar />
      <main>
        <Hero ready={ready} />
        <Marquee words={MARQUEE_TOP} />
        <Manifesto />
        <Stats />
        <Services />
        <Vision />
        <Principles />
        <Marquee words={MARQUEE_WORK} />
        <Work onOpen={go} />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {p && (
          <Panel key={p.id} p={p} onClose={() => go(null)}
            onNext={() => { const n = PROJECT_IDS[PROJECT_IDS.indexOf(p.id) + 1]; if (n) go(n); }} />
        )}
      </AnimatePresence>
    </>
  );
}
