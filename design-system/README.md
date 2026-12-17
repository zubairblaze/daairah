# Daairah

**Daairah means circle.** This system is the visual language of daairah.com: the motion of a scroll-driven film, the structure of an editorial case study, and the circle running through all of it. It was built from the approved homepage motion prototype and the brand's existing logo and work.

The creative north star is **"The Full Circle"**:
- Every page is one continuous turn, from the brief to the launch.
- The page changes colour by chapter, not by boxes and dividers.
- The work is always the biggest thing on screen.

## Content fundamentals

**Voice:** warm, sharp, collaborative. Talk like the team that will actually do the work.
- Lead with the outcome, not the service list. Say "Win the shelf", not "Packaging Design Services".
- One confident sentence beats a paragraph of claims. Say "We take brands all the way round.", not "We are a full-service 360° creative agency delivering…".
- Name the client and the result. Every project gets a story line ("A brand that brings its own heat") plus a plain one-liner ("Identity, packaging and merch").
- Proof is real or it is absent. Only real testimonials and confirmed numbers. No invented stats, awards or quotes.
- Sentence case everywhere: buttons, labels, headings. No all-caps labels, no tracked eyebrows, no 01/02/03 markers.
- Buttons say what happens: "Start a project", "Send enquiry", "Back to the top".

**Spelling:** British English (colour, programme), UAE-first ("Dubai, Lahore and the US").

## Visual foundations

### Chapters: colour by section

The page background changes colour as you scroll, easing over 0.7s when a chapter crosses the middle of the screen.

| Chapter | Token | Used for |
|---|---|---|
| Studio White | `chapter-white` | Hero, clients, studio statement, quotes |
| Oxblood | `chapter-oxblood` | The Work chapter and the menu overlay |
| Night | `chapter-night` | Services, the loader, behind full-bleed reels, and the contact chapter and footer, which rise over the page with radius-chapter top corners |

Within a chapter the semantic tokens apply: `surface`, `ink`, `ink-muted`, `hairline`, `control-border`. The Studio White theme maps to the light chapters and the Night theme to the dark ones.

**The Red Means Act Rule.** daairah-red is for actions and highlights, never for surfaces:
- actions: the primary pill, the submit button, selected chips and filters, hover fills on round buttons, focus rings;
- highlights: the ring (loader, cursor, progress, hero frame), the rotating word in the hero line, the dot after proof numerals, the logo dot.

It never fills a section, a footer or a large panel. A full red surface reads as an alarm and tires the eye. Everywhere else it stays off: no red body headings, no red borders at rest, no red text below 17px. On Studio White, use red-deep for small red text.

**The Client Colour Rule.** The project cards carry the colour. Each project is framed in its client's own brand colour, so the Work grid reads as a wall of brands. The system's neutrals stay quiet so those colours can be loud.

### Typography

- **Onest** is the one family. Headlines, statements, quotes, card titles and numerals use weight 500 with tight tracking (-0.035em on display sizes, -0.025em on statements and card titles). Body, UI and labels use 400 to 600.

One grotesk with weight contrast reads as a digital media studio: confident and clear, not fashion or luxury. Hierarchy comes from size and weight, not from a second typeface.

- The display ceiling is 96px (clamp(48px, 8vw, 96px)). Letter-spacing is no tighter than -0.04em (numerals only). Use `text-wrap: balance` on headings.
- **No italics.** The rotating word in the hero line ("We take brands **all the way round**.") is set apart by daairah-red, not by style. Nothing on the site is italic.
- Body text has a 65ch measure. On dark grounds, line-height rises to 1.62.

### Layout

- The content width is up to 1440px. The gutter is clamp(16px, 3.2vw, 48px) (space-4 to space-7). Chapters are padded clamp(80px, 12vw, 160px) top and bottom.
- Give each viewport one dominant idea, and keep the scroll long with deliberate pacing.
- The Work shelf is 3 staggered columns at desktop, 2 below 860px and 1 below 520px. Projects are never hidden at smaller sizes.
- **No cards for their own sake.** Frames exist for projects, service panels and nothing else. There are no nested cards and no feature-card grids.

