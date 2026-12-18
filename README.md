# Mint brand kit

The public brand page for Mint (mint.gg): logo, colour, type, voice, imagery and downloads.

A static site with no build step. Open `index.html`, or serve the folder (`python3 -m http.server`).

## Files

- `index.html`: the page
- `css/tokens.css`: the Mint Design System tokens (generated from `tokens.json`)
- `css/components.css`: the system's component CSS (Button, Card, FAQ, nav, live dot…), copied from its `bundle.css`
- `css/site.css`: page layout, using only tokens
- `js/site.js`: reveal, drawer, copy-a-colour, the M field and pixel field (each with a reduced-motion version)
- `fonts/`: Geist 400/500/600 and Geist Mono 400 (OFL)
- `assets/`: the real logo files, share image and imagery
- `downloads/mint-brand-kit.zip`: the three logo SVGs and the share image

## Rules

Read `DESIGN.md` and `tokens.json` before changing anything. In short: dark UI, black & white; Mint red #f2412e only for the logo mark and the live dot; Geist at regular weight; two-tone headlines.
