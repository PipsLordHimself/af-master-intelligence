# Frontend Excellence — Mandatory Entry Point

**Read this file before writing any frontend, UI, animation, or 3D code.**

---

## Mandatory Order of Work

1. **Ask the palette questions** (see `references/frontend-design-language.md` §Palette Intake). If the user is unavailable, choose sensible defaults, state them at the top of your work log, and continue.
2. **Write the one-sentence aesthetic direction** — what the page should *feel* like.
3. **Choose the smallest stack** — CSS-first, then Motion, then GSAP, then Three.js/Rive only when the payoff is real.
4. **Build** — mobile-first, semantic HTML, keyboard-complete, reduced-motion fallback.
5. **Verify in a real browser** at phone (360×640 / 390×844) and desktop (1280×800 / 1440×900) widths. Both light and dark. Both reduced-motion on and off.
6. **Run the finish gate** (see below). Nothing ships until it passes.

---

### If Building a 3D Configurator / Interactive Showcase

Read `references/frontend-3d-configurator.md` for BAYLINE-style patterns:
dual-viewport presentation, interactive product configurator, telemetry/motion views,
editorial typography, core tech stack, build workflow, and coding-agent blueprint.

---

## Rejection List for Generic Output

**Auto-reject any deliverable that contains:**

- Purple-to-blue gradient hero with centred headline + three feature cards
- Default font with no hierarchy (Inter with no pairing)
- Emoji as identity / emoji as UI icons
- Every section the same card layout
- Fade-up on every element (scroll AOS-style)
- Placeholder copy ("Lorem ipsum", "Your title here", "Add your content")
- Colours not in the agreed palette
- Decorative glass/blur blobs with no purpose
- "Seamless", "unlock", "elevate", "revolutionize", "delve", "tapestry", "robust"
- Centred hero over three feature cards
- Identical card grids with no visual hierarchy
- Default purple/blue gradients
- Stock AI words: "delve", "unlock", "elevate", "revolutionize", "look no further", "seamless" (unless describing an actual seam)

---

## Finish Gate (Run Before Delivering)

Before marking any frontend work complete, confirm every item:

### Layout & Composition
- [ ] One dominant visual idea per screen
- [ ] Type as the graphic (display face leads, body face supports)
- [ ] Depth by overlap, blur, and layering — not drop shadows
- [ ] Constrained colour with one sparing accent (60/30/10)
- [ ] Real imagery or 3D instead of stock icons
- [ ] Micro-detail: tiny uppercase labels, numeric counters

### Motion
- [ ] One signature moment per view (peak-end rule)
- [ ] Everything else fast and nearly invisible (100–300ms)
- [ ] Exits faster than entries (exit = ⅓–½ entry duration)
- [ ] Everything interruptible (retarget from current value, never restart)
- [ ] `prefers-reduced-motion` fallback (crossfade or nothing)
- [ ] Direct manipulation stays 1:1 under pointer; springs only after release

### Visual Polish
- [ ] Real photography or licensed stand-in imagery (no stock illustrations)
- [ ] Shader effects and scenes **only** on tech/gaming/software pages
- [ ] Quiet micro-interactions (hover/focus subtle and purposeful)
- [ ] Plain copy in a voice of its own — no generic AI phrasing
- [ ] Micro-detail: tiny uppercase labels, numeric counters, tight tracking

### Technical
- [ ] Viewport meta present. Fluid units; no horizontal scroll at any width 320px+
- [ ] `dvh`/`svh` for full-height sections; respect `env(safe-area-inset-*)`
- [ ] Touch targets ≥ 44×44 px; hover-only interactions have touch/keyboard equivalent
- [ ] Input types and `autocomplete`/`inputmode` set correctly
- [ ] Images responsive (`srcset`/`sizes`), correctly sized, lazy-loaded below fold, with `alt`
- [ ] Heavy effects (WebGL, canvas, particles) degrade to static fallback on low-power / `prefers-reduced-motion`
- [ ] Works on slow networks; visible offline/failed state
- [ ] Keyboard navigable with visible focus; landmarks and headings correct
- [ ] Light and dark themes both pass WCAG AA contrast
- [ ] No secrets in client code; server-side auth where applicable

