# Abdulfetah Kedir — Portfolio

A real, working build of your Google Stitch design ("Bridging Medicine and Code"),
with a fully functional light/dark theme toggle that matches your two Stitch
exports pixel-for-pixel (the toggle isn't a simple color-inversion — it swaps in
the exact token values from your light-theme and dark-theme Stitch files).

## What's inside

```
index.html           Homepage (nav, hero, services, use cases, about, contact, footer, Privacy Policy modal)
privacy-policy.html   Standalone Privacy Policy page (same design system, for direct links / SEO)
vercel.json           Enables clean URLs so /privacy-policy works without the .html extension
script.js             Theme toggle, mobile menu, and Privacy Policy modal logic
src/input.css        Tailwind source (design tokens, custom utility classes)
tailwind.config.js   Tailwind config (colors, spacing, type scale — pulled from your Stitch export)
dist/output.css      Compiled, minified CSS — this is what the HTML files actually load
images/              Your project screenshots + profile photo, pulled from the Stitch export and optimized
package.json         npm scripts for rebuilding the CSS
```

## Privacy Policy: modal + standalone page

Clicking "Privacy Policy" in the footer of the homepage opens it as a pop-up
card (matching the site's card-brutal style, with an entrance animation,
full keyboard support — Escape to close, Tab is trapped inside while open —
and it respects whichever theme is active).

If someone opens `/privacy-policy` directly (a shared link, a search result,
a new tab), they land on `privacy-policy.html` instead — a full page with the
same content, styled identically, with its own SEO metadata (title,
description, canonical URL). This only works as a clean URL (no `.html`) once
deployed to Vercel, because `vercel.json` sets `"cleanUrls": true`. Locally,
open `privacy-policy.html` directly.

**Before you redeploy:** open `privacy-policy.html` and replace the
`https://portfolio-feta121.vercel.app/privacy-policy` placeholder in the
`canonical` and `og:url` meta tags with your actual deployed domain.


## Running it locally

You don't need Node for everyday viewing — `dist/output.css` is already built
and committed. Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8080
```

### Live dev mode (recommended while editing)

```bash
npm install   # first time only
npm run dev
```

This does two things at once:
- watches `src/input.css` and rebuilds `dist/output.css` on every change
- opens the site at `http://127.0.0.1:5500` and auto-refreshes your browser
  whenever a file changes

Stop it any time with `Ctrl+C`.

### Other scripts

```bash
npm run build   # one-off production CSS build (minified)
npm run watch   # just the Tailwind watcher, no dev server
npm run serve   # just the live-reload server, no watcher
```

## Theme toggle — how it works

Every Stitch color token (`background`, `surface`, `on-surface`, `outline`,
etc.) is a CSS variable. Light-mode values live on `:root`; dark-mode values
live on `html.dark`. The toggle button in the nav just adds/removes the `dark`
class on `<html>` and remembers your choice in `localStorage`, so it also
respects a visitor's system preference on first visit and persists their pick
on return visits.

## Deploying

This is a fully static site — drag the whole folder into Netlify, Vercel,
GitHub Pages, or any static host. No server or build step is required at
deploy time since `dist/output.css` is already compiled.

## Notes on content

- Project screenshots and your profile photo were pulled directly from your
  Stitch export folder (the placeholder Google-hosted image URLs in the raw
  export aren't reachable outside Stitch's editor).
- The "Use Cases" section content follows your dark-theme export, which had
  more detailed per-screenshot captions and tech tags than the light-theme
  version.
- Social links in the footer (GitHub/LinkedIn) point to placeholder URLs —
  swap in your real profile links in `index.html`.

## Recent updates

- **Nav copy**: "About us" → "About me" everywhere (nav, mobile menu, footer)
- **Theme toggle fix**: the knob now actually slides (28px) when you switch themes — an earlier edit had silently dropped the CSS rule that moved it, so the colors changed but the switch looked frozen. Fixed by using Tailwind's `dark:` variant directly instead of a hand-written override, which is also more robust against this class of bug.
- **New Education section** (`#education`): a vertical timeline with two entries — Holy Angels School (earlier stage) and Addis Ababa University (current, highlighted). Uses the exact same `card-brutal` styling as every other card on the site (thick border, hard offset shadow, lime accents) — no separate visual language. Scroll-reveal animations fade each card in as you scroll to it.
- **Favicon**: added a full icon set (`favicon/` folder) generated from your `<>` bracket mark — covers browser tabs, iOS home screen, and Android/PWA icons.
- **Fixed: "Mobile App Development" card was broken in both themes.** The card's "Learn more" text and icon circle were invisible, and hovering showed no visible change. Root cause: `.card-brutal` had a background color baked directly into its own CSS rule, which — due to how Tailwind orders compiled CSS — silently overrode the card's own `bg-on-surface` utility class every time, regardless of what was written in the HTML. Fixed by making `.card-brutal` background-agnostic (border/shadow/radius only) and giving every card its background via an explicit utility class in the HTML, which is now the *only* thing setting that color, so there's no more hidden collision. Verified with actual computed-style checks (not just visually) in both themes.
- **"Learn more" links** on the four Services cards now scroll to the Contact section.
- **Footer copyright year** updated to 2026.
- **Nav order**: now matches the actual top-to-bottom section order on the page — Education → Services → Use Cases → About me.

### A note on the scroll-reveal bug (in case you add more `data-reveal` elements later)

Tailwind purges *any* CSS class it can't find as literal text somewhere in the files listed in `tailwind.config.js`'s `content` array — including hand-written classes, not just its own utilities. The `.is-visible` class used for scroll-reveal animations only ever appears inside `script.js` (added dynamically via JavaScript), so `script.js` had to be added to `content` or the rule gets silently stripped from the build. If you ever add a new CSS class that's only referenced from JavaScript, make sure `script.js` stays in that `content` array.

