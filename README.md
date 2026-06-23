# MAR — Creative Agency Website

**Your Brand, Reimagined.** A single-page marketing site for MAR, built as a fast,
dependency-free static site (HTML + CSS + JS — no build step, no framework).

## Run it

Just open the file:

- **Double-click `index.html`** — it opens in your browser. That's it.

Or serve it locally (nicer for testing):

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve .
```

## Deploy it

It's a plain static site, so any host works:

- **Netlify / Vercel / Cloudflare Pages** — drag the whole folder onto the dashboard.
- **GitHub Pages** — push the folder and enable Pages.

No environment variables, no build command needed.

## ✏️ Edit your contact links (most important)

Open **`scripts/main.js`** and edit the `CONTACT` block at the very top:

```js
const CONTACT = {
  whatsapp: "https://wa.me/0000000000",          // your WhatsApp number
  email: "hello@mar.studio",                     // your email
  instagram: "https://instagram.com/mar.studio", // your Instagram
  tiktok: "https://tiktok.com/@mar.studio",       // your TikTok
};
```

These automatically update the contact buttons. For the **footer** links, also update
the matching `href`s near the bottom of `index.html` (search for `EDIT ME` / `wa.me`).

> WhatsApp format: `https://wa.me/` + country code + number, no `+` or spaces.
> Example: `https://wa.me/212600112233`.

## Swap in real work

The portfolio is built from coded placeholder visuals (in `index.html`, the `.work-card`
blocks with `cv-1`…`cv-5` background classes). To use real images, replace the
`<span class="canvas …"></span>` with an `<img>` and update the project names.

## Project structure

```
index.html        — all sections + content
styles/main.css   — design system (tokens), layout, responsive, reduced-motion
scripts/main.js   — nav, reveals, counters, magnetic buttons, cursor, before/after slider
assets/favicon.svg
```

## Design notes

- **Direction:** "Chromatic Reinvention" — dark cinematic base with a living
  spectrum-gradient accent (magenta → violet → blue → teal).
- **Type:** Clash Display (headlines), Satoshi (body), Space Mono (labels/data) via CDN.
- **Signature:** the draggable **before → after** slider in the *Reimagine* section.
- **Accessibility:** keyboard-operable slider, visible focus, semantic landmarks, and full
  `prefers-reduced-motion` support (all animation degrades gracefully).
