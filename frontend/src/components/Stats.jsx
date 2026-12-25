import { STATS } from '../data/content';
import Odo from './Odo';

export default function Stats() {
  return (
    <section className="wrap" style={{ paddingBottom: 0 }}>
      <div className="stats">
        {STATS.map(([v, t], i) => (
          <div className="stat" key={t}><Odo value={v} delay={i * 0.1} /><p>{t}</p></div>
        ))}
      </div>
    </section>
  );
}
