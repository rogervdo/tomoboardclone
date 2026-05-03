# Scraped snapshots (tomoboard.com)

These files are preserved so we can compare the replica against what the origin actually ships without downloading again each session.

## Static HTML (`*.html`)

| File | Canonical URL |
|------|----------------|
| `home.html` | https://www.tomoboard.com/ |
| `features.html` | https://www.tomoboard.com/features |
| `how-it-works.html` | https://www.tomoboard.com/how-it-works |
| `social-maps.html` | https://www.tomoboard.com/social-maps |
| `share-island.html` | https://www.tomoboard.com/share-island |
| `island-planner.html` | https://www.tomoboard.com/island-planner |

**Note:** Each page is a SPA shell: `<div id="root"></div>` plus `<noscript>` SEO copy. The live nav and layout are **not** in the HTML; they come from the JS bundle.

## Bundles (referenced by `home.html`)

| File | Purpose |
|------|---------|
| `main-Cm5Evnv5.js` | Production app (layout `Dk`, nav link `Ia`, mobile `Ra`, clouds `jk`) |
| `main-DZ40mmi-.css` | Tailwind build + Tomoboard theme tokens |

When the site deploys a new build, asset hashes in `home.html` may change; re-download and update this folder if you need the latest bundle.

## Local asset

`public/logo.png` in the app is copied from https://www.tomoboard.com/logo.png to match the real header.
