# Daairah.com: sitemap and page templates

Modelled on buzzinteractive.co's structure (recorded 17 Dec 2026: home, about, services hub, a service detail page, portfolio with filter tabs), filled with Daairah's own pages and content. We borrow the structure and the motion. We do not copy Buzz's copy, art, logo or layouts one-to-one.

## Navigation

Fixed bar, as on Buzz: **logo · About · Work · Services ▾ · Insights · Contact · [Start a project]**.

- **Services ▾** opens a mega menu listing the six service pages, each with a one-line description and a thumbnail. On mobile it becomes an accordion inside the circle-wipe menu.
- **Insights** (the blog) is optional at launch. If there are no posts yet, leave it out of the nav and add it later.
- The footer repeats the main pages, all six services, the three offices, socials, Privacy and Terms.

## Pages

| Page | URL | Template | Replaces (301) |
|---|---|---|---|
| Home | `/` | Home (the prototype) | `/` |
| About | `/about/` | About | keeps `/about/` |
| Work | `/work/` | Work index with filter tabs | `/profolio/`, `/case-studies/` |
| Case study | `/work/[slug]/` | Case study | `/zephyr/`, `/corio/`, `/gun-smoke/` and other old case-study URLs |
| Services | `/services/` | Services hub | keeps `/services/` |
| Digital Marketing | `/services/digital-marketing/` | Service detail | any old service URLs |
| Advertising & Branding | `/services/advertising-branding/` | Service detail | |
| 2D & 3D Animation | `/services/2d-3d-animation/` | Service detail | |
| Performance Marketing | `/services/performance-marketing/` | Service detail | |
| Website Design & Development | `/services/website-design-development/` | Service detail | |
| Social Media Marketing | `/services/social-media-marketing/` | Service detail | |
| Insights (optional) | `/insights/`, `/insights/[slug]/` | Article list and article | |
| Careers (optional) | `/careers/` | Simple page with open roles or "send your portfolio" | |
| Contact | `/contact/` | Contact | keeps `/contact/` |
| Privacy, Terms | `/privacy-policy/`, `/terms/` | Legal | same |
| 404 | | The ring, "This page went round the bend", links home and to Work | |

`/about/`, `/services/` and `/contact/` keep their current URLs, so their search ranking carries over with no redirect. The exact old slugs get confirmed by crawling the live site before launch, and every one gets a 301.

## Templates

**Home.** The prototype: hero with the rotating word, reel opening from the circle, client marquee, Work shelf, horizontal services (all six, each linking to its page), studio statement and figures, testimonials, contact chapter.

**About** (Buzz's about page, in Daairah's voice).
1. A large statement headline and a short paragraph about the name (daairah means circle).
2. Figures counting up: projects, years, clients, offices (confirmed numbers only).
3. A client marquee with a short line about who you work with.
4. A grid of selected work with tags.
5. The team (photos strongly recommended), with the CEO, Ahmad Hasnain, first.
6. The three offices: Dubai, Pakistan, USA.
7. A testimonial slider with arrows and progress dashes.
8. A big type sign-off, then the contact chapter.

**Work index** (Buzz portfolio plus Collins' Shelf and Spines).
- Filter tabs: All, Case studies, Branding, Packaging, Campaigns, Social, Film & animation, Web.
- Shelf (cards) and Spines (colour bands) views, as in the prototype.
- Each project with a full write-up opens its case study page. Gallery-only projects open a lightbox.

**Case study** (Buzz hosts case studies as separate microsites. We keep them on daairah.com so they build the site's search ranking.)
1. Title, one line, and a hero image or reel.
2. A meta column: Client, Services, Industry, Market, Year.
3. The story in four short parts: Brief, Idea, Make, Launch.
4. A full-bleed gallery with pinned and scrubbed moments.
5. Impact numbers (real only).
6. The client's quote, if there is one.
7. The next case study, full width, so you keep scrolling.

**Services hub** (Buzz's services page).
- Headline, then the six services as alternating image and text rows, each with a two-line summary and an "Explore" pill.

**Service detail** (Buzz's service page).
1. Headline, a short intro and the primary pill.
2. Sub-services as a grid (for example under Advertising & Branding: Logo & identity, Packaging, Print, Brand guidelines).
3. The process in four steps.
4. Related work, filtered to this service.
5. FAQs as an accordion (also good for search).
6. The contact chapter.

**Contact.** The contact chapter as a full page, plus the three offices with WhatsApp links and a map link.

## Content needed from Daairah

- Case-study write-ups and real results for Zephyr, Corio and Gun Smoke, plus two or three more.
- For each service: the sub-services list, two or three FAQs and the projects to show.
- Team photos and names for About.
- The confirmed figures (projects, years, clients).
- Full-resolution project images.
