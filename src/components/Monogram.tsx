import { wedding } from '../config/wedding';

export function Monogram({ className = '' }: { className?: string }) {
  const [a, b] = wedding.couple.monogram;
  return <span className={`monogram ${className}`} aria-hidden="true">{a}<i>&amp;</i>{b}</span>;
}
