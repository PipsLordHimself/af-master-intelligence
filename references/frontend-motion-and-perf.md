# Frontend Motion & Performance — Easing, Duration, Budgets, Reduced Motion

**Read after `frontend-excellence.md` and `frontend-design-language.md`.**

---

## Easing & Duration Table

### Interactive Motion (ux-principles — 150–300ms)

| Context | Duration | Easing | Notes |
|---------|----------|--------|-------|
| Hover / press feedback | 100–150ms | `cubic-bezier(.16, 1, .3, 1)` (ease-out) | Instant feedback; no perceptible lag |
| Standard UI transitions (modals, drawers, tabs) | 150–300ms | In: `cubic-bezier(.16, 1, .3, 1)`<br>Out: `cubic-bezier(.7, 0, .84, 0)` | Exit faster than entry |
| Large panels / full-screen | up to 400ms | `cubic-bezier(.65, 0, .35, 1)` (ease-in-out) | Complex layout shifts |
| Toasts / notifications | 150–200ms in / 100ms out | ease-out / ease-in | Non-blocking |

### One-Time Marketing / Hero Moments (text-animations — 500–800ms)

| Context | Duration | Easing | Notes |
|---------|----------|--------|-------|
| Hero headline reveal | 500–800ms | `cubic-bezier(.16, 1, .3, 1)` | Once per session; `IntersectionObserver` trigger |
| Odometer / counter | 800–1200ms | `cubic-bezier(.16, 1, .3, 1)` | Staggered per digit |
| Mask rise / word stagger | 600–1000ms | `cubic-bezier(.16, 1, .3, 1)` | Stagger 50–100ms per word |
| Strike-and-replace | 400–600ms | `cubic-bezier(.16, 1, .3, 1)` | Before/after comparison |

**Rule:** `text-animations` (500–800ms+) licensed **only** for one-time marketing/hero moments. Everything interactive obeys `ux-principles` (150–300ms). Frequency of use governs all: the 50×-a-day interaction gets the fast, quiet version.

### Exits vs Entries
- **Exit duration = ⅓–½ of entry duration**
- Exit easing: `cubic-bezier(.7, 0, .84, 0)` (ease-in)
- Never match entry duration — exits must feel faster

---

## Easing Functions (CSS)

```css
/* Interactive — ease-out */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);

/* Exit — ease-in */
--ease-in: cubic-bezier(0.7, 0, 0.84, 0);

/* Standard in-out */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

/* Spring (for Motion/GSAP) */
--spring-stiff: 170;
--spring-damping: 26;
```

**Banned as amateur:**
- `linear` on anything but spinners/progress bars
- Default `ease` (too mushy)
- Transform-wobble keyframes (`translateX(-10px) → 10px → 0`)
- Animating `top/left/height/margin` (layout thrash — use `transform`)
- Animations that restart from zero when reversed (must retarget from current value)
- Uninterruptible tweens on user-reversible elements

---

## Reduced Motion Patterns

### Prefers-Reduced-Motion Fallback (Required for Every Animation)

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Motion Component Pattern (React/Motion Example)

```tsx
import { motion, useReducedMotion } from 'motion/react';

function Card({ children }) {
  const prefersReduced = useReducedMotion();
  
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.2,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ willChange: 'opacity, transform' }}
    >
      {children}
    </motion.div>
  );
}
```

### Reduced Motion Checklist (Every Animation)
- [ ] `prefers-reduced-motion: reduce` → crossfade (0.01ms) or instant
- [ ] No layout shift on reduced motion
- [ ] Scroll animations disabled (use `IntersectionObserver` with `rootMargin`)
- [ ] Parallax disabled
- [ ] Auto-playing video/animation paused
- [ ] Carousels/auto-advance paused

---

## Heaviness Policy — Restraint is the Flex

| Tier | Budget | Examples |
|------|--------|----------|
| **Feather** (default) | < 50ms | Hover, press, toggle, tooltip |
| **Light** | 50–150ms | Modal open, drawer, toast, tab switch |
| **Standard** | 150–300ms | Modal, drawer, panel, tab, dropdown |
| **Heavy** (rare) | 300–500ms | Full-screen, onboarding, first success |
| **Choreographed** (one-time) | 500–800ms | Hero entrance, scroll story, 3D hero |

**Rule:** Heavy, choreographed motion reserved for:
- First-load hero
- Onboarding flow
- First success celebration
- Rare milestones

Everything the user triggers repeatedly (50×/day) is **fast and nearly invisible**.

**One exaggerated moment per view** (peak-end rule). If everything pops, nothing does.

---

## Performance Budgets (Hard Gates)

| Metric | Target | Tool |
|--------|--------|------|
| **LCP** | ≤ 2.5s (mobile, mid-range) | Lighthouse |
| **CLS** | ≤ 0.1 | Lighthouse |
| **INP** | ≤ 200ms | Lighthouse |
| **FCP** | ≤ 1.8s | Lighthouse |
| **TTFB** | ≤ 800ms | Lighthouse |
| **JS Bundle (gz)** | ≤ 100kb (initial) | webpack-bundle-analyzer |
| **CSS (gz)** | ≤ 20kb (critical) | DevTools |
| **DPR Cap** | ≤ 2x | `@media (min-resolution: 2dppx)` |
| **Off-screen render loops** | Paused | IntersectionObserver |

