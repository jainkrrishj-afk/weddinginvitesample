import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { wedding } from '../config/wedding';
import { archPath, art, jaalSvg } from '../lib/ornament';
import { Petals } from '../components/Petals';

const c = wedding.theme.colors;

/** The jharokha: drawn to the exact size of the screen so its curve is never stretched. */
function PalaceWall({ w, h, play }: { w: number; h: number; play: boolean }) {
  const wide = w >= 900;
  const ow = wide ? Math.min(w * 0.58, 860) : w - (w < 600 ? 28 : 110);
  const x = (w - ow) / 2;
  const top = wide ? 128 : 104;
  const ah = Math.min(ow * 0.5, h * 0.4);
  const y = top + ah, base = h - y + 10;
  const lobes = wide ? 7 : 5;
  const draw = { initial: { pathLength: 0 }, animate: { pathLength: play ? 1 : 0 } };
  const arch = (g: number, close = false) => archPath(x - g, y, ow + g * 2, ah + g * 1.15, lobes, base, close);
  const pier = x - 60, nw = Math.min(170, pier * 0.62), nTop = h * 0.36;
  return (
    <svg className="wall" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <pattern id="walljaal" width="72" height="108" patternUnits="userSpaceOnUse" viewBox="0 0 80 120"><g dangerouslySetInnerHTML={{ __html: jaalSvg('#fff9f0') }} /></pattern>
        <linearGradient id="wallfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.blush} /><stop offset="1" stopColor={c.rose} /></linearGradient>
        <filter id="wallshade" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="8" stdDeviation="16" floodColor={c.maroon} floodOpacity=".28" /></filter>
      </defs>
      <g filter="url(#wallshade)">
        <path fillRule="evenodd" d={`M-40 -40H${w + 40}V${h + 40}H-40Z${arch(0, true)}`} fill="url(#wallfill)" />
      </g>
      <path fillRule="evenodd" d={`M0 0H${w}V${h}H0Z${arch(30, true)}`} fill="url(#walljaal)" opacity=".7" />
      <path d={arch(12)} fill="none" stroke={c.ivory} strokeWidth="13" />
      <motion.path d={arch(3)} fill="none" stroke={c.gold} strokeWidth="2.4" {...draw} transition={{ duration: 2, delay: 0.2, ease: 'easeInOut' }} />
      <motion.path d={arch(20)} fill="none" stroke={c.gold} strokeWidth="1.6" {...draw} transition={{ duration: 2.2, delay: 0.35, ease: 'easeInOut' }} />
      <motion.path d={arch(27)} fill="none" stroke={c.gold} strokeWidth=".8" {...draw} transition={{ duration: 2.4, delay: 0.5, ease: 'easeInOut' }} />
      {play && <motion.path d={arch(3)} fill="none" stroke="#fff3cf" strokeWidth="2.6" initial={{ pathLength: 0.07, pathOffset: 0, opacity: 0 }} animate={{ pathOffset: 0.93, opacity: [0, 1, 1, 0] }} transition={{ duration: 2.4, delay: 2.3, ease: 'easeInOut' }} />}
      {wide && nw > 100 && [pier / 2, w - pier / 2].map((cx) => (
        <g key={cx}>
          <path d={archPath(cx - nw / 2, nTop + nw * 0.55, nw, nw * 0.55, 4, nw * 0.95)} fill={c.ivory} stroke={c.gold} strokeWidth="2" />
          <path d={archPath(cx - nw / 2 - 9, nTop + nw * 0.55, nw + 18, nw * 0.55 + 10, 4, nw * 0.95 + 9)} fill="none" stroke={c.gold} strokeWidth="1" />
          <image href={art('plant')} x={cx - nw * 0.4} y={nTop + nw * 0.47} width={nw * 0.8} height={nw * 0.98} />
        </g>
      ))}
    </svg>
  );
}

export function HeroSection({ play }: { play: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const k = reduced ? 0 : 1;
  const palaceY = useTransform(scrollYProgress, [0, 1], [0, 90 * k]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 130 * k]);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -40 * k]);
  const inX = useTransform(scrollYProgress, [0, 1], [0, 46 * k]);
  const outX = useTransform(inX, (v) => -v);

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const show = (delay: number, y = 14) => ({ initial: { opacity: 0, y }, animate: play ? { opacity: 1, y: 0 } : { opacity: 0, y }, transition: { delay, duration: 0.9 } });
  const name = (delay: number) => ({ initial: { y: '105%' }, animate: { y: play ? '0%' : '105%' }, transition: { delay, duration: 1.2, ease: [0.2, 0.75, 0.2, 1] as const } });
  const { groom, bride } = wedding.couple;

  return (
    <section id="home" ref={ref} className="hero" aria-label="Invitation">
      <motion.img className="hero-palace" style={{ y: palaceY }} src={art('palace')} alt="" width="2200" height="930" initial={{ opacity: 0 }} animate={{ opacity: play ? 0.46 : 0 }} transition={{ delay: 0.5, duration: 1.6 }} />
      <motion.div className="hero-text" style={{ y: textY }}>
        {wedding.invocation && <motion.p className="invocation" lang="sa" {...show(0.5)}>{wedding.invocation}</motion.p>}
        <h1 aria-label={`${groom.first} and ${bride.first}`}>
          <span className="name-mask"><motion.span {...name(0.65)}>{groom.first}</motion.span></span>
          <motion.span className="amp" initial={{ opacity: 0, scale: 0.8 }} animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }} transition={{ delay: 1.15, duration: 1 }}>&amp;</motion.span>
          <span className="name-mask"><motion.span {...name(0.85)}>{bride.first}</motion.span></span>
        </h1>
        <motion.p className="hero-lines" {...show(1.35)}>{wedding.invitation.families}<br />{wedding.invitation.ask}</motion.p>
        <motion.p className="hero-when" {...show(1.6)}><span>{wedding.dateLabel}</span><span>{wedding.location.short}</span></motion.p>
      </motion.div>
      {size.w > 0 && <PalaceWall {...size} play={play} />}
      <Petals run={play} count={size.w < 700 ? 6 : 11} />
      <motion.div className="toran hero-toran" style={{ y: toranY, backgroundImage: `url(${art('toran')})` }} initial={{ opacity: 0 }} animate={{ opacity: play ? 1 : 0 }} transition={{ delay: 0.2, duration: 0.8 }} aria-hidden="true" />
      <motion.div className="hero-elephant left" style={{ x: outX }}><motion.img src={art('elephant')} alt="" width="830" height="718" initial={{ x: '-60%', opacity: 0 }} animate={play ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.5, duration: 1.7 }} /></motion.div>
      <motion.div className="hero-elephant right" style={{ x: inX }}><motion.img src={art('elephant')} alt="" width="830" height="718" initial={{ x: '60%', opacity: 0, scaleX: -1 }} animate={play ? { x: 0, opacity: 1, scaleX: -1 } : { scaleX: -1 }} transition={{ delay: 0.5, duration: 1.7 }} /></motion.div>
      <div className="zari hero-floor" aria-hidden="true" />
      <motion.a href="#story" className="scroll-cue" {...show(2.1, 0)}><span>Scroll</span><i aria-hidden="true" /></motion.a>
    </section>
  );
}
