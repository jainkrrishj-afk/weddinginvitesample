import { motion } from 'motion/react';
import { wedding } from '../config/wedding';
import { Unfurl } from '../components/Unfurl';

/** A length of dyed cloth: each fold is one shade a guest could wear. */
function Drape({ shades, id }: { shades: string[]; id: string }) {
  const n = shades.length * 2, w = 240 / n;
  return (
    <svg viewBox="0 0 240 420" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`fold-${id}`}><stop offset="0" stopColor="#1c0a10" stopOpacity=".34" /><stop offset=".3" stopColor="#fff" stopOpacity=".16" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c0a10" stopOpacity=".26" /></linearGradient>
        <linearGradient id={`top-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c0a10" stopOpacity=".38" /><stop offset=".16" stopColor="#1c0a10" stopOpacity="0" /></linearGradient>
        <pattern id={`zari-${id}`} width="15" height="30" patternUnits="userSpaceOnUse"><path d="M7.5 5l5 9-5 9-5-9Z" fill="none" stroke="#7d5f2c" /><circle cx="7.5" cy="14" r="1.6" fill="#7d5f2c" /></pattern>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const x = i * w, s = i % 2 ? 6 : -4, b = 396 + (i % 2 ? 14 : 0);
        const d = `M${x} 0C${x + s} 130 ${x - s} 270 ${x} ${b}Q${x + w / 2} ${b + 12} ${x + w + 0.6} ${396 + (i % 2 ? 0 : 14)}C${x + w - s} 270 ${x + w + s} 130 ${x + w + 0.6} 0Z`;
        return <g key={i}><path d={d} fill={shades[Math.floor(i / 2)]} /><path d={d} fill={`url(#fold-${id})`} /></g>;
      })}
      <g opacity=".92"><path d="M0 352H240V382H0Z" fill="#d9bd83" /><path d="M0 352H240V382H0Z" fill={`url(#zari-${id})`} /><path d="M0 350H240M0 384H240M0 345H240" stroke="#a98545" strokeWidth="1.6" /></g>
      {Array.from({ length: n }, (_, i) => <rect key={i} x={i * w} y="342" width={w} height="44" fill={`url(#fold-${id})`} opacity=".75" />)}
      <rect width="240" height="420" fill={`url(#top-${id})`} style={{ mixBlendMode: 'multiply' }} opacity=".7" />
    </svg>
  );
}

export function DressCode() {
  return (
    <section className="dress" aria-labelledby="dress-h">
      <Unfurl id="dress-h" text={wedding.dressHeading} className="display" />
      <div className="dress-rail" aria-hidden="true" />
      <ul className="dress-row">
        {wedding.events.map((e, i) => (
          <li key={e.id}>
            <motion.div className="drape" initial={{ scaleY: 0.04 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 1.3, delay: i * 0.12, ease: [0.3, 0.9, 0.3, 1] }}><Drape id={e.id} shades={e.dress.swatches} /></motion.div>
            <div className="dress-copy">
              <h3>{e.name}</h3><p className="dress-title">{e.dress.title}</p>
              <p>{e.dress.note}</p><p className="dress-names">{e.dress.names}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
