# daairah.com redesign plan

Status: **direction revised** around Buzz + Collins (see `REFERENCE-STUDY.md`). Next: coded homepage motion prototype.

## 1. Decisions so far

| Topic | Decision |
|---|---|
| Audience | Both, premium-led: established UAE/GCC brands first, with a clear path for growing SMEs (UAE / PK / US) |
| Pricing | Removed. Enquiry-only. A packages page can come back later as a secondary path |
| Platform | Custom code: **Astro** |
| Assets | Use the work already on the site. Ask for original files only where the web versions are too low-res |
| Personality | Warm, sharp, collaborative |
| Theme | Stay dark |
| Avoid | Generic agency template, corporate/consultancy, minimal-to-the-point-of-empty |

## 2. References (revised)

The focus is now **Buzz Interactive** (motion and interactivity) and **Collins** (how content is presented). The full breakdown is in `REFERENCE-STUDY.md`. Bedow and Pentagram are parked.

## 3. Direction: "Full Circle in Motion"

This replaces the earlier A / B / C directions.

The idea in one line: **Buzz's motion engine, Collins' editorial structure, Daairah's circle as the thread.**

**Homepage, in scroll order:**
1. **Intro:** a red ring draws itself. A word rotator runs "We take brands [to the shelf / online / on screen / all the way round]."
2. **Reel:** work plays inside the circle, which opens to a full-bleed rounded frame as you scroll.
3. **Clients:** a logo marquee; a hovered logo lights up inside a red circle.
4. **Selected work:** a staggered shelf of tall cards in each client's own colour, with discipline pills and video on hover.
5. **Services:** the section pins and 4 outcomes slide sideways, each shown through real work.
6. **Studio:** a statement fills in word by word, next to a team video or photo.
7. **Proof:** quotes, plus real numbers once you provide them.
8. **Contact:** a red panel rises over the page, with "what do you need" chips.
9. **Background:** the page colour shifts by chapter: near-black, oxblood (work), charcoal (studio), Daairah red (contact).

**Work index:**
- Toggle between Shelf and Spines.
- Filter pills by discipline.

**Case study:**
- Collins' structure: title + one line, gallery, meta column, story, Impact numbers, outcomes, next case.

**Global:**
- A red-ring cursor that changes to View, Drag or Play by context.
- A full-screen menu with the latest case studies as cards.
- A circle-wipe page transition.

**Motion budget:**
- GSAP + ScrollTrigger + SplitText, with Lenis for smooth scroll.
- Everything is transform/opacity only. Video lazy-loads and posters come first.
- `prefers-reduced-motion` gets plain fades and no pinning.
- No scroll-jacking on mobile: pinned sections become swipe rows there.

**Typography:** to be decided in the design system. One display face for statements plus one clean grotesk, both openly licensed (not the references' fonts).

**Next step:**
- A **coded motion prototype of the homepage**, using real Daairah work, so motion can be judged in a browser.
- A static canvas can't show this.

## 4. Proposed sitemap

| Page | URL | Purpose | Replaces |
|---|---|---|---|
| Home | `/` | Statement, reel, 4–6 featured projects, outcomes, client logos, team teaser, contact | `/` |
| Work index | `/work/` | Every project, captioned and filterable by discipline and sector | `/profolio/` |
| Case study | `/work/[client]/` | Brief → Idea → Make → Launch → Result | `/zephyr/`, `/corio/`, `/gun-smoke/` |
| Services | `/services/` | 4 outcomes, each linked to proof projects | `/services/` |
| Studio | `/studio/` | Story of the name, team with photos, process, three offices | `/about/` |
| Contact | `/contact/` | Short brief form plus WhatsApp per office | `/contact/` |
| Privacy | `/privacy-policy/` | Legal | same |

- **301 redirects** for every old URL (`/profolio/` → `/work/`, `/about/` → `/studio/`, `/case-studies/` → `/work/`, and the case-study slugs) to keep SEO.
- The Contact form becomes a short **brief**: name, company, what you need (chips), market, budget range (optional), message. That qualifies leads without published pricing.

## 5. Content plan

- **Projects:** turn the 40+ key visuals into captioned entries (client, sector, discipline, year, one line). Group them into **6–10 projects** rather than single images.
- **Case studies:** rebuild Zephyr, Corio and Gun Smoke, and add 2–3 more from the strongest clients (UnionPay, Pepe's Piri Piri, Torque/Porsche?). Each needs: the brief, the idea, what was made, and **one or more real results**.
- **Copy:** full rewrite. Fix "years of experience" to one number, cut repeated stock phrases, write the 4 outcomes, write captions.
- **People:** team photos are strongly recommended for the "warm, collaborative" personality. Otherwise we design the studio page around the work and the process.
- **Video:** the existing videography and animation pieces; host them so they load fast (not raw YouTube embeds).

## 6. Tech stack

- **Astro** (static output, near-zero JavaScript by default) with TypeScript.
- **Motion:** GSAP + ScrollTrigger, Lenis smooth scroll, and the View Transitions API for the circle-wipe page transitions. A complete reduced-motion version.
- **Content:** Astro content collections (Markdown/MDX) for projects and case studies at launch. A headless CMS (e.g. Sanity or Decap) can be added if your team wants to edit without code. **Decision needed later.**
- **Images:** AVIF/WebP, responsive sizes, lazy loading. **Video:** compressed MP4/HLS with posters.
- **Hosting:** Cloudflare Pages, Netlify or Vercel. All have free/cheap tiers, global CDN and form handling. **Decision needed later.**
- **Budgets:** homepage under 1 MB on first load, main content visible in under 2.5 s, layout shift under 0.1, Lighthouse 95+, WCAG 2.2 AA.

## 7. Phases

1. **Direction:** pick or adjust the art direction (section 3). Next I'll make a visual direction board: a homepage hero plus a case-study moment for the chosen direction, or all three if you want to compare.
2. **Design system:** `DESIGN.md` covering colours (dark ramp + Daairah red), typography (replacing Raleway), spacing, grid, circle motion rules and components.
3. **Key page designs:** Home, Work index, one case study, built as real code in Astro and shared as private preview links for feedback.
4. **Remaining pages:** Services, Studio, Contact, 404.
5. **Content migration:** projects, captions, case studies, copy, optimised assets.
6. **QA and launch:** cross-browser and device checks, accessibility, performance, redirects, analytics, DNS cut-over.
