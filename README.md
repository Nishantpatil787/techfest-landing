# Techfest 2026 — Landing Page Concept

An original, competition-quality landing page concept for **Techfest, IIT Bombay** —
Asia's largest science and technology festival. Built as a fresh visual identity
("premium futuristic editorial") rather than a copy of the existing techfest.org site.

**Concept:** *Where curiosity becomes creation.*

## Design direction

- **Palette** — charcoal background (`#0c0c0e`), off-white type (`#f4f2ec`), a bold
  orange/yellow duo (`#ff5a1f`, `#ffb703`) for energy, and a subtle cyan (`#5fe3f0`)
  reserved for secondary accents.
- **Type** — Space Grotesk for display headlines, Inter for body copy, and JetBrains
  Mono for eyebrows, indices and data — the monospace face nods to the "engineering
  blueprint" feel without leaning on generic neon/gaming tropes.
- **Signature element** — an animated SVG "circuit blueprint" hero background (drifting
  particles, pulsing nodes, flowing dashed connective lines) and an abstract 2D
  architectural-elevation illustration of the IIT Bombay campus in the "Built at IIT
  Bombay" section. Both are hand-built SVG/CSS — no 3D, no canvas, no WebGL.
- **Structure** — hairline rules, numbered sections and editorial grids throughout,
  echoing technical drawings and spec sheets rather than a typical marketing page.

## Sections

1. **Hero** — animated SVG blueprint background, staggered headline reveal, dual CTA.
2. **Intro** — "More than a festival" editorial split with the four Techfest pillars.
3. **Events** — six interactive category cards (AI & Robotics, Coding, Cybersecurity,
   Space & Science, Design & Innovation, Entrepreneurship).
4. **Stats** — four animated count-up statistics triggered on scroll.
5. **Why Techfest** — large numbered editorial blocks (Learn / Compete / Build / Connect).
6. **Experience** — an animated horizontal (vertical on mobile) timeline tracing the
   attendee journey: Discover → Learn → Compete → Create → Connect.
7. **Campus** — abstract 2D SVG illustration of IIT Bombay plus key facts.
8. **Final CTA** — closing call to action with two entry points.
9. **Footer** — sitemap and contact details.

## Interactions

- Smooth scrolling with a fixed top progress bar
- Reveal-on-scroll animations via `IntersectionObserver` (`useReveal` hook)
- Staggered typography and card reveals
- Animated scroll-triggered counters (`useCounter` hook)
- Hover states and a subtle magnetic pull on primary CTA buttons
- Responsive slide-down mobile menu with focus-safe `inert` handling
- Fully respects `prefers-reduced-motion`

## Tech stack

Plain **React + Vite**, no UI or animation libraries — every effect is built with
CSS transforms/transitions, inline SVG and the native `IntersectionObserver` API to
keep the bundle small and the runtime fast.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/
    Nav.jsx              site header + mobile menu
    ScrollProgress.jsx    fixed top progress bar
    Hero.jsx              hero section
    HeroBackground.jsx    animated SVG blueprint background
    Intro.jsx             "More than a festival" section
    Events.jsx            event category cards
    icons.jsx             inline SVG icon set for event cards
    Stats.jsx             stats section wrapper
    StatBlock.jsx         single animated counter
    WhyTechfest.jsx        numbered editorial reasons
    Experience.jsx         animated journey timeline
    Campus.jsx             IIT Bombay section
    CampusArt.jsx          abstract SVG campus illustration
    FinalCTA.jsx            closing call to action
    Footer.jsx              site footer
    Reveal.jsx               scroll-reveal wrapper
    Magnetic.jsx             magnetic CTA hover wrapper
  hooks/
    useReveal.js            IntersectionObserver reveal hook
    useCounter.js            scroll-triggered count-up hook
    useScrollProgress.js     scroll position / progress hook
  App.jsx
  main.jsx
  index.css                 design tokens + all styles
```

## Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`) throughout
- Visible keyboard focus rings on every interactive element
- Color choices checked for adequate contrast against the charcoal background
- No layout-shifting web fonts beyond a single Google Fonts request
- No 3D assets, Three.js or WebGL — every visual is CSS/SVG
- Zero UI/animation dependencies beyond React itself

---

*This is an independent design concept created for evaluation purposes and is not
affiliated with or endorsed by the official Techfest organization.*
