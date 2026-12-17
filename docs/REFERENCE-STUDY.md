# Reference study: Buzz Interactive + Collins

How I studied them:
- Recorded each site at 1440×900 in a real browser: the load intro, a slow scroll of the whole page, cursor sweeps and hovers, and the menus.
- Also recorded one Collins case study (Red Wing), the Collins case-study index (both Shelf and Spines views) and the Buzz portfolio.
- Fingerprinted the code, so the tech notes below are what they actually ship.

---

## 1. Buzz Interactive: the motion system

**Tech:**
- Webflow, with GSAP 3.12 (ScrollTrigger, TextPlugin), Lenis smooth scroll and SplitType for text splitting.
- Font: Aeonik.
- The page is white with an orange accent, about 11,700px tall, with 6 videos.

**What makes it feel "next level"** is not one effect. Every section has its own scroll-linked behaviour, and all of it runs on the same smooth-scroll clock, so it feels like one continuous film.

| # | Moment | What happens | Why it works |
|---|---|---|---|
| 1 | **Intro** | Blank → "Leading Digital Agency" → one huge word → a **word rotator**: "Leading Full-Service [Tech / Branding / Social Media / Web / Product] Agency". The words slide and blur in and out. | Says everything they do in 3 seconds without a list. |
| 2 | **Hero reel** | The showreel sits on a **tilted 3D plane** (perspective trapezoid). As you scroll it rotates flat and scales up to almost full-bleed. | Scroll *does* something from the first pixel, which pulls you in. |
| 3 | **Cursor** | A small orange dot follows with a soft lag everywhere. Over cards it becomes a label. | Constant, quiet sense that the page is alive. |
| 4 | **Client logos** | A grey marquee; a hovered logo pops into its own brand colour as a badge. | Proof that is also a toy. |
| 5 | **Selected work** | Large rounded cards with video thumbnails, tag pills (Website, UI/UX…), title bottom-left; staggered parallax on scroll. | The work moves, so it never feels like a static grid. |
| 6 | **Services** | The section **pins**, and service cards (Designing, CMS Websites, Product, Apps, Marketing) **scroll sideways** while the headline stays. | Five services in one screen-height, with no wall of text. |
| 7 | **Story paragraph** | A long sentence whose words **fill in from grey to black** as you scroll, next to a video. | Forces reading pace; the copy feels important. |
| 8 | **Stats bento** | Orange, black and grey rounded tiles; numbers **count up** when they enter. | Proof with energy. |
| 9 | **Testimonials** | A slider with orange arrow buttons and dash pagination. | — |
| 10 | **Contact** | A black panel **rises over the page** with rounded top corners. Underline-only inputs, **chip selectors** for interest and budget, full-width submit with a hover blob. | Feels like a conversation, not a form. |
| 11 | **Nav** | Hovering "Services" opens a black rounded **mega menu** (3 columns with icons). Nav items get a pill outline on hover. | — |
| 12 | **Portfolio page** | Headline "We're Moving Brands To Action" types in line by line; filter pills (All / Branding / Social / Website); a 2-column grid of big rounded cards, each with its own **solid brand colour** behind a product render. | Every card is a colour-blocked poster, so the grid is a burst of colour. |

## 2. Collins: the content-presentation system

**Tech:**
- Nuxt, with Mux video.
- Fonts: COLLINS Graphik (sans) and COLLINS Portrait (serif).

**What makes it unique:** the page is **calm, but it is always quietly changing**. It never shouts; it reveals.

