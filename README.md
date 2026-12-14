# Aarush — portfolio

A small multi-page portfolio. Plain HTML, CSS and a little JavaScript. No build step, no dependencies, no tracking.

## Pages

| Page | File |
| --- | --- |
| Home, with the code preview and recent work | `index.html` |
| Work | `work.html` |
| About | `about.html` |
| Certifications | `certifications.html` |
| Write-ups | `write-ups.html` |
| Contact | `contact.html` |
| Case study | `case-verifact.html` |
| Individual write-ups | `write-up-building-verifact.html`, `write-up-how-i-started.html` |

Every page shares the header, footer, theme and mobile menu. Section links are plain page links, not tabs.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

Drop the folder on GitHub Pages, Netlify, Cloudflare Pages or Vercel and it works as-is.

## What to edit

| What | Where |
| --- | --- |
| Recent items, projects, write-ups | `content.js` |
| Certifications | `content.js` (`certifications`) |
| Email address, GitHub and LinkedIn | `content.js` |
| Case study and write-up links | `content.js` (the `caseStudy` and `url` fields) |
| Text on a case study or write-up page | `content.js`, that item's `sections` |
| Name, headline, intro | each page, `.hero` or `.page-head` |
| About and stack | `about.html` |
| Contact copy and first-message list | `contact.html` |
| Colors, spacing, type sizes | `styles.css` |

`content.js` is the place to change placeholder content. Edit the object at the top, save, reload. Leave a URL as `""` while it is still a placeholder; filling it in turns the dead `#` link into a real one.

The HTML also contains a copy of the recent list, the projects and the write-ups so the site still reads without JavaScript. That copy is replaced from `content.js` on load, so ignore it and edit `content.js` instead.

Each project and write-up has its own page. "Case study" and the write-up titles link to those pages, and the recent list goes straight to the relevant one. Their text lives in `content.js` as `sections`: each section has a `heading` and a list of `paragraphs`. A page finds its content through its `slug` — the `data-detail="project:verifact-ai"` value in the HTML and `slug: "verifact-ai"` in `content.js` have to match. The detail pages load their body text with JavaScript and show a short notice if it is turned off.

Project and profile details come from `aarush_darne_portfolio_verifact_only.json` / `content.js`. Update `content.js` (and the hero/about copy) when the info changes.

## Theme

Light is beige paper with a soft clay orange accent, close to Claude's `#d97757`. Dark is blueprint navy with pistachio.

- The default follows the operating system. The toggle in the header overrides it, the choice is stored in `localStorage` under `theme`, and it carries across pages.
- All colors are CSS custom properties at the top of `styles.css`. Change them once and every page and the code preview follow. `--accent` is the fill color; `--accent-strong` is the darker variant used for small text on hover and the focus ring.
- The button uses dark ink (`--on-accent`) on the clay fill, so the label keeps a readable contrast.
- To preview dark without clicking the toggle, run `localStorage.setItem('theme', 'dark')` in the console and reload.

## Files

```
index.html            home
work.html             work
about.html            about
certifications.html   certifications
write-ups.html        writing index
contact.html          contact
case-*.html           one case study page
write-up-*.html       two individual write-ups
styles.css            tokens, layout, responsive rules
content.js            placeholder copy and links (edit this)
script.js             renders content.js, theme toggle, small-screen menu
fonts/                Cascadia Code variable woff2 + OFL license
```

Everything is set in Cascadia Code. The font is self-hosted (`fonts/cascadia-code-latin.woff2`, one variable file covering 200–700) under the SIL Open Font License, so there is no Google Fonts request and the site works offline. If the font fails to load, the stack falls back to Cascadia Mono, SF Mono, Menlo, Consolas and the system monospace.

## Notes on the layout

- One column of content capped at 1120px, page padding 32px (24/20px on small screens).
- Inner pages start with a mono label, a Cascadia page title and one line of context, then the content.
- The hero preview is built entirely in HTML and CSS, so it scales and matches both themes.
- The header is not sticky. The current page is marked with a thin accent underline.
- The footer sits at the bottom of the window on short pages.
- Motion is one short entrance on the home page, plus color and background transitions on hover. `prefers-reduced-motion` is respected.
