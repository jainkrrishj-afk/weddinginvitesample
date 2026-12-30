import { useEffect, useRef, useState } from 'react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import { wedding } from '../config/wedding';
import { art, jaalSvg } from '../lib/ornament';
import { Monogram } from '../components/Monogram';

const FLAP = 'M0 0H600C566 44 500 100 432 146C402 166 374 178 352 200C332 220 318 234 300 252C282 234 268 220 248 200C226 178 198 166 168 146C100 100 34 44 0 0Z';
const ease = [0.6, 0, 0.2, 1] as const;

function Seal({ half }: { half: 'l' | 'r' }) {
  return (
    <span className={`seal-half seal-${half}`}>
      <img src={art('seal')} alt="" width="480" height="480" /><Monogram className="seal-mono" />
    </span>
  );
}

export function InvitationIntro({ onBegin, onDone }: { onBegin: () => void; onDone: () => void }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();
  const alive = useRef(true);
    const c = wedding.theme.colors;

  useEffect(() => { alive.current = true; scope.current.focus({ preventScroll: true }); return () => { alive.current = false; }; }, [scope]);

  const open = async () => {
    if (opening) return;
    setOpening(true);
    if (reduced) { onBegin(); onDone(); return; }
    animate('.intro-prompt', { opacity: 0 }, { duration: 0.25 });
    animate('.seal-l', { x: -26, y: 16, rotate: -16, opacity: 0 }, { duration: 0.6, ease: [0.3, 0, 0.6, 1] });
    await animate('.seal-r', { x: 28, y: 22, rotate: 14, opacity: 0 }, { duration: 0.6, ease: [0.3, 0, 0.6, 1] });
    if (!alive.current) return;
    animate('.env-flap', { rotateX: 180 }, { duration: 0.75, ease });
    await animate('.env-flap', { zIndex: [5, 5, 1, 1] }, { duration: 0.75, times: [0, 0.5, 0.51, 1], ease: 'linear' });
    if (!alive.current) return;
    animate('.herald', { opacity: 0 }, { duration: 0.6 });
    await animate('.env-card', { y: '-62%' }, { duration: 0.75, ease });
    if (!alive.current) return;
    // The card leaves the pocket and grows until its paper becomes the page.
    animate('.env-card', { zIndex: 9 }, { duration: 0 });
    animate('.env-card > *', { opacity: 0 }, { duration: 0.35, delay: 0.3 });
    animate('.env-shell, .env-flap', { opacity: 0 }, { duration: 0.5, delay: 0.15 });
    await animate('.env-card', { y: '0%', scale: Math.max(innerWidth, innerHeight * 1.5) / 230 }, { duration: 0.85, ease: [0.7, 0, 0.5, 1] });
    if (!alive.current) return;
    onBegin();
    await animate(scope.current, { opacity: 0 }, { duration: 0.6 });
    onDone();
  };

  return (
    <motion.div ref={scope} className="intro" tabIndex={-1} role="dialog" aria-label="Wedding invitation envelope" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <motion.div className="intro-ground" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1 }} />
      <svg className="intro-frame" aria-hidden="true"><motion.rect x="0.5%" y="0.5%" width="99%" height="99%" fill="none" stroke={c.gold} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: 'easeInOut' }} /></svg>
      <motion.div className="toran" style={{ backgroundImage: `url(${art('toran')})` }} initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.15 }} aria-hidden="true" />

      <div className="intro-stage">
        {(['left', 'right'] as const).map((side) => (
          <motion.img key={side} className={`herald herald-${side}`} src={art('trumpeter')} alt="" width="481" height="702"
            initial={{ opacity: 0, x: side === 'left' ? -30 : 30, scaleX: side === 'left' ? 1 : -1 }} animate={{ opacity: 1, x: 0, scaleX: side === 'left' ? 1 : -1 }} transition={{ delay: 0.75, duration: 0.9 }} />
        ))}
        <motion.button type="button" className="envelope" onClick={open} aria-label={`${wedding.invitation.envelopePrompt} From ${wedding.couple.groom.first} and ${wedding.couple.bride.first}`}
          initial={{ opacity: 0, scale: 0.93, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>
          <span className="env-shell env-back" />
          <span className="env-card">
            <span className="env-card-inner">
              {wedding.invocation && <span className="invocation" lang="sa">{wedding.invocation}</span>}
              <span className="env-names">{wedding.couple.groom.first} <i>&amp;</i> {wedding.couple.bride.first}</span>
              <span className="env-tag">{wedding.tagline}</span>
              <span className="env-date">{wedding.dateRange}</span>
            </span>
          </span>
          <span className="env-shell env-pocket">
            <svg viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id="envjaal" width="48" height="72" patternUnits="userSpaceOnUse" viewBox="0 0 80 120"><g dangerouslySetInnerHTML={{ __html: jaalSvg(c.goldMuted) }} /></pattern>
                <linearGradient id="foldL" x1="0" x2="1"><stop offset="0" stopColor="#7a2a43" /><stop offset="1" stopColor={c.maroon} /></linearGradient>
                <linearGradient id="foldB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74263f" /><stop offset="1" stopColor="#5a1a2f" /></linearGradient>
                <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.gold} /><stop offset=".3" stopColor="#efdcae" /><stop offset=".5" stopColor={c.gold} /><stop offset=".75" stopColor="#e8d09a" /><stop offset="1" stopColor="#94733a" /></linearGradient>
                <filter id="foldShadow" x="-5%" y="-10%" width="110%" height="120%"><feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#2a0a16" floodOpacity=".5" /></filter>
              </defs>
              <path d="M0 0L306 226L0 420Z" fill="url(#foldL)" /><path d="M600 0L294 226L600 420Z" fill="url(#foldL)" />
              <path d="M0 420L270 208Q300 188 330 208L600 420Z" fill="url(#foldB)" filter="url(#foldShadow)" />
              <path d="M0 0L300 222L600 0V420H0Z" fill="url(#envjaal)" opacity=".3" />
              <path d="M8 412L272 214Q300 196 328 214L592 412" fill="none" stroke="url(#foil)" strokeWidth="1.6" />
              <path d="M9 14V411H591V14" fill="none" stroke="url(#foil)" strokeWidth="2.4" /><path d="M16 24V404H584V24" fill="none" stroke="url(#foil)" strokeWidth=".9" />
            </svg>
            <img className="env-spray" src={art('spray')} alt="" width="840" height="840" /><img className="env-spray flip" src={art('spray')} alt="" width="840" height="840" />
          </span>
          <span className="env-flap">
            <svg className="flap-front" viewBox="0 0 600 256" preserveAspectRatio="none" aria-hidden="true">
              <path d={FLAP} fill="#70243c" /><path d={FLAP} fill="url(#envjaal)" opacity=".42" />
              <path d={FLAP} fill="none" stroke="url(#foil)" strokeWidth="3.4" />
              <path d={FLAP} transform="translate(300 7) scale(.93 .915) translate(-300 0)" fill="none" stroke="url(#foil)" strokeWidth="1" />
              <motion.path d={FLAP} fill="none" stroke="#fff6da" strokeWidth="3.4" strokeLinecap="round" initial={{ pathLength: 0.09, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: 1, opacity: [0, 1, 1, 0] }} transition={{ delay: 1.35, duration: 1.7, ease: 'easeInOut' }} />
            </svg>
            <svg className="flap-back" viewBox="0 0 600 256" preserveAspectRatio="none" aria-hidden="true">
              <path d={FLAP} fill={c.blush} /><path d={FLAP} fill="url(#envjaal)" opacity=".8" /><path d={FLAP} fill="none" stroke="url(#foil)" strokeWidth="3" />
            </svg>
          </span>
          <motion.span className="seal" initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.25, duration: 0.55, ease: [0.3, 0, 0.2, 1] }}><Seal half="l" /><Seal half="r" /></motion.span>
        </motion.button>
        <motion.p className="intro-prompt" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.8 }}>{wedding.invitation.envelopePrompt}</motion.p>
      </div>
      <button type="button" className="skip" onClick={onDone}>Skip intro</button>
    </motion.div>
  );
}
