import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { wedding } from '../config/wedding';
import { art, asset } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';

export function OurStory() {
  const { story, couple, tagline } = wedding;
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-4%', '4%']);
  return (
    <section id="story" className="story" aria-labelledby="story-h">
      <div className="story-grid">
        <div className="story-head"><Unfurl id="story-h" text={story.heading} className="display" /><p className="tagline">{tagline}</p></div>
        <motion.figure ref={ref} className="story-plate" initial="shut" whileInView="open" viewport={{ once: true, amount: 0.15 }}>
          <motion.div className="plate-mount" variants={{ shut: { clipPath: 'inset(0% 0% 100% 0%)' }, open: { clipPath: 'inset(0% 0% 0% 0%)' } }} transition={{ duration: 1.5, ease: [0.6, 0, 0.2, 1] }}><div className="plate-window"><motion.img style={{ y: drift, scale: 1.09 }} src={asset(story.image.src)} alt={story.image.alt} width="1170" height="1534" loading="lazy" /></div></motion.div>
          <figcaption>{story.image.caption}</figcaption>
        </motion.figure>
        <motion.blockquote className="story-lead" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.3 }}>
          <p>{story.lead}</p><footer>{couple.groom.full} and {couple.bride.full}</footer>
        </motion.blockquote>
        <div className="story-chapters">
          {story.chapters.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
        </div>
        <img className="story-plant" src={art('plant')} alt="" width="728" height="896" loading="lazy" />
      </div>
    </section>
  );
}
