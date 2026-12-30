import { memo } from 'react';

const ring = (count: number, el: (a: number, i: number) => React.ReactNode) => Array.from({ length: count }, (_, i) => el((i * 360) / count, i));

/** Henna mandala in continuous line, built from the motifs an artist would pipe by hand. */
export const Mandala = memo(function Mandala({ stroke, className = '' }: { stroke: string; className?: string }) {
  const circles = (r: number, n: number, s: number) => ring(n, (a) => <circle key={`c${r}${a}`} transform={`rotate(${a})`} cy={-r} r={s} fill={stroke} stroke="none" />);
  return (
    <svg className={className} viewBox="-500 -500 1000 1000" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ring(12, (a) => <path key={a} transform={`rotate(${a})`} d="M0-14C-13-30-12-50 0-66 12-50 13-30 0-14ZM0-26V-54" />)}
      {[14, 72, 80, 150, 158, 246, 254, 262, 366, 374].map((r) => <circle key={r} r={r} strokeWidth={r % 4 ? 1.2 : 2} />)}
      {circles(90, 32, 2.6)}
      {ring(16, (a) => <g key={a} transform={`rotate(${a})`}><path d="M-17-98C-20-122-8-136 0-148 8-136 20-122 17-98M-10-100C-11-116-5-126 0-133 5-126 11-116 10-100" /><circle cy="-108" r="3" fill={stroke} /></g>)}
      {ring(24, (a) => <path key={a} transform={`rotate(${a})`} d="M-20-160Q0-190 20-160M-13-162Q0-180 13-162M0-186V-194" />)}
      {ring(12, (a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-6-196C-34-200-40-226-22-238 -6-248 14-240 14-222 14-208 0-204-5-213" /><path d="M-7-203C-26-206-31-224-18-232 -7-238 6-233 7-222" />
          <path d="M30-200C24-214 28-228 38-238M38-238C46-228 46-212 40-200M35-204V-226" /><circle cx="-14" cy="-220" r="3" fill={stroke} />
        </g>
      ))}
      {circles(278, 60, 2.8)}
      {ring(20, (a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-42-290C-48-324-22-338 0-362 22-338 48-324 42-290" /><path d="M-32-290C-36-318-16-328 0-346 16-328 36-318 32-290" strokeWidth="1.1" />
          {[-14, 0, 14].map((q) => <path key={q} transform={`rotate(${q * 1.6} 0 -292)`} d="M0-294C-6-304-5-314 0-323 5-314 6-304 0-294Z" />)}
        </g>
      ))}
      {ring(40, (a) => <path key={a} transform={`rotate(${a})`} d="M-28-378Q0-408 28-378M-19-379Q0-398 19-379" />)}
      {ring(20, (a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-404C-26-420-26-450 0-478 26-450 26-420 0-404ZM0-414C-16-424-16-444 0-462 16-444 16-424 0-414ZM0-420V-446" /><circle cy="-487" r="3.6" fill={stroke} />
          <g transform="rotate(9)"><path d="M0-402C-8-412-8-424 0-434 8-424 8-412 0-402M0-440V-452" /><circle cy="-458" r="2.6" fill={stroke} /></g>
        </g>
      ))}
    </svg>
  );
});
