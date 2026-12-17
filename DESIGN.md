---
name: Daairah
description: Brands, taken all the way round.
colors:
  daairah-red: "#D2251F"
  red-deep: "#A8190F"
  on-red: "#FFFFFF"
  chapter-white: "#F8F3F2"
  chapter-graphite: "#1A1A1A"
  chapter-night: "#0F0F0F"
  night-panel: "#242424"
  ink: "#141010"
  ink-inverse: "#F4EDEB"
  ink-muted: "#5E5452"
  ink-muted-inverse: "#A8A8A8"
  control-border: "#8A7F7C"
  control-border-inverse: "#6E6E6E"
typography:
  display:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(48px, 8vw, 96px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(40px, 6vw, 72px)"
    fontWeight: 500
    lineHeight: 1.04
  statement:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(30px, 4.2vw, 56px)"
    fontWeight: 500
    lineHeight: 1.12
  title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.1vw, 30px)"
    fontWeight: 500
    lineHeight: 1.1
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  sm: "10px"
  md: "14px"
  lg: "22px"
  xl: "28px"
  chapter: "48px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
  chapter: "160px"
components:
  button-primary:
    backgroundColor: "{colors.daairah-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
  button-submit:
    backgroundColor: "{colors.daairah-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.pill}"
    padding: "18px 36px"
  filter-pill-active:
    backgroundColor: "{colors.daairah-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  project-card:
    rounded: "{rounded.lg}"
    padding: "10px"
  service-panel:
    backgroundColor: "{colors.night-panel}"
    textColor: "{colors.ink-inverse}"
    rounded: "{rounded.xl}"
    padding: "14px"
---

# Design System: Daairah

The browsable version, with live component previews, is the "Daairah design system" artifact. The tokens live in `design-system/project/tokens.json`; `src/styles/tokens.css` is generated from it.

## 1. Overview

**Creative North Star: "The Full Circle"**

The site plays like one continuous turn, from the brief to the launch. Buzz Interactive's scroll-driven motion carries it, Collins' editorial case-study structure organises it, and Daairah's own circle ties it together.

Sections are told apart by **chapter colour**, not boxes. The background moves through Studio White, Graphite and Night as you scroll, ending on a Night contact chapter. Text follows the background: when a dark chapter takes over, text still on screen from a light one turns cream, and its headings turn Daairah Red. Red never fills a surface. The work is always the biggest thing on screen, with each project framed in its client's own colour.

It rejects the generic Elementor agency template, corporate / consultancy polish, minimal to the point of empty, and heavy, slow 3D.

**Key Characteristics:**
- Chapter colour changes instead of dividers.
- One open red ring as the signature: loader, cursor, progress, reel frame.
- One professional grotesk (Onest): headlines at 500 with tight tracking, body at 400.
- An adaptive logo: the wordmark follows the chapter text colour, the dot stays red.
- Client-colour project frames: the wall of brands is the palette.
- Choreographed, scrubbed scroll motion with a full reduced-motion fallback.
- Layout: 1440px max width, a clamp(16px, 3.2vw, 48px) gutter, chapter padding of clamp(80px, 12vw, 160px), and one idea per viewport.

## 2. Colors

Three chapter grounds plus one brand red reserved for actions and highlights.

