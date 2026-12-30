import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { wedding } from '../config/wedding';
import { archPath, art, asset } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';
import { Mandala } from '../components/Mandala';
import { Monogram } from '../components/Monogram';

export function ClosingSection({ onReplay }: { onReplay: () => void }) {
  const { closing, couple, studio, theme } = wedding;
  return (
    <footer className="closing">
      <motion.div className="closing-mandala" initial={{ opacity: 0, rotate: -20 }} whileInView={{ opacity: 0.2, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 3 }}><Mandala stroke={theme.colors.goldMuted} /></motion.div>
      <div className="closing-body">
        <div className="closing-mono">
          <svg viewBox="0 0 200 220" aria-hidden="true">
            {[0, 9].map((g) => <motion.path key={g} d={archPath(20 + g, 110, 160 - g * 2, 95 - g, 5, 92 - g)} fill="none" stroke={theme.colors.goldMuted} strokeWidth={g ? 0.8 : 1.8} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, delay: g * 0.03, ease: 'easeInOut' }} />)}
          </svg><Monogram />
        </div>
        <Unfurl text={closing.heading} className="display" />
        <p className="closing-text">{closing.text}</p>
        <p className="closing-sign">{closing.signoff}<span>{couple.groom.first} &amp; {couple.bride.first}</span></p>
        <motion.div className="diyas" initial="off" whileInView="lit" viewport={{ once: true, amount: 0.6 }} transition={{ staggerChildren: 0.22, delayChildren: 0.2 }} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="diya"><motion.i variants={{ off: { opacity: 0, scale: 0.3 }, lit: { opacity: 1, scale: 1 } }} transition={{ duration: 0.8 }}><b /></motion.i><img src={art('diya')} alt="" width="360" height="348" loading="lazy" /></span>)}
        </motion.div>
        <div className="closing-links"><a href="#home"><ArrowUp size={18} strokeWidth={1.5} aria-hidden="true" />Back to top</a><button type="button" onClick={onReplay}>Open the envelope again</button></div>
      </div>
      <div className="zari" aria-hidden="true" />
      <div className="colophon">
        <p>Sample invitation. The couple and all details are fictional.</p>
        {studio.show && <p className="studio-credit"><img src={asset(studio.logo)} alt="" width="192" height="192" loading="lazy" />Designed by {studio.name}</p>}
      </div>
    </footer>
  );
}
