# Stethoscape (a PediaOS product): project context

Paediatric auscultation simulator for teaching. Single page, plain HTML/CSS/JS, no build step.

- `index.html`: the whole app, fonts included. `privacy.html` + `page.css`: privacy policy.
- `sw.js`: offline cache. It must only touch its own `stethoscape-` caches.
- `manifest.webmanifest`, icons, `og-image.png` (link preview).

## Versioning: bump on every change, keep in sync
1. `index.html` footer `Stethoscape vX.Y.Z`
2. `sw.js` `const CACHE = 'stethoscape-vX.Y.Z';`

Small change: patch. New feature: minor.

## Deploying
GitHub Pages from `main`, root: https://drvigneshn.github.io/stethoscape/
Planned domain: `stethoscape.pediaos.com` (Hostinger CNAME `stethoscape` -> `drvigneshn.github.io`).
Add the `CNAME` file only after that DNS record exists, because github.io redirects to the domain once it is there.
Then change the `og:url` and `og:image` addresses in `index.html`.

The product page is `auscultation-simulator.html` in `drvigneshn/pediaos`.
Always `git fetch` first. Don't open PRs unless asked.
