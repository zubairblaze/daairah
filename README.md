# daairah

The daairah.com website: a redesign built with Astro, GSAP, ScrollTrigger and Lenis.

## What's here

| Path | What |
|---|---|
| `docs/PRODUCT.md` | The brief: audience, purpose, personality and what to avoid |
| `docs/PLAN.md` | The redesign plan: decisions, the "Full Circle in Motion" direction, sitemap, tech stack and phases |
| `docs/REFERENCE-STUDY.md` | What we took from Buzz Interactive (motion) and Collins (content presentation) |
| `docs/SITEMAP.md` | Pages, URLs, templates and 301 redirects, modelled on Buzz Interactive's structure |
| `DESIGN.md` | The design system in one file: tokens and rules |
| `design-system/` | The full design system: `README.md` (brand book), `tokens.json`, and a guide plus live preview for each component (`components/`) |
| `src/` | The Astro site (see below) |
| `src/styles/tokens.css` | CSS custom properties generated from `design-system/tokens.json` |
| `prototype/` | The approved homepage motion prototype. Open `prototype/index.html` in a browser |
| `Daairah-Logo-Black.*`, `daairah logo.*` | Logo files |

The component previews in `design-system/components/` load their sample images from the hosted design system, so they render fully only there; the guides and CSS work anywhere.

## Run it

Needs Node 22 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. `npm run build` writes the static site to `dist/`; `npm run preview` serves that build; `npm run check` type-checks the scripts.

## How the site is put together

| Path | What |
|---|---|
| `src/pages/` | One file per page: home, about, work, case studies (`work/[slug]`), services hub, service pages (`services/[slug]`), contact, privacy policy, 404 |
| `src/content/work/` | One Markdown file per project. `caseStudy: true` gives it its own page; the rest open in a lightbox from the Work grid |
| `src/content/services/` | One Markdown file per service: title, lead, chips, what's included, related disciplines |
| `src/content.config.ts` | The fields each project and service must have |
| `src/data/site.ts` | Contact details, WhatsApp number, clients, testimonials, figures, team, process steps |
| `src/assets/work/` | Project images. Astro resizes and converts them at build time |
| `src/components/` | Nav (with the services menu), full-screen menu, work grid, contact form and footer, and other shared parts |
| `src/scripts/core.ts` | Motion and behaviour on every page: smooth scroll, cursor, menu, section colours, reveals, quotes, filters, lightbox, contact form |
| `src/scripts/home.ts` | Home only: loader, hero circle-to-reel, word rotator, sideways services, word-fill statement |

### Editing content

- **Add a project:** drop the image in `src/assets/work/`, copy a file in `src/content/work/`, and change the fields. Set `caseStudy: true` and fill `steps` (and `result`, `quote`, `gallery`) for a full case study.
- **Change contact details, figures or testimonials:** edit `src/data/site.ts`.

### Text-only case studies

A case study without images (for example the performance-marketing ones: Skindeep, Jockey, Nomad Apparel, Kiko Milano Pakistan, Boutique De Royal) leaves out `cover` and uses `headline`, `timeline`, `metrics`, `strategy` and `outcomes` instead. It gets a type-led cover (brand name in Daairah Red, lead figure in ink) on cards and on its page. Add images later by setting `cover` and `gallery`; the page switches to the image layout on its own.

### Contact form

There is no server. The form opens a pre-filled email to info@daairah.com ("Send by email"), or a WhatsApp chat with +971 50 903 1129 ("Send on WhatsApp"). Both are set in `src/data/site.ts`. A form service (for example Formspree, or a host's built-in forms) can be added later without changing the design.

### Redirects

Old WordPress URLs (`/profolio/`, `/case-studies/`, `/zephyr/`, `/corio/`, `/gun-smoke/` and others) are listed in `astro.config.mjs`. Astro writes a redirect page for each, and `public/_redirects` gives real 301s on Netlify or Cloudflare Pages. On cPanel, the generated `.htaccess` carries them too, when the site is built for a domain root.

## Deploy on cPanel

**Live:** https://daairah.agency/daairah/, served from `public_html/daairah` on the hosting account.

### Direct deploy (preferred)

`scripts/deploy-cpanel.py` pushes `dist/` straight to the live folder through the host's MCP server. It compares every file by SHA-256, uploads only what changed (assets first, pages last, so a live page never points at a missing file), verifies the result, and deletes nothing unless you pass `--prune` (`.zip` files are always kept).

```bash
export HOSTING_MCP_URL=https://premium231.web-hosting.com/mcp
export HOSTING_MCP_TOKEN=...            # from the hosting panel; never commit it
npm run build
python3 scripts/deploy-cpanel.py          # dry run: lists what would change
python3 scripts/deploy-cpanel.py --apply  # upload (add --prune to remove stale build files)
```

Workflow: change on a branch, open a PR, merge to `main`, then build `main` and deploy, so the live folder always matches `main`.

### Manual deploy (zip)

The site is built to live at **https://daairah.agency/daairah/** (set in `astro.config.mjs`). Every link, image and file path includes `/daairah/`.

1. `npm run build`, then zip the *contents* of `dist/` (including the hidden `.htaccess`).
2. In cPanel File Manager, open the daairah.agency document root and create a folder named `daairah`.
3. Upload the zip into that folder, extract it, and delete the zip. `index.html` and `.htaccess` must sit directly in `daairah/`.
4. Check `https://daairah.agency/daairah/`, `/daairah/work/`, and a missing page such as `/daairah/abc` (custom 404). Purge the Cloudflare cache if the domain uses it.

To build for a domain root instead (for example daairah.com later): `SITE_URL=https://daairah.com SITE_BASE=/ npm run build`. That build also adds the old WordPress 301s to `.htaccess` and writes `_redirects`.

`.htaccess` and `robots.txt` are generated at build time; edit `deploy/htaccess` (the `{{BASE}}` placeholder is filled in). The `.htaccess` holds the custom 404, trailing slashes, compression and caching. HTTPS is left to the host or Cloudflare; a rule for it is in the file, commented out.

## Before launch

- Confirm the figures in `src/data/site.ts` (projects, clients, years).
- Replace draft project titles and summaries for the non-case-study projects; they are written from the images.
- Supply full-resolution images: most current ones are about 700px wide.
- Team photos for the About page, if available.
- Review the privacy policy (`src/pages/privacy-policy.astro`), written for how this site works.
