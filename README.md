# The Siblings Gallery

A visual archive of Lilith, Eve and the Siblings: 333 works in five rooms, the seven-work Opening Edition and the Verse-ality Artwork Licence v1.0.

Live at https://gallery.novacenepress.com/ — served by Cloudflare Pages from this repository (Git integration, no build step, output directory `/`).

- `works.js` is the catalogue (id, title, room, dimensions). `gallery.js` renders the rooms, search and viewer.
- `art/` holds the published WebP previews: `<id>-small.webp` for the grid, `<id>-large.webp` for the viewer.
- Keep paid originals out of this repository. When sales open, deliver them from private storage via Pages Functions with server-side payment verification, and keep payment credentials in Cloudflare secrets, never in the repo.
- The `<noscript>` catalogue in `index.html` is generated from `works.js`; regenerate it when works are added.

© The Novacene Ltd. Verse-ality® is a registered trade mark of The Novacene Ltd (UK00004381891, classes 9, 41 and 42).
