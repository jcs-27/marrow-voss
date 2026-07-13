# Progress — Marrow & Voss Construction

## Stack
- Vite + React 18
- react-router-dom v6 (client-side routing, no data-router loaders used)
- Plain CSS with a token system (`src/styles/tokens.css`) — no CSS framework

## File structure
```
marrow-voss/
├── index.html                     # Google Fonts preconnect + root mount
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                   # BrowserRouter mount
    ├── App.jsx                    # <Routes> config (all routes wrapped in Layout)
    ├── styles/
    │   └── tokens.css             # design tokens: color, type, .btn, .eyebrow, .benchmark mark
    ├── hooks/
    │   ├── Reveal.jsx              # IntersectionObserver scroll-reveal wrapper
    │   └── useCountUp.js           # count-up animation for stat numbers
    ├── components/
    │   ├── Layout.jsx             # sticky nav + footer + <RouteTransition/>
    │   ├── layout.css
    │   ├── RouteTransition.jsx    # fade/lift page-transition wrapper (no library)
    │   ├── BlueprintBackdrop.jsx  # animated drafting-grid SVG behind the hero
    │   ├── ProjectCard.jsx        # case-study card: real photo, hover tilt, scroll reveal
    │   └── project-card.css
    ├── data/                      # all content lives here — no hardcoded copy in components
    │   ├── capabilities.json      # 4 services
    │   ├── projects.json          # 6 case studies (sector, sqft, timeline, delivery, outcome)
    │   ├── leadership.json        # 4 executives
    │   └── company.json           # stats, certifications, offices
    └── pages/
        ├── pages.css              # shared page-level styles (hero, sections, form, etc.)
        ├── Home.jsx
        ├── Capabilities.jsx
        ├── CaseStudies.jsx        # sector filter (All / Healthcare / Industrial / Retail / Education / Civic / Corporate)
        ├── About.jsx              # milestones timeline + leadership grid
        ├── Contact.jsx            # bid/RFP form with client-side validation
        └── NotFound.jsx
```

## Design system
- **Palette**: Ink `#12181F` (near-black navy-charcoal), Fieldstone `#EAE7DF` (cool bone
  background), Steel `#5B6570` (secondary text/rules), Brass `#9C7A3C` (restrained accent —
  used only for eyebrows, active states, and hover), Signal `#7A2E2E` (form errors only).
- **Type**: Source Serif 4 (headings — institutional, not decorative), IBM Plex Sans (body/UI),
  IBM Plex Mono (eyebrows, nav links, specs, form labels — reads like a spec sheet/survey stamp).
- **Signature element**: the "benchmark" mark — a small circle-with-cross-tick glyph modeled on
  a surveyor's elevation datum symbol from architectural drawing sets. Appears in the nav logo,
  every eyebrow label, and the footer — the one recurring motif tying the site to the
  construction/survey vocabulary rather than a generic icon set.
- **Layout**: strict container (1240px max), hairline rules instead of shadows/border-radius,
  large whitespace between sections, numbered capability list on the Capabilities page.

## Routing
| Path | Page | Notes |
|---|---|---|
| `/` | Home | Hero, stats bar, capabilities teaser, 3 featured case studies, cert band |
| `/capabilities` | Capabilities | Full detail for all 4 services |
| `/case-studies` | Case Studies | 6 `ProjectCard`s, filterable by sector |
| `/about` | About | Founding milestones timeline + leadership grid (4 execs) |
| `/contact` | Contact | Multi-field bid/RFP form with validation + success state |
| `*` | NotFound | 404 fallback |

## Component map
- `Layout` — sticky nav (shrinks/gains border on scroll via `scroll` listener), mobile hamburger
  menu, footer with offices/licensing/contact columns. Wraps `<Outlet/>` via `RouteTransition`.
- `RouteTransition` — on `location.pathname` change: 180ms lift-out of the old page, swap,
  220ms fade/settle-in of the new page. Pure CSS keyframes + a timeout, no animation library.
  Respects `prefers-reduced-motion` (durations collapse to ~0 in `tokens.css`).
- `ProjectCard` — receives a single `project` object; used by `CaseStudies.jsx` inside a
  `.map()` over the filtered list.

## Completed
- [x] Vite + React Router scaffold, verified with a production build (`npm run build` passes)
- [x] Global Layout (sticky nav, mobile menu, footer)
- [x] All 5 pages + 404
- [x] Content-as-data: capabilities, projects, leadership, company stats all in `src/data/*.json`
- [x] Case Studies sector filter (client-side, no library)
- [x] Contact form: required-field + email-format + phone-format + min-length validation,
  inline error states, disabled-until-valid submit behavior, success confirmation panel
- [x] Page transitions (fade/lift, CSS-driven)
- [x] Responsive breakpoints at 960px and 600px for all grids, nav, and the contact layout
- [x] **Motion/imagery pass**: scroll-triggered reveal-on-scroll (`Reveal.jsx`) applied across
  Home, Capabilities, About; animated count-up for the stats bar; an animated drafting-grid
  SVG backdrop behind the hero (dashed survey lines + a slowly rotating benchmark compass,
  pure CSS keyframes); real placeholder photography via `picsum.photos` (deterministic seeds
  per project/leader ID) with a duotone/grayscale treatment on leadership portraits so
  temporary photos still read as intentional; a subtle mouse-tilt hover on `ProjectCard`.

## Remaining / roadmap
- [ ] Swap the `picsum.photos` placeholder images for real project/staff photography —
      the seeded URLs are just deterministic stand-ins so every reload shows the same
      image per project/person; drop in real photos at the same aspect ratios
      (project cards: 560×380, leader avatars: 320×400, home teaser: 480×300)
- [ ] Wire `Contact.jsx`'s `handleSubmit` to a real intake endpoint or email service
      (currently simulates success client-side only)
- [ ] Add an `sitemap.xml` / basic SEO meta tags per page (currently only global `<title>`/
      `<meta description>` in `index.html`)
- [ ] Consider a data-fetched CMS layer (Contentful/Sanity) if case studies need to be
      editable without a redeploy
- [ ] Add unit tests for `validate()` in `Contact.jsx` if this goes to production

## Known issues
- None blocking. `RouteTransition` remounts the page subtree on every navigation (by design,
  for the animation), so any page-level state won't persist across route changes — not an
  issue for this content-driven site, but worth knowing before adding stateful pages.
