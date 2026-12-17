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
| `src/styles/tokens.css` | CSS custom properties generated from `design-system/tokens.json`, for the Astro build |
| `prototype/` | The approved homepage motion prototype. Open `prototype/index.html` in a browser |
| `Daairah-Logo-Black.*`, `daairah logo.*` | Logo files |

The component previews in `design-system/components/` load their sample images from the hosted design system, so they render fully only there; the guides and CSS work anywhere.

## Next

The Astro build of the homepage, using `src/styles/tokens.css` and the patterns in `design-system/`.
