# Mint

Production-ready 3D, made in your browser or by your agent.

This is Mint's design system for mint.gg, taken from the live code of the site (github.com/salsazakaria/mint-v3, https://mint-v3.netlify.app). Every value here exists in that code. If you are an AI agent: read this file first, then `tokens.json`, then the component you need under `components/<Name>/README.md`. Use the exact values and class names given; do not invent new colours, sizes or components.

## The five rules

1. **Dark only, black & white.** Pages sit on `ink` #090909. Text is `white`, `muted` or `dim`. Visuals (films, canvases, icons) are greyscale.
2. **Mint red is for the logo.** `mint` #f2412e appears only in the logo mark tile and the small live dot. Never on buttons, links, text, borders, backgrounds, charts or canvas effects.
3. **Geist, regular weight.** Headlines are `font-normal` (400) with `letter-spacing: -0.04em`. The only semibold (600) is button text.
4. **Two-tone headlines.** A white statement, then a grey (`muted`) continuation line.
5. **Pills and hairlines.** Buttons, chips and fields are full pills (`radius-pill`); structure comes from 1px lines (`line` #212121), not shadows or fills.

## What Mint is

Mint (mint.gg) is an AI agent for creating and refining 3D models, worlds, materials and asset packs. People describe a model (or attach a photo) and Mint builds it in the browser in about five minutes; agents like Claude, Cursor or Codex can call it too. The first build is free, no account needed; plans and one-time Credit packs pay for more.

## Voice and tone

Plain, confident, concrete. Say what it does and what it costs; let numbers do the selling.

- **Sentence case everywhere**: headlines, buttons, labels. Never Title Case or ALL CAPS, except the mono eyebrows and tags, which are uppercase by style.
- **Short.** One idea per line. Headlines are a statement plus a short grey line.
- **Verbs on buttons**, two or three words: "Build free", "Sign in", "Continue", "Create a 3D model", "Copy setup prompt".
- **Numbers, not adjectives**: "5,000 free Credits", "about 5 minutes", "548 parts", "save 58%".
- **Middle dot for meta lines**: "Billed monthly · cancel anytime", "14-day full refund · Apple Pay, Google Pay, Link, Cash App & card".
- **No hype, no emoji, no exclamation marks** in product UI.

Real examples from the site:

| Where | Copy |
| --- | --- |
| Hero | Production-ready **3D,** made in your browser |
| Chat page | Create a **3D model** — Describe the model and watch it build in your browser. A build usually takes about 5 minutes. Your first build is free, no account needed. |
| Prompt placeholder | Describe any 3D model to build in your browser… |
| Bento card | Separate parts & materials — Every part named, every part its own material. Recolor, swap or hide it. |
| Dialog | Welcome to Mint — Sign in or create an account to get started. |
| Fine print | New accounts get 5,000 free Credits, once per email address. |

(Bold marks the part shown in `muted`.)

## Visual foundations

**Colour.** Neutrals carry everything. Surfaces step up from `ink` → `panel` → `raised` → `field` → `control`; borders from `line-media` → `line` → `line-control` → `line-strong` → `line-hover`. Text: `white` for headlines and anything important, `muted` for body and the grey headline line, `dim` only for meta (it is 2.98:1 on ink, below WCAG AA for body text).

**Type.** Geist for everything, Geist Mono for uppercase eyebrows, tags and numbers in tables. Body is 15px/24px `muted` with `letter-spacing: 0.01em` and font features `'ss01' 1, 'cv11' 1`. Headings (h1–h3) get `-0.04em`. Scale: hero 42 (30 on phones), section 30, title 24, card 20, lead 18, body 16/15, small 14, caption 13, micro 12, mono 12/11.

**Headline pattern** (every section):

```html
<h2 class="text-[30px] font-normal leading-[41.25px] text-white">
  White statement<br />
  <span class="text-muted">grey continuation line</span>
</h2>
```

**Layout.** Every section: `mx-auto max-w-[1376px] px-6 md:px-12` (1280px content). Sections are separated by `border-t border-line` and padded `py-24 md:py-32`. The nav is 72px, sticky, with a blurred ink background (`nav-blur`). Grids use 1px `line` dividers between cells rather than gaps between cards.

**Media.** Every film, clip and image: `rounded-[7.6px] border border-[#181818]`, greyscale (baked into the video with ffmpeg `hue=s=0`, or `grayscale(1)` on photos). Videos are muted, `playsinline`, H.264 with a poster frame. Films often open with a 1-bit dither that resolves into the video.

**Depth.** Almost flat. Shadows only on things that float: dialogs, tooltips, popovers, the toggle thumb (`shadow-*` tokens). No gradients on surfaces; no glows except the red one under the dialog logo tile.

**Interaction.** Hover lightens: text `muted` → `white`, fills one step up (`field` → `control-hover`), borders to `line-hover`; the primary button drops to 85% opacity. Focus is always a 2px white outline with 2–3px offset. Cards in grids show four white corner brackets on hover (`corner-card`).

## Iconography

- **Line icons**, 16px box (`viewBox="0 0 16 16"`), `stroke="currentColor"`, `stroke-width` 1.4–1.6, no fill, butt or round caps. Arrows in buttons are a simple chevron `M6 4l4 4-4 4` that nudges 2px right on hover.
- **Pixel icons**: feature cards and empty states use icons drawn in square pixels on a canvas (`dot-icons.js`), matching the pixel logo.
- **Agent logos** (OpenAI, Cursor, Claude…) are single-colour symbols in `currentColor`, `dim` at rest and `white` on hover.
- No emoji, no multicolour icons (the only exception is the Google "G" on the Google sign-in button).

## Logo

The mark is a pixel "m" on a 5×4 grid. It appears white on a `mint` rounded tile (`assets/Logos/mint-icon.svg`; 28px tile with 6px radius in the nav, 36px with 9px in the footer, 48px with 12px in dialogs), followed by the white pixel wordmark. On the share image and the end card of the launch video it is a small white mark centred on a full `mint` field. Never recolour, outline, stretch or put the mark on a photo. See `assets/Logos/README.md`.

## Consistency notes (where the code disagrees)

The code was mostly consistent; these are the places it wasn't, and what this system picks:

- **Hover borders**: chips, tools and menus use #3a3a3a (most used → `line-hover`); inputs and the composer use #363636; secondary buttons use #333333. Use `line-hover` for new work.
- **Body grey vs. light grey**: chip text is #d9d9d9 (`light`) but composer tools use #c9c9c9. Use `light`.
- **Selection colour**: `::selection` is mint red in styles.css. It is the one place red is used outside the logo; keep it as is but don't extend it.
- **Error text**: the sign-in form shows errors in #ff8a7a. It is the only state colour in the code; there is no error token yet.
- **Section headline size**: some sections use 30px/41.25px, others `text-2xl md:text-3xl` (24 → 30px). Use the `section` style (30px) for new sections.

## Files

- `tokens.json`: every colour, type style, spacing step, radius, shadow and layout size, each with a usage note.
- `motion.md`: easing, durations, reveals and the canvas effects.
- `components/<Name>/README.md` + `preview.html`: Button, PromptField, Chip, Card, PricingCard, SegmentedToggle, Navbar, Footer, FAQ, SignInDialog, MediaFrame, SectionHeading. `components/bundle.css` holds their CSS (copied from the site's styles.css).
- `assets/Logos`, `assets/Brand`: the mark, icon, wordmark and the 1200×630 share image.
- `fonts/`: Geist 400/500/600 and Geist Mono 400 (OFL). On the site they load from `@fontsource-variable/geist` on jsDelivr.

In the code repo, the same rules are in `DESIGN.md` and `tokens.json` at the root, next to `AGENTS.md`.
