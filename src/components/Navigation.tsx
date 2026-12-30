import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { wedding } from '../config/wedding';
import { Monogram } from './Monogram';

const links = [
  ['home', 'Home'], ['story', 'Our story'], ['celebrations', 'Celebrations'], ['venue', 'Venue'], ['rsvp', 'RSVP'],
] as const;

export function Navigation({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('home');
  const drawer = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('is-locked');
    drawer.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); burger.current?.focus(); }
      if (e.key !== 'Tab') return;
      const items = [burger.current!, ...drawer.current!.querySelectorAll<HTMLElement>('a')];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? i - 1 : i + 1;
      e.preventDefault();
      items[(next + items.length) % items.length].focus();
    };
    const wide = matchMedia('(min-width: 900px)');
    const onWide = () => wide.matches && setOpen(false);
    addEventListener('keydown', onKey); wide.addEventListener('change', onWide);
    return () => {
      document.documentElement.classList.remove('is-locked');
      removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!open) return;
    // Release the scroll lock before travelling to the section.
    e.preventDefault(); setOpen(false);
    document.documentElement.classList.remove('is-locked');
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  };

  return (
    <>
      <motion.header className="nav" initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ delay: visible ? 0.3 : 0 }}>
        <a href="#home" className="nav-mark" aria-label={`${wedding.couple.groom.first} and ${wedding.couple.bride.first}, home`} onClick={go('home')}><Monogram /></a>
        <nav aria-label="Main" className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              {label}{active === id && <motion.span layoutId="nav-bud" className="nav-bud" transition={{ duration: 0.5 }} />}
            </a>
          ))}
        </nav>
        <button ref={burger} type="button" className="burger" aria-expanded={open} aria-controls="drawer" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span data-open={open} /><span data-open={open} />
        </button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div id="drawer" ref={drawer} className="drawer" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease: [0.65, 0, 0.2, 1] }}>
            <nav aria-label="Menu">
              {links.map(([id, label], i) => (
                <motion.a key={id} href={`#${id}`} onClick={go(id)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 + i * 0.06, duration: 0.6 }}>{label}</motion.a>
              ))}
            </nav>
            <p>{wedding.dateRange}<br />{wedding.location.short}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
