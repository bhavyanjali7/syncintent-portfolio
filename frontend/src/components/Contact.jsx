import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ease } from '../lib/motion';
import { EMAIL, PROJECT_TYPES } from '../data/content';
import { Arrow } from './Icons';
import Magnetic from './Magnetic';
import Scramble from './Scramble';

const Letter = ({ c, i }) => (
  <motion.span className="l" initial={{ y: '100%', opacity: 0 }} whileInView={{ y: '0%', opacity: 1 }} viewport={{ once: true }}
    transition={{ duration: 0.9, ease, delay: i * 0.035 }}
    whileHover={{ y: -24, rotate: i % 2 ? 8 : -8, transition: { type: 'spring', stiffness: 500, damping: 10 } }}>
    {c === ' ' ? '\u00a0' : c}
  </motion.span>
);

/* enquiry form: opens the visitor's email app with everything filled in */
const EnquiryForm = () => {
  const [f, setF] = useState({ name: '', email: '', org: '', msg: '' });
  const [types, setTypes] = useState([]);
  const [sent, setSent] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const toggle = t => setTypes(types.includes(t) ? types.filter(x => x !== t) : [...types, t]);

  const submit = e => {
    e.preventDefault();
    const subject = `New project enquiry: ${f.org || f.name}`;
    const lines = [`Name: ${f.name}`, `Email: ${f.email}`];
    if (f.org) lines.push(`Organisation: ${f.org}`);
    if (types.length) lines.push(`Interested in: ${types.join(', ')}`);
    lines.push('', f.msg);
    const body = lines.join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="fields2">
        <label className="field"><span>Your name</span><input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
        <label className="field"><span>Email</span><input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
      </div>
      <label className="field"><span>College or company</span><input value={f.org} onChange={set('org')} autoComplete="organization" /></label>
      <fieldset className="field opts">
        <legend>What do you need?</legend>
        <div>
          {PROJECT_TYPES.map(t => (
            <button type="button" key={t} className={'opt' + (types.includes(t) ? ' on' : '')} aria-pressed={types.includes(t)} onClick={() => toggle(t)}>{t}</button>
          ))}
        </div>
      </fieldset>
      <label className="field"><span>How does your team work today?</span>
        <textarea required rows={4} value={f.msg} onChange={set('msg')} placeholder="The spreadsheets, forms and apps you juggle…" data-lenis-prevent="" />
      </label>
      <div className="fsub">
        <Magnetic strength={0.2}>
          <motion.button type="submit" className="btn solid" whileTap={{ scale: 0.96 }}>Send enquiry <Arrow /></motion.button>
        </Magnetic>
        <AnimatePresence>
          {sent && (
            <motion.span className="fnote" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              Your email app should open with the message ready to send.
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
};

export default function Contact() {
  return (
    <section className="band wrap" id="contact">
      <p className="label"><Scramble text="Start a project" auto /></p>
      <h2 aria-label="Let’s build yours.">
        <span aria-hidden="true" style={{ display: 'block' }}>
          {'Let’s build'.split('').map((c, i) => <Letter key={i} c={c} i={i} />)}
        </span>
        <span aria-hidden="true" className="serif" style={{ display: 'block', fontWeight: 400, letterSpacing: '-.005em' }}>
          {'yours.'.split('').map((c, i) => <Letter key={i} c={c} i={i + 11} />)}
        </span>
      </h2>
      <div className="cgrid">
        <div>
          <p className="intro">Tell us how your team works today. We’ll show you what one platform could look like.</p>
          <p className="intro" style={{ marginTop: 18 }}>Prefer email? Write to us directly.</p>
          <Magnetic strength={0.2}>
            <motion.a className="mail syne" href={'mailto:' + EMAIL} whileHover={{ x: 8 }}>{EMAIL} <Arrow size={26} /></motion.a>
          </Magnetic>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