### Verification Evidence
- [ ] Screenshots captured at 360×640, 390×844, 768×1024, 1280×800, 1440×900
- [ ] Both light/dark, both reduced-motion on/off
- [ ] Real-device spot check (not emulator alone)
- [ ] Lighthouse mobile: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms
- [ ] axe automated accessibility + keyboard-only pass

---

## Stack Recipes (At Most 3–4 Libraries Per Page)

| Pattern | Stack | Max Libraries |
|---------|-------|---------------|
| Scroll story | GSAP + ScrollTrigger + Lenis | 3 |
| Hero 3D | Three.js + React Three Fiber + drei | 3 |
| Shader backdrop | Three.js + custom GLSL | 2 |
| App UI | shadcn/ui + Motion | 2 |
| Interactive icon | Rive / Lottie | 1 |
| Generative art | p5.js / OGL | 2 |
| Full 3D scene | Three.js + React Three Fiber + GSAP + drei | 4 |

**Rule:** At most 3–4 libraries per page. One animation engine per element.

---

## Palette Protocol (Before Any Visual Work)

**Ask the user** for their colour palette or brand colours. One batch question with options.

If no palette given, **derive using the golden rule**:

- **Golden ratio 1.618** for proportioning: dominant ≈ 60–62%, secondary ≈ 30%, accent ≈ 8–10%
- **Golden angle 137.5°** for harmonious hue rotation
- Build on calibrated bases:
  - **Trust/professional** (fintech, payments): deep navy/charcoal base, desaturated cool secondary, single warm/electric accent
  - **Fresh/consumer** (SaaS, AI, developer tools): light neutral base, one saturated identity colour, one warm contrast accent

**Every palette ships with design tokens:**
```
--color-base, --color-surface, --color-surface-elevated
--color-text-primary, --color-text-secondary, --color-text-muted
--color-border, --color-semantic-success, --color-semantic-warning, --color-semantic-danger, --color-semantic-info
--color-accent, --color-accent-hover
```
Plus dark-theme equivalents.

**Contrast is a hard gate:** ≥ 4.5:1 body text, ≥ 3:1 large text/UI components — verified by `scripts/contrast.mjs`, not eyeballed.

**Restraint:** One hue family + one accent per surface. Two competing accents cancel each other out (Von Restorff). Neutrals do the heavy lifting; saturation is spent only where attention is earned.

Run `scripts/palette.mjs <brandHex> --harmony <type> --ratio <1.25|1.333>` to generate tokens. Do not hand-pick hex values.

---

## Typography Rules

- **One display face** (expressive, for headlines/hero)
- **One text face** (quiet sans, for body/UI)
- **Optional mono** (metadata, code, numeric counters)
- **Type scale** from `scripts/palette.mjs` — Fibonacci/major-third steps
- Line length ≤ 75ch; line height 1.5–1.7 for body
- Display face chosen for brand attributes; text face for readability

---

## Imagery Rules

- Real photographs (Unsplash, Pexels, Wikimedia Commons, official brand kits) — **download locally, verify license, record in ASSETS.md**
- Real product UI screenshots over mockups
- Licensed stand-in photographs when client has none
- Product renders **only** when brief asks for 3D
- Never hotlink; never grab from random blogs
- Icons: one coherent family, one stroke weight — never mixed clip-art
- Illustrations follow the palette, not random multi-colour defaults

---

## Motion Law (Interactive vs Marketing)

| Context | Duration | Easing |
|---------|----------|--------|
| Hover / press feedback | 100–150ms | ease-out `cubic-bezier(.16,1,.3,1)` |
| Standard UI transitions | 150–300ms | ease-out in; ease-in `cubic-bezier(.7,0,.84,0)` out |
| Large panels / full-screen | up to 400ms | ease-in-out `cubic-bezier(.65,0,.35,1)` |
| One-time marketing/hero (`text-animations`) | 500–800ms | ease-out |
| Exits vs entries | exit = ⅓–½ entry | ease-in |

