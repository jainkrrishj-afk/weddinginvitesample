const n = (v: number) => +v.toFixed(2);

/** Multifoil Mughal arch. x,y is the left springing point; the jambs drop `base` below it. */
export function archPath(x: number, y: number, w: number, h: number, lobes = 6, base = 0, close = true) {
  const cx = x + w / 2, T = (Math.PI / 2) * 0.86;
  const P = Array.from({ length: lobes + 1 }, (_, i) => {
    const t = (T * i) / lobes;
    return [cx - (w / 2) * Math.cos(t), y - h * 0.86 * Math.sin(t)];
  });
  const arc = (a: number[], b: number[]) => {
    const r = n(Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.56);
    return `A${r} ${r} 0 0 1 ${n(b[0])} ${n(b[1])}`;
  };
  let d = `M${n(x)} ${n(y + base)}L${n(x)} ${n(y)}`;
  for (let i = 1; i <= lobes; i++) d += arc(P[i - 1], P[i]);
  const L = P[lobes], k = cx - L[0], ax = y - h, RX = 2 * cx - L[0];
  d += `C${n(L[0] - k * 0.1)} ${n(L[1] - h * 0.07)} ${n(cx - k * 0.25)} ${n(ax + h * 0.07)} ${n(cx)} ${n(ax)}`;
  d += `C${n(cx + k * 0.25)} ${n(ax + h * 0.07)} ${n(RX + k * 0.1)} ${n(L[1] - h * 0.07)} ${n(RX)} ${n(L[1])}`;
  const R = P.map((p) => [2 * cx - p[0], p[1]]).reverse();
  for (let i = 1; i <= lobes; i++) d += arc(R[i - 1], R[i]);
  return `${d}L${n(x + w)} ${n(y + base)}${close ? 'Z' : ''}`;
}

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** Ogee lattice of buds, the ground pattern of brocade and palace walls. */
export const jaalSvg = (c: string) => {
  const bud = (x: number, y: number) =>
    `<g transform="translate(${x} ${y})">${[-52, -26, 0, 26, 52].map((a) => `<path transform="rotate(${a})" d="M0 6C-6-2-5-12 0-19 5-12 6-2 0 6Z"/>`).join('')}<path d="M0 6V20M0 16C-7 15-11 11-12 6M0 16C7 15 11 11 12 6"/><circle cy="-24" r="1.4"/></g>`;
  return `<g fill="none" stroke="${c}" stroke-width="1">${bud(40, 62)}${bud(0, 2)}${bud(80, 2)}${bud(0, 122)}${bud(80, 122)}<path d="M40 0C40 26 0 30 0 60S40 94 40 120M40 0C40 26 80 30 80 60S40 94 40 120"/><path d="M40 6C40 30 5 34 5 60S40 90 40 114M40 6C40 30 75 34 75 60S40 90 40 114" stroke-width=".5"/></g>`;
};
export const jaal = (c: string) => uri(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="120" viewBox="0 0 80 120">${jaalSvg(c)}</svg>`);

/** Scalloped valance that lets one section hang over the next. */
export const valance = (fill: string, line: string) =>
  uri(`<svg xmlns="http://www.w3.org/2000/svg" width="56" height="40" viewBox="0 0 56 40"><path d="M0 0H56V10A14 14 0 0 1 42 22Q32 24 28 36Q24 24 14 22A14 14 0 0 1 0 10Z" fill="${fill}"/><path d="M0 10A14 14 0 0 0 14 22Q24 24 28 36Q32 24 42 22A14 14 0 0 0 56 10" fill="none" stroke="${line}" stroke-width="1.4"/><circle cx="28" cy="14" r="2.2" fill="${line}"/><path d="M28 4l3 4-3 4-3-4Z" fill="none" stroke="${line}" stroke-width=".8"/></svg>`);

/** Woven zari border. */
export const zari = (bg: string, c: string) =>
  uri(`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="30" viewBox="0 0 44 30"><rect width="44" height="30" fill="${bg}"/><path d="M0 2.5H44M0 27.5H44" stroke="${c}" stroke-width="1.6"/><g fill="none" stroke="${c}" stroke-width="1"><path d="M22 7l8 8-8 8-8-8Z"/><path d="M0 7l8 8-8 8M44 7l-8 8 8 8"/></g><circle cx="22" cy="15" r="2.6" fill="${c}"/><circle cx="0" cy="15" r="2" fill="${c}"/><circle cx="44" cy="15" r="2" fill="${c}"/></svg>`);

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;
export const art = (name: string) => asset(`art/${name}.webp`);
