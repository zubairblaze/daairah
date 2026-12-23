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

Old WordPress URLs (`/profolio/`, `/case-studies/`, `/zephyr/`, `/corio/`, `/gun-smoke/` and others) are listed in `astro.config.mjs`. Astro writes a redirect page for each, and `public/_redirects` gives real 301s on Netlify or Cloudflare Pages. On cPanel, `public/.htaccess` does the same (keep it in step with the list).

## Deploy on cPanel

1. `npm run build`, then zip the *contents* of `dist/` (including the hidden `.htaccess`).
2. In cPanel, back up the current site (Files › Backup, or compress `public_html` in File Manager) and export the WordPress database.
3. Move the old WordPress files out of `public_html` (into a folder outside it), so none are served alongside the new site.
4. Upload the zip into `public_html`, extract it, and delete the zip. `index.html` and `.htaccess` must sit directly in `public_html`.
5. In Cloudflare, purge the cache, then check `/`, `/work/`, `/zephyr` (should 301 to `/work/zephyr/`) and a missing page (custom 404).

`public/.htaccess` holds the old-URL 301s, the custom 404, trailing slashes, compression and caching. HTTPS and www are left to Cloudflare; rules for them are in the file, commented out.

## Before launch

- Confirm the figures in `src/data/site.ts` (projects, clients, years).
- Replace draft project titles and summaries for the non-case-study projects; they are written from the images.
- Supply full-resolution images: most current ones are about 700px wide.
- Team photos for the About page, if available.
- Review the privacy policy (`src/pages/privacy-policy.astro`), written for how this site works.
