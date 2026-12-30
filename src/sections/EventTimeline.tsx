import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { wedding, type WeddingEvent } from '../config/wedding';
import { art } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';
import { Mandala } from '../components/Mandala';

const inView = { once: true, amount: 0.25 } as const;

/** A figure whose gait is tied to scrolling: it only walks when the guest moves. */
function Walker({ name, w, h, p, phase, className }: { name: string; w: number; h: number; p: MotionValue<number>; phase: number; className: string }) {
  const reduced = useReducedMotion();
  const y = useTransform(p, (v) => (reduced ? 0 : -Math.abs(Math.sin(v * 34 + phase)) * 7));
  const rotate = useTransform(p, (v) => (reduced ? 0 : Math.sin(v * 34 + phase) * 0.9));
  return <motion.img className={className} style={{ y, rotate, transformOrigin: '50% 100%' }} src={art(name)} alt="" width={w} height={h} />;
}

function Baraat() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(p, [0, 1], reduced ? ['-50%', '-50%'] : ['-108%', '8%']);
  const back = useTransform(p, [0, 1], reduced ? ['0%', '0%'] : ['-6%', '2%']);
  return (
    <div ref={ref} className="baraat" role="img" aria-label="Painted wedding procession: an elephant with a howdah, the groom on a white horse and a trumpeter leading the way">
      <motion.div className="baraat-garden" style={{ x: back }}>{Array.from({ length: 12 }, (_, i) => <img key={i} src={art(i % 2 ? 'plant-ivory' : 'plant')} alt="" width="728" height="896" loading="lazy" />)}</motion.div>
      <motion.div className="baraat-line" style={{ x }}>
        <Walker name="elephant" w={830} h={718} p={p} phase={0} className="w-elephant" />
        <Walker name="groom" w={725} h={719} p={p} phase={1.1} className="w-groom" />
        <Walker name="trumpeter" w={481} h={702} p={p} phase={2.3} className="w-trumpeter" />
      </motion.div>
      <div className="zari" />
    </div>
  );
}

function Details({ e, children }: { e: WeddingEvent; children?: ReactNode }) {
  return (
    <>
      <p className="ev-day"><span>{e.number}</span>{e.day}</p>
      <Unfurl as="h3" text={e.name} className="ev-name" id={`${e.id}-h`} />
      <p className="ev-line">{e.line}</p>
      {children}
      <Facts e={e} />
    </>
  );
}
const Facts = ({ e }: { e: WeddingEvent }) => (
  <dl className="ev-facts">
    <div><dt>When</dt><dd>{e.date}<br />{e.time}</dd></div>
    <div><dt>Where</dt><dd>{e.venue.name}<br />{e.venue.address}</dd></div>
    <div><dt>Dress code</dt><dd>{e.dress.title}</dd></div>
  </dl>
);

const strands = [62, 40, 74, 52, 88, 46, 66, 36, 78, 54, 70, 44];

function Haldi({ e }: { e: WeddingEvent }) {
  return (
    <article className="ev ev-haldi" aria-labelledby={`${e.id}-h`}>
      <div className="haldi-curtain" aria-hidden="true">
        {strands.map((h, i) => <motion.i key={i} style={{ height: `${h}%`, backgroundImage: `url(${art('garland')})` }} initial={{ y: '-100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1.3, delay: (i % 6) * 0.07 }} />)}
      </div>
      <motion.div className="haldi-art" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 1.1, delay: 0.3 }}><img src={art('kalash')} alt="Brass kalash with mango leaves and a coconut, ringed with marigolds" width="900" height="1155" loading="lazy" /></motion.div>
      <div className="ev-copy"><Details e={e} /></div>
    </article>
  );
}

function Mehendi({ e }: { e: WeddingEvent }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-14, 14]);
  return (
    <article ref={ref} className="ev ev-mehendi" aria-labelledby={`${e.id}-h`}>
      <motion.div className="mehendi-mandala" initial="bare" whileInView="drawn" viewport={{ once: true, amount: 0.15 }}>
        <motion.div variants={{ bare: { clipPath: 'circle(0% at 50% 50%)' }, drawn: { clipPath: 'circle(52% at 50% 50%)' } }} transition={{ duration: 2.4, ease: [0.4, 0, 0.2, 1] }}>
          <motion.div style={{ rotate }}><Mandala stroke="#d5cf9f" /></motion.div>
        </motion.div>
      </motion.div>
      <img className="mehendi-plant" src={art('plant-ivory')} alt="" width="728" height="896" loading="lazy" />
      <div className="ev-copy"><Details e={e} /></div>
    </article>
  );
}

function Wedding({ e }: { e: WeddingEvent }) {
  return (
    <article className="ev ev-wedding" aria-labelledby={`${e.id}-h`}>
      <div className="wed-top"><p className="ev-day"><span>{e.number}</span>{e.day}</p><Unfurl as="h3" text={e.name} className="ev-name" id={`${e.id}-h`} /><p className="ev-line">{e.line}</p></div>
      <div className="wed-scene">
        <motion.img className="wed-mandap" src={art('mandap')} alt="Wedding mandap with a domed canopy, rose drapes, marigold garlands and the sacred fire" width="1875" height="1588" loading="lazy" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView} transition={{ duration: 1.6 }} />
        <i className="wed-fire" aria-hidden="true" />
        <motion.img className="wed-groom" src={art('groom')} alt="" width="725" height="719" loading="lazy" initial={{ x: '-45%', opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={inView} transition={{ duration: 1.8, delay: 0.3 }} />
      </div>
      <Facts e={e} />
    </article>
  );
}

function Reception({ e }: { e: WeddingEvent }) {
  return (
    <article className="ev ev-reception" aria-labelledby={`${e.id}-h`}>
      <div className="ev-copy"><Details e={e} /></div>
      <div className="niches" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div key={i} className="niche" initial="off" whileInView="lit" viewport={{ once: true, amount: 0.4 }}>
            <img src={art('niche')} alt="" width="468" height="676" loading="lazy" />
            <motion.i variants={{ off: { opacity: 0 }, lit: { opacity: 1 } }} transition={{ delay: 0.3 + ((i * 5) % 6) * 0.22, duration: 0.9 }}><b /><b /><b /></motion.i>
          </motion.div>
        ))}
      </div>
    </article>
  );
}

const panels = { haldi: Haldi, mehendi: Mehendi, wedding: Wedding, reception: Reception };

export function EventTimeline() {
  return (
    <section id="celebrations" aria-labelledby="cel-h">
      <div className="cel-open"><Unfurl id="cel-h" text={wedding.celebrationsHeading} className="display" /><p className="cel-ask">{wedding.invitation.main}</p><p>{wedding.dateRange}<br />{wedding.location.full}</p></div>
      <Baraat />
      {wedding.events.map((e) => { const P = panels[e.id]; return <P key={e.id} e={e} />; })}
    </section>
  );
}