| # | Moment | What happens | Why it works |
|---|---|---|---|
| 1 | **Statement hero** | One serif sentence ("Rewrite your worth.") fades in, then an awards laurel row. | Confidence = saying less. |
| 2 | **Reel card** | A rounded card **auto-cycles case-study clips**. On scroll it **grows from an inset card to full-bleed**. | Work is the first thing you *see*, words the first thing you *read*. |
| 3 | **Background morph** | **The whole page colour changes per section** as you scroll: off-white → grey → near-black brown (case studies) → plum (arts & culture) → dark footer. | Chapters without dividers. The best single idea on the site. |
| 4 | **Programs list** | Services written as **outcomes** ("Reposition", "Expansion", "Turnaround") with a one-line promise each. The hovered row **turns into a dark rounded pill with an arrow**, and the others dim. | A list that feels like a menu of decisions. |
| 5 | **Case study shelf** | Tall rounded cards at **staggered heights**, like books on a shelf, with the client logo over the image. | Variety without chaos. |
| 6 | **Shelf / Spines toggle** | The case-study index switches between **Shelf** (tall cards) and **Spines**: full-width colour bands in each client's colour, each with a story title ("Shoe Craft as Soul Craft") and a big logo on the right. The bands are of different widths and heights. | Two ways to browse the same work: visual vs. scan-by-story. |
| 7 | **Carousel** | Segmented progress bars plus a caption pill ("Hope as Defiance ↗"). | Clear position, no dots. |
| 8 | **Case study page** | Serif title + one line ("Making the case for premium through craft."), a two-image gallery opener, a **meta column** (Program, Industry, Stage) next to the intro, then **Impact**: big numbers each with a label and one sentence (+100% demand sales, 2x traffic, +91% conversion…), then outcome headlines ("Premium Perception Elevated", "Sub-Brand Confusion Resolved"). Ends with the next case study. | The case study is a **business argument**, not a gallery. |
| 9 | **Menu overlay** | Dark brown full screen: huge serif links (Case Studies / Programs / Arts & Culture), a pill CTA, small links, and **story cards** with thumbnails on the right. | The menu is itself a showcase. |

## 3. What Daairah takes, and how it stays Daairah

**The rule:** Buzz gives us the *motion engine*, Collins gives us the *editorial structure*. Daairah's own **circle** ("daairah" means circle) ties it together, so nothing reads as a copy.

| From | Pattern | Daairah version |
|---|---|---|
| Buzz | Word rotator intro | "We take brands **[to the shelf / online / on screen / all the way round]**." Ends on "all the way round" as the red ring closes. |
| Buzz + Collins | Reel that grows on scroll | The reel starts **inside a red-ringed circle** and opens to a full-bleed rounded frame as you scroll (a circle-to-rectangle morph, not Buzz's tilted plane). |
| Buzz | Lagging cursor | A **red ring** (outline, not Buzz's solid dot). It fills and grows into "View" on work, "Drag" on carousels, "Play" on reels. |
| Buzz | Logo marquee with colour pop | Daairah's clients (Porsche, UnionPay, Murano, Corio, USAID…). Grey by default; on hover the logo lights up inside a red circle. |
| Collins | Background morph per section | Near-black → **deep oxblood** for Work → charcoal for Studio → **Daairah red** for the contact footer. Daairah owns the colour story that Buzz's white site can't. |
| Collins | Shelf / Spines | **Work index** toggles between *Shelf* (staggered tall cards) and *Spines* (full-width bands in each client's brand colour, with a story title). |
| Buzz | Brand-colour cards, tag pills | Each project card gets its client's colour as the backdrop, plus discipline pills (Branding, Packaging, Social, Video, Web). |
| Buzz + Collins | Pinned services | The section pins and **4 outcomes** move sideways: Launch a brand / Win the shelf / Grow online / Bring it to life. Each shows real work, not icons. |
| Buzz | Words filling in on scroll | The studio statement fills from grey to cream, word by word. |
| Collins | Case-study-as-argument | Every case study gets the Red Wing structure: title + one line, gallery, a meta column (Services, Industry, Market), story, **Impact numbers**, outcomes, next case. |
| Buzz | Counting proof | Only on case-study Impact and one studio band. **Real numbers needed from you.** |
| Buzz | Rising contact panel with chips | A red panel rises over the page. Chips for "What do you need?" (no budget chips, since pricing is removed). |
| Collins | Showcase menu overlay | Big links on the left; the 3 latest case studies as cards on the right. |

**What we deliberately don't take:**
- Buzz's white page, orange, solid dot and tilted 3D plane.
- Collins' light theme.
- Any third-party typefaces from either site (Aeonik, Graphik and Portrait are licensed to them).
