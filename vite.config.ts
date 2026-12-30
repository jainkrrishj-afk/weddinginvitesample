import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { wedding as w } from './src/config/wedding';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Fills title, description, social tags, favicon and event schema from the wedding config. */
const head = (): Plugin => ({
  name: 'wedding-head',
  transformIndexHtml(html) {
    const c = w.theme.colors;
    const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M4 64V30a7 7 0 0 1 5-12 8 8 0 0 1 11-9q8-1 12-8 4 7 12 8a8 8 0 0 1 11 9 7 7 0 0 1 5 12v34Z" fill="${c.maroon}"/><path d="M9 64V32a6 6 0 0 1 5-10 7 7 0 0 1 9-8q6-1 9-6 3 5 9 6a7 7 0 0 1 9 8 6 6 0 0 1 5 10v32" fill="none" stroke="${c.goldMuted}" stroke-width="1.6"/><text x="32" y="49" text-anchor="middle" font-family="Georgia,serif" font-size="27" fill="${c.ivory}">${w.couple.monogram[0]}</text></svg>`;
    const ld = {
      '@context': 'https://schema.org', '@type': 'Event', name: w.seo.title,
      startDate: w.weddingMoment, eventStatus: 'https://schema.org/EventScheduled',
      location: { '@type': 'Place', name: w.location.short, address: w.location.full },
      description: w.seo.description,
    };
    return html
      .replaceAll('%TITLE%', esc(w.seo.title)).replaceAll('%DESC%', esc(w.seo.description))
      .replaceAll('%SEARCH%', esc(w.seo.about)).replaceAll('%THEME%', c.ivory)
      .replace('%ICON%', `data:image/svg+xml,${encodeURIComponent(icon)}`)
      .replace('%LD%', JSON.stringify(ld).replace(/</g, '\\u003c'));
  },
});

/** Every supported browser reads woff2, so the older woff copies are left out. */
const woff2Only = (): Plugin => ({
  name: 'woff2-only', enforce: 'pre',
  transform: (code, id) => (id.includes('@fontsource') && id.endsWith('.css') ? code.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '') : undefined),
});

export default defineConfig({
  base: './',
  plugins: [woff2Only(), react(), tailwindcss(), head(), ...(process.env.SINGLE ? [viteSingleFile()] : [])],
});