**Rule:** `text-animations` (500–800ms) licensed **only** for one-time marketing/hero moments. Everything interactive obeys `ux-principles` (150–300ms). Frequency of use governs all: the 50×-a-day interaction gets the fast, quiet version.

**Heaviness policy:** Heavy, choreographed motion reserved for: first-load hero, onboarding, first success, rare celebrations. Everything the user triggers repeatedly is fast and nearly invisible.

---

## Device Gate (Phase 5.1)

Before shipping, verify at these breakpoints:

| Device | Viewport | Orientation |
|--------|----------|-------------|
| Phone small | 360 × 640 | portrait |
| Phone modern | 390 × 844 | portrait |
| Tablet | 768 × 1024 | portrait/landscape |
| Laptop | 1280 × 800 | landscape |
| Desktop | 1440 × 900 | landscape |

**Also test:** one emulated touch device + one with `prefers-reduced-motion: reduce`.

**Capture screenshots at all sizes.** Read them. Fix anything clipped, overlapping, or unreadable. A passing script alone is not proof — look at the images.

---

## Verification Scripts (Run Before Commit)

| Script | Purpose | Exit Code |
|--------|---------|-----------|
| `node scripts/check-links.mjs` | All markdown links resolve | 0 = pass |
| `node scripts/contrast.mjs palette.json` | WCAG AA for all text/bg pairs | 0 = pass |
| `node scripts/palette.mjs <brandHex> --harmony <type> --ratio <1.25\|1.333>` | Emits CSS color and type-scale tokens | 0 = pass |
| `node scripts/screenshot.mjs <url>` | Playwright captures at device matrix | 0 = pass |
| `node scripts/verify-install.mjs` | Skill discoverable by agents | 0 = pass |

**A passing script alone is not proof.** Look at the screenshots. Read the contrast table. Fix anything clipped, overlapping, or unreadable.

---

## Library Freshness

Every library entry in Appendix A carries a **"last checked" date**. Before using any library:

1. Confirm current version: `npm view <pkg> version license`
2. Confirm against official docs
3. Update "last checked" date

APIs change. Never pin versions without confirming against official docs.

---

## Appendix A: Library Catalogue (20 Libraries)

*Source: reel by @kevin.snippet, "20 UI Libraries to create mind-blowing websites"*

### Animation & Motion
| Library | Purpose | When to Choose | When NOT to Choose | Install |
|---------|---------|----------------|-------------------|---------|
| **GSAP** | Pro animation, scroll-driven, complex timelines | Complex sequences, scroll-driven, morphing, FLIP | Simple hover/toggle; bundle size sensitive | `npm i gsap` |
| **Motion (Framer Motion)** | React declarative animation, layout animation | React apps, layout transitions, shared element | Non-React; need GSAP-level control | `npm i motion` |
| **Anime.js** | Lightweight timeline, staggered animations | Lightweight alternative to GSAP; staggered | Complex scroll-driven; need ScrollTrigger | `npm i animejs` |
| **Lenis** | Smooth scroll, drives GSAP ticker | Smooth scroll + GSAP ScrollTrigger | Standalone smooth scroll (use native) | `npm i @studio-freight/lenis` |
| **Theatre.js** | Visual timeline editor, Three.js scenes | Choreographed 3D, keyframe editor | Simple UI animation | `npm i @theatre/core @theatre/r3f` |
| **Lottie Files** | After Effects → JSON/dotLottie | AE animations, designer handoff | Interactive/state-driven animation | `npm i lottie-web` or `lottie-react` |
| **Rive** | Interactive vector animation, state machines | Interactive icons, game UI, state machines | Simple looped animation | `npm i @rive-app/canvas` or `rive-react` |

