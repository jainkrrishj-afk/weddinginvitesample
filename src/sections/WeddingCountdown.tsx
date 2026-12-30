import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { wedding } from '../config/wedding';
import { art } from '../lib/ornament';
import { Unfurl } from '../components/Unfurl';

const target = Date.parse(wedding.weddingMoment), end = Date.parse(wedding.celebrationsEnd);

function Digits({ value, label, pad }: { value: number; label: string; pad: number }) {
  return (
    <div className="cd-unit">
      <div className="cd-digits">
        {String(value).padStart(pad, '0').split('').map((d, i) => (
          <span key={i} className="cd-digit"><AnimatePresence initial={false}>
            <motion.span key={d} initial={{ y: '70%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-70%', opacity: 0 }} transition={{ duration: 0.45, ease: [0.3, 0, 0.2, 1] }}>{d}</motion.span>
          </AnimatePresence></span>
        ))}
      </div>
      <p>{label}</p>
    </div>
  );
}

export function WeddingCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((target - now) / 1000));
  const parts: [string, number, number][] = [['Days', Math.floor(s / 86400), 2], ['Hours', Math.floor(s / 3600) % 24, 2], ['Minutes', Math.floor(s / 60) % 60, 2], ['Seconds', s % 60, 2]];
  const { countdown: t } = wedding;
  return (
    <section className="countdown" aria-labelledby="cd-h">
      {['tl', 'tr', 'bl', 'br'].map((k) => <img key={k} className={`cd-corner ${k}`} src={art('spray')} alt="" width="840" height="840" loading="lazy" />)}
      <div className="cd-body">
        {s > 0 ? (
          <>
            <Unfurl id="cd-h" text={t.heading} className="display" />
            <div className="cd-row" role="timer" aria-label={`${parts[0][1]} days, ${parts[1][1]} hours and ${parts[2][1]} minutes ${t.note}`}>
              <div aria-hidden="true">{parts.map(([l, v, p]) => <Digits key={l} label={l} value={v} pad={p} />)}</div>
            </div>
            <p className="cd-note">{t.note}</p>
          </>
        ) : (
          <><Unfurl id="cd-h" text={now < end ? t.during : t.after} className="display" /><p className="cd-done">{wedding.tagline}</p></>
        )}
      </div>
    </section>
  );
}