### Imagery

The work is the imagery.
- Use real client projects at full bleed or in client-colour frames.
- Never use stock photos of people pointing at laptops.
- Use WebP/AVIF at most 1600px wide, lazy-loaded below the fold.
- Alt text names the client and what the image shows: "Taycan 4S launch key visual for Torque Motorsports".
- The reel uses the real showreel when available, with a still poster first.

### Elevation

The system is flat. Depth comes from chapter colour, overlap and motion: the reel opening over the hero, the night contact chapter rising over the page. Nothing uses drop shadows; the only translucent layer is the dark tag behind image labels.

### Motion

Motion is choreographed and scroll-driven, built with GSAP + ScrollTrigger and Lenis smooth scroll (lerp 0.1). Animate only transform, opacity and clip-path. The signature moves:

| Move | What happens | Timing |
|---|---|---|
| Ring loader | The red ring draws with real image-load progress, then the cover slides up | Ring follows progress; slide 0.9s power4.inOut |
| Headline rise | Hero lines rise from behind a mask | 1s power4.out, 80ms stagger |
| Word rotator | The hero ending slides and un-blurs: to the shelf / online / on screen / all the way round | 0.7s power3.inOut; holds 1.3s, the last holds 2.6s |
| Circle to frame | The reel's circular clip opens to full bleed while the hero is pinned | Scrubbed over 120% of the viewport height |
| Chapter colour | The background eases to the next chapter's colour | 0.7s power2.out |
| Shelf parallax | The three columns drift at different speeds | Scrubbed |
| Pinned sideways | Services pin and slide left as you scroll, and the red ring fills | Scrubbed, scrub 1 |
| Word fill | The statement fills word by word as you read | Scrubbed, opacity 0.16 to 1 |
| Count up | Numerals count once on view | 1.8s power2.out |
| Chapter rise | The night contact panel lifts and widens, and its corners settle | Scrubbed |
| Menu circle | The menu opens as a circle from the menu button | 0.9s power3.inOut |

Easing is always exponential out (power3/power4, or cubic-bezier(.2,.8,.2,1)). Never use bounce or elastic.

**The Still Rule.** Under `prefers-reduced-motion`:
- no Lenis, no pinning, no scrubbing;
- the rotator shows its final line;
- statements show in full and numbers show their final value;
- marquees stand still;
- everything is visible by default.

On phones, pinned sections become native swipe rows.

### Iconography

The only "icons" are the ring and text arrows (← → ↑ ↗) set in the type. There are no icon libraries, rounded icon tiles or emoji.

## Accessibility

- Text contrast is 4.5:1 or better in every chapter; control borders and focus rings are 3:1 or better.
- On red, all text is white (5.2:1). Never use translucent white on red.
- Every control has a 44px minimum target and a visible 2px focus ring.
- No auto-advancing carousels. Every marquee pauses on hover and stops under reduced motion.
- The page has room for Arabic right-to-left later: use logical properties (margin-inline, padding-inline) in new work.

## Assets

- **Logos:** the white wordmark with the red dot (for dark grounds) and the dark-ink version (for Studio White). Do not redraw, recolour or separate the dot.
- **Project imagery:** sample work used in the previews. Full-resolution originals come from the studio.

## Do's and don'ts

- **Do** let the work fill the screen. **Don't** shrink projects into identical thumbnails.
- **Do** use one primary red pill per view. **Don't** put red on headings, borders or small text.
- **Do** change chapter colour to separate sections. **Don't** use divider lines between every section or tracked uppercase eyebrows.
- **Don't** fall back on the "generic Elementor agency template", "corporate / consultancy" polish, or "minimal to the point of empty" (all ruled out in the brief).
- **Don't** copy Buzz's solid orange dot, white page or tilted 3D plane, or Collins' fonts. Daairah's mark is the open red ring.
- **Don't** use gradient text, glassmorphism, side-stripe borders, hero-metric rows or drop shadows.
