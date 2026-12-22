# Stethoscape (a PediaOS product): project context

Paediatric auscultation simulator for teaching. Single page, plain HTML/CSS/JS, no build step.

- `index.html`: the whole app, fonts included. `privacy.html` + `page.css`: privacy policy.
- `sw.js`: offline cache. It must only touch its own `stethoscape-` caches.
- `manifest.webmanifest`, icons, `og-image.png` (link preview).
- `DESIGN.md`: read it before any UI change.

## Versioning: bump on every change, keep in sync
1. `index.html` footer `Stethoscape vX.Y.Z`
2. `sw.js` `const CACHE = 'stethoscape-vX.Y.Z';`

Small change: patch. New feature: minor.

## Deploying
Live at https://steth.pediaos.com (GitHub Pages from `main`, root).
`CNAME` holds the domain; DNS is a Hostinger CNAME (`steth` -> `drvigneshn.github.io`).

The product page is `auscultation-simulator.html` in `drvigneshn/pediaos`.
Always `git fetch` first. Don't open PRs unless asked.
