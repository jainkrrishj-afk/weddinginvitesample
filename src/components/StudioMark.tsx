import { wedding } from '../config/wedding';
import { asset } from '../lib/ornament';

/** Persistent studio watermark. Never intercepts taps. */
export function StudioMark() {
  const { show, name, shortLabel, logo } = wedding.studio;
  if (!show) return null;
  return (
    <div className="studio-mark" role="note" aria-label={`Website by ${name}`}>
      <img src={asset(logo)} alt="" width="192" height="192" /><span className="mark-long">{name}</span><span className="mark-short">{shortLabel}</span>
    </div>
  );
}
