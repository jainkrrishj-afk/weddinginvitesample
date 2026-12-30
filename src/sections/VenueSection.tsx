import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MapPin, Navigation2 } from 'lucide-react';
import { wedding } from '../config/wedding';
import { art } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const route = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export function VenueSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [50, -10]);
  const sun = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [140, -60]);
  return (
    <section id="venue" className="venue" aria-labelledby="venue-h">
      <div ref={ref} className="venue-scene">
        <div className="venue-title"><Unfurl id="venue-h" text={wedding.venue.heading} className="display" /><p>{wedding.venue.intro}</p></div>
        <motion.i className="venue-sun" style={{ y: sun }} aria-hidden="true" />
        <motion.img className="venue-palace" style={{ y }} src={art('palace')} alt="Illustration of a rose sandstone palace in Jaipur at dusk, its windows lit" width="2200" height="930" loading="lazy" />
      </div>
      <div className="zari" aria-hidden="true" />
      <ul className="venue-list">
        {wedding.events.map((e) => (
          <li key={e.id}>
            <p className="v-event">{e.name}<span>{e.date.split(',')[0]}</span></p>
            <div><h3>{e.venue.name}</h3><p>{e.venue.address}{e.venue.illustrative && ' (illustrative venue)'}</p></div>
            <div className="v-links">
              <a href={map(e.venue.mapQuery)} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.5} aria-hidden="true" />View map<span className="sr-only"> for {e.venue.name}</span></a>
              <a className="solid" href={route(e.venue.mapQuery)} target="_blank" rel="noopener noreferrer"><Navigation2 size={17} strokeWidth={1.5} aria-hidden="true" />Directions<span className="sr-only"> to {e.venue.name}</span></a>
            </div>
          </li>
        ))}
      </ul>
      <p className="venue-note">{wedding.venue.disclaimer}</p>
    </section>
  );
}
