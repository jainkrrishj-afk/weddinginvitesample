# Royal wedding invitation

React, TypeScript, Vite, Tailwind CSS and Motion.

    npm install
    npm run dev        # local preview
    npm run build      # production files in dist/, ready for any static host

## Reusing it for a new couple
Edit `src/config/wedding.ts`. It holds the names, monogram, dates, events, venues, story, image, colours, RSVP settings, page title and studio watermark. The wax seal, favicon and social tags follow it automatically.

- **Dates:** update `weddingMoment` (drives the countdown) and `celebrationsEnd` as well as the printed labels.
- **Photograph:** put a file in `public/` and set `story.image.src`.
- **Watermark:** `studio.show: false` removes the corner mark and the footer credit.
- **Before launch:** remove the "Sample invitation" line in `ClosingSection.tsx` and `venue.disclaimer`, and add an `og:image` with the site's full address in `index.html`.

## Connecting the RSVP
Replies go through `src/services/rsvp.ts`. In demo mode they stay in the guest's browser and the page says so. Set `rsvp.mode` to `'live'` and `rsvp.endpoint` to your HTTPS endpoint, or replace the `fetch` with a Firebase or Supabase insert.

## Artwork
The elephant, trumpeter, groom and FiFO logo are the supplied files. All other ornaments are drawn by `art/make.mjs` and rasterised by `art/render.py` into `public/art` (only needed if you want to redraw them).

## Hosting on Vercel
Import this repository at https://vercel.com/new and press Deploy. `vercel.json` already sets the build, so no settings are needed. Every later push to `main` redeploys the site.