### Primary
- **Daairah Red** (#D2251F): actions and highlights only (primary and submit buttons, selected chips and filters, focus, the ring, the hero accent word, the dot after numerals, the logo dot). White on it gives 5.2:1. As text on Studio White, use it only at 17px+ (4.7:1).
- **Deep Red** (#A8190F): hover and pressed red, and small red text on light grounds (6.8:1).

### Neutral
- **Studio White** (#F8F3F2): the light chapters. It is an off-white held on the brand's red hue, never a cream.
- **Graphite** (#1A1A1A): the Work chapter and the menu.
- **Night** (#0F0F0F): Services, the contact chapter and footer, the loader, and behind reels. **Night Panel** (#242424) is used for panels on Night.
- **Ink** (#141010) and **Ink Inverse** (#F4EDEB): text, at 17:1 contrast.
- **Muted Ink** (#5E5452 on light, #A8A8A8 on dark): secondary text, 6.7:1 or better.
- **Control Border** (#8A7F7C on light, #6E6E6E on dark): pill and button outlines, 3.5:1 or better.

**The Red Means Act Rule.** Red is for actions and highlights. It never fills a section, footer or large panel: a full red surface reads as danger and tires the eye. Never on body headings, resting borders or small text.

**The Client Colour Rule.** Project frames take each client's brand colour. The system's own neutrals stay quiet so those colours can be loud.

## 3. Typography

**Font:** Onest, one family for everything (with system-ui)

**Character:** a clear, contemporary grotesk that reads as a digital media studio: confident and professional, not fashion or luxury. Hierarchy comes from size and weight (500 for display, 400 to 600 for text) and tight tracking on large sizes.

### Hierarchy
- **Display** (500, -0.035em, clamp(48px, 8vw, 96px), 1.02): hero and contact sign-off only.
- **Headline** (500, -0.035em, clamp(40px, 6vw, 72px), 1.04): chapter headlines and menu links.
- **Statement** (500, -0.025em, clamp(30px, 4.2vw, 56px), 1.12): statements that fill word by word, and quotes. Measure about 22ch.
- **Title** (500, -0.025em, clamp(22px, 2.1vw, 30px), 1.1): card and service titles.
- **Body** (400, 17px, 1.55): running text, max 65ch. Line-height rises to 1.62 on dark grounds.
- **Label** (500, 15px, 1.35): buttons, nav, pills and labels. Tags go down to 13px, the smallest size allowed.

**The No Italics Rule.** Nothing is italic. The rotating hero word is marked by Daairah Red instead.

**The 96px Ceiling Rule.** No type is larger than 96px, except the proof numerals (up to 104px, ink, with a red dot after the figure).

## 4. Elevation

The system is flat and uses no drop shadows. Depth comes from chapter colour and from overlap in motion: the hero reel opening over the hero text, and the Night contact chapter rising over the page with 48px top corners. The only translucent layer is the dark tag behind labels on imagery.

**The Overlap Not Shadow Rule.** To lift something, move it over something else in scroll; never add a shadow.

## 5. Components

### Buttons
- **Shape:** always a pill (999px) or a circle. Minimum height 44px.
- **Primary:** Daairah Red with white text, 10px × 20px padding. Hover changes it to Deep Red.
- **Submit:** Daairah Red with white text, 18px × 36px, on the Night contact chapter. Hover turns it Deep Red and scales it to 104%.
- **Ghost / Round:** a control-border outline. Round arrow buttons (52px) fill red on hover.
- **Focus:** a 2px Daairah Red ring with a 3px offset.

### Chips
- **Style:** control-border outline and light-ink text on the Night contact chapter. When selected, it fills Daairah Red with white text. Built as `aria-pressed` buttons.

### Cards / Containers
- **Project card:** a 22px-radius frame in the client's brand colour with 10px padding. The image inside has 14px corners and alternates 4:5 and 1:1. Tags sit on the image. Below it: an Onest 500 title, a one-liner and the client name. Hover scales the image to 106% over 1s.
- **Spine:** a full-width band in the client colour. It grows on hover and slides in a thumbnail.
- **Service panel:** Night Panel ground, 28px radius, image on the left and copy on the right.

### Inputs / Fields
- **Style:** underline only (1.5px control-border) on the Night contact chapter, with labels above. No placeholders.
- **Focus:** the underline turns Daairah Red at 3px.
- **Error:** the underline turns dashed, and a plain sentence explains the fix.

### Navigation
- A fixed bar: logo, Work / Services / Studio, the red "Start a project" pill and the menu button. The logo is an inline SVG whose wordmark uses currentColor, so it follows the chapter tone; the dot keeps its colours. 46px tall on desktop, 36px on mobile. After 40px of scroll the bar takes a solid ground.
- The menu opens as a circle growing from the menu button: big Onest links on Graphite, plus the latest work as cards.

### Ring (signature)
- A Daairah Red stroke, 1.4–2.5px. It is the loader (draws with load progress), the cursor (36px, grows to 96px with View / Play / Drag), the services progress ring and the hero reel frame, with disciplines orbiting along a text path.

### Motion
- GSAP + ScrollTrigger with Lenis smooth scroll (lerp 0.1). Animate only transform, opacity and clip-path.
- Easing is exponential out: power3/power4, or cubic-bezier(.2, .8, .2, 1).
- The full table of moves is in the artifact's README.
- Under reduced motion: no smooth scroll, no pinning and no scrubbing, and everything is visible in its final state.

## 6. Do's and Don'ts

### Do:
- **Do** change chapter colour to separate sections.
- **Do** frame each project in its client's colour, and name the client and the result.
- **Do** keep one primary red pill per view.
- **Do** give every control a 44px target and a visible focus ring.
- **Do** use only real testimonials and confirmed numbers.

### Don't:
- **Don't** fall back on the "generic Elementor agency template", "corporate / consultancy" polish or "minimal to the point of empty".
- **Don't** copy Buzz's solid orange dot, white page or tilted 3D plane, or Collins' typefaces.
- **Don't** use red on headings, borders or text under 17px.
- **Don't** fill a section, footer or large panel with red; red is for actions and highlights.
- **Don't** use translucent white on red; it falls below 4.5:1.
- **Don't** use drop shadows, gradient text, glassmorphism, side-stripe borders or hero-metric rows.
- **Don't** put tracked uppercase eyebrows or 01 / 02 / 03 markers above sections.
- **Don't** use auto-advancing carousels, or motion with no reduced-motion fallback.