### 3D & Graphics
| Library | Purpose | When to Choose | When NOT to Choose | Install |
|---------|---------|----------------|-------------------|---------|
| **Three.js** | Full 3D engine | Custom 3D, shaders, post-processing | Simple 3D (use R3F) | `npm i three` |
| **React Three Fiber + drei** | React renderer for Three.js | React apps, declarative 3D | Non-React; minimal 3D | `npm i @react-three/fiber @react-three/drei` |
| **Babylon.js** | Full 3D engine, physics, PBR | Games, complex 3D apps, physics | Lightweight needs | `npm i @babylonjs/core` |
| **OGL** | Minimal WebGL library | Tiny bundle, custom shaders | Need helpers (drei) | `npm i ogl` |
| **WebGL (raw)** | Low-level browser API | Maximum control, tiny size | Productivity needed | Native |
| **Shaders (GLSL)** | Vertex/fragment programs | Custom visual effects, post-processing | Can use existing shader lib | Inline / `.glsl` files |
| **Spline** | Visual 3D tool, embeddable scenes | Designer-driven 3D, no code | Programmatic control needed | Embed via `<spline-viewer>` |
| **Pixi JS** | 2D WebGL renderer | 2D games, particle systems, high-perf 2D | 3D needed | `npm i pixi.js` |
| **p5.js** | Creative coding, sketches | Generative art, quick prototypes | Production UI | `npm i p5` |

### Component Libraries
| Library | Purpose | When to Choose | When NOT to Choose | Install |
|---------|---------|----------------|-------------------|---------|
| **shadcn/ui** | Accessible base components you own | App UI, forms, dashboards, need ownership | Need opinionated design system | `npx shadcn-ui@latest add button` |
| **Aceternity UI** | Animated landing-page blocks | Marketing pages, hero sections | App UI, dashboards | `npm i @aceternity/ui` |
| **Magic UI** | Animated components for design engineers | Portfolio, marketing, delight moments | Standard app UI | `npm i magic-ui` |
| **React Bits** | Animated React components/backgrounds | Delight moments, backgrounds | Standard components | `npm i react-bits` |

---

## Stack Recipes (Verified Combinations)

| Recipe | Stack | Max Libs | Use Case |
|--------|-------|----------|----------|
| Scroll story | GSAP + ScrollTrigger + Lenis | 3 | Long-form, scrollytelling |
| Hero 3D | Three.js + R3F + drei | 3 | Product hero, 3D showcase |
| Shader backdrop | Three.js + custom GLSL | 2 | Hero backdrop, generative bg |
| App UI | shadcn/ui + Motion | 2 | Dashboards, apps, forms |
| Interactive icon | Rive / Lottie | 1 | Stateful icons, micro-delight |
| Generative art | p5.js / OGL | 2 | Hero art, backgrounds |
| Full 3D scene | Three.js + R3F + GSAP + drei | 4 | Immersive 3D experience |

**Rule:** ≤ 3–4 libraries per page. One animation engine per element.

---

## Freshness Tracker (Update Before Use)

| Library | Last Checked | Version | Notes |
|---------|--------------|---------|-------|
| GSAP | 2026-12-15 | 3.12.x | |
| Motion | 2026-12-15 | 11.x | Formerly Framer Motion |
| Anime.js | 2026-12-15 | 3.2.x | |
| Lenis | 2026-12-15 | 1.1.x | |
| Theatre.js | 2026-12-15 | 0.7.x | |
| Lottie | 2026-12-15 | 5.12.x | |
| Rive | 2026-12-15 | 0.13.x | |
| Three.js | 2026-12-15 | r160+ | |
| R3F + drei | 2026-12-15 | 8.x / 9.x | |
| Babylon.js | 2026-12-15 | 7.x | |
| OGL | 2026-12-15 | 1.x | |
| Spline | 2026-12-15 | — | Embed only |
| PixiJS | 2026-12-15 | 8.x | |
| p5.js | 2026-12-15 | 1.9.x | |
| shadcn/ui | 2026-12-15 | Latest | |
| Aceternity UI | 2026-12-15 | Latest | |
| Magic UI | 2026-12-15 | Latest | |
| React Bits | 2026-12-15 | Latest | |

**Rule:** Confirm every API and version against official docs before use. Update "Last Checked" after confirming.

---

## Last Verified
**Date:** 2026-12-18  
**Next Review:** Before next design task