import { motion, type Variants } from 'motion/react';

const word: Variants = { hidden: { y: '108%' }, show: { y: 0, transition: { duration: 0.95, ease: [0.2, 0.75, 0.2, 1] } } };

/** Heading whose words rise from behind a fold, like a card being unfolded. A newline in the text forces a line break. */
export function Unfurl({ text, as = 'h2', id, className = '', play }: { text: string; as?: 'h1' | 'h2' | 'h3'; id?: string; className?: string; play?: boolean }) {
  const Tag = motion[as];
  const trigger = play === undefined ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } } : { animate: play ? 'show' : 'hidden' };
  return (
    <Tag id={id} className={className} initial="hidden" {...trigger} transition={{ staggerChildren: 0.075 }}>
      {text.split(/ |(?<=\n)/).map((w, i) => (
        <span key={i}><span className="unfurl"><motion.span variants={word}>{w.trim()}</motion.span></span>{w.endsWith('\n') ? <br /> : ' '}</span>
      ))}
    </Tag>
  );
}
