# Raveoley

A flame-filled tribute to Raveoley and his THE FINALS flamethrower playstyle. Built with React, TypeScript and Vite; deployed with Cloudflare Workers Static Assets.

## Develop

`npm install` then `npm run dev`.

`npm run build` checks TypeScript and produces `dist/`. `npm run deploy` builds and publishes to the authenticated Cloudflare account, including raveoley.com and www.raveoley.com custom domains. The domains must belong to an active zone in that account.

## Brand architecture

- Five core token groups live at the top of `src/style.css`: surfaces, brand/contrast, tactile accents, typography, geometry.
- `src/site-metadata.ts` holds profile links and playstyle content. Open Graph and canonical metadata live in `index.html`.
- `public/submark.svg` is the flame signature used in calls to action.
- `public/images/` contains optimized character artwork. Original PNGs remain in `assets/`.

All clip links go to the real Medal profile; character artwork is explicitly identified. No invented rankings, stats, clips, or testimonials. A commercial intake form is intentionally omitted from this player tribute: the primary action is watching and following on Medal. Any future contact form needs a real delivery destination before it is exposed.

Future generated images must use Gemini, per project owner preference.