### Image Optimisation
- `srcset`/`sizes` on all images
- WebP/AVIF with JPEG fallback
- Correct sizing (no 2000px images in 400px slots)
- Lazy-load below fold (`loading="lazy"`)
- `srcset` widths: 320, 640, 768, 1024, 1440, 1920w
- Blur placeholder (`blurhash` or tiny base64)

### Code Splitting
- Route-level splitting (lazy routes)
- Component-level for heavy features (3D, charts, editors)
- Dynamic `import()` for non-critical features

### Fonts
- `font-display: swap`
- Subset fonts (Latin + needed subsets)
- Preload critical fonts (`<link rel="preload" as="font" crossorigin>`)
- WOFF2 only; variable fonts where possible

### CSS
- Critical CSS inlined
- Non-critical CSS lazy-loaded (`media="print" onload="this.media='all'"`)
- Container queries over media queries where possible
- Logical properties (`inline-start` vs `left`)

---

## Scroll-Hijacking Cautions (Hard Rules)

**Never break:**
- Browser find-in-page (`Ctrl+F`)
- Anchor links (`#section`)
- Keyboard scrolling (Space, Page Up/Down, Arrow keys)
- Browser scrollbar
- Touch scrolling momentum (iOS rubber-band)
- Pull-to-refresh (mobile)

**If you must scroll-drive animation:**
- Use `IntersectionObserver` with `rootMargin` for trigger
- GSAP ScrollTrigger with `scrub: true` — never `scrub: 0.5` on long pages
- Pin only when necessary; unpin cleanly
- Provide "Skip animation" anchor link
- Test: `Ctrl+F` → type → result must scroll into view instantly

---

## Motion Component API (Minimal Surface)

```tsx
// Motion wrapper — use this, not raw motion.div
import { motion, HTMLMotionProps } from 'motion/react';

interface MotionBoxProps extends HTMLMotionProps<'div'> {
  /** 'feather' | 'light' | 'standard' | 'heavy' */
  weight?: 'feather' | 'light' | 'standard' | 'heavy';
  /** Enter from direction */
  enterFrom?: 'top' | 'bottom' | 'left' | 'right' | 'scale' | 'opacity';
  /** Exit to direction */
  exitTo?: 'top' | 'bottom' | 'left' | 'right' | 'scale' | 'opacity';
}

export function MotionBox({
  weight = 'standard',
  enterFrom = 'opacity',
  exitTo = 'opacity',
  className,
  children,
  ...props
}: MotionBoxProps) {
  const prefersReduced = useReducedMotion();
  const duration = prefersReduced ? 0.01 : DURATIONS[weight];
  
  const variants = {
    initial: { opacity: 0, ...TRANSFORMS[enterFrom] },
    animate: { opacity: 1, ...TRANSFORMS.none },
    exit: { opacity: 0, ...TRANSFORMS[exitTo] },
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration, ease: EASE_OUT }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

const DURATIONS = { feather: 0.08, light: 0.12, standard: 0.2, heavy: 0.35 };
const TRANSFORMS = {
  opacity: { opacity: 0 },
  top: { y: -20 },
  bottom: { y: 20 },
  left: { x: -20 },
  right: { x: 20 },
  scale: { scale: 0.95 },
  none: { opacity: 1 },
};
const EASE_OUT = [0.16, 1, 0.3, 1];
```

---

## Performance Verification Checklist

Run before every deploy:

```bash
# 1. Lighthouse CI (mobile)
npx lhci autorun --collect.numberOfRuns=3

# 2. Bundle analysis
npx webpack-bundle-analyzer dist/stats.json

# 3. Playwright screenshots at device matrix
node scripts/screenshot.mjs https://your-deploy-url

# 4. Contrast check
node scripts/contrast.mjs palette.json

# 5. Link check
node scripts/check-links.mjs

# 6. Install verification
node scripts/verify-install.mjs
```

**Hard gates (CI must pass):**
- LCP ≤ 2.5s (mobile)
- CLS ≤ 0.1
- INP ≤ 200ms
- All contrast pairs ≥ 4.5:1 (body) / 3:1 (large/UI)
- No console errors in Playwright run
- No broken links
- Install verification passes

---

## Device Matrix for Playwright

```js
const devices = [
  { name: 'phone-small', viewport: { width: 360, height: 640 } },
  { name: 'phone-modern', viewport: { width: 390, height: 844 } },
  { name: 'tablet', viewport: { width: 768, height: 1024 } },
  { name: 'laptop', viewport: { width: 1280, height: 800 } },
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
];

// Also test:
{ name: 'phone-touch', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
{ name: 'reduced-motion', viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' },
```

**Capture screenshots at all sizes. Read them. Fix anything clipped, overlapping, or unreadable.**

---

## Last Verified
**Date:** 2026-12-18  
**Next Review:** Before next motion/performance task