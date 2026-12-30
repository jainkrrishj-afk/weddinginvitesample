import { useEffect, useRef, useState } from 'react';

/** A handful of rose petals. Pure CSS motion, and paused whenever the section is off screen. */
export function Petals({ run, count }: { run: boolean; count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="petals" data-run={run && seen} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37 + 9) % 97}%`, animationDelay: `${-((i * 5.3) % 19)}s`, animationDuration: `${15 + ((i * 7) % 9)}s`, scale: `${0.7 + ((i * 3) % 5) / 9}` }}><b /></i>
      ))}
    </div>
  );
}
