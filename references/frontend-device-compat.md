# Frontend Device Compatibility — The Device Gate

**Read after `frontend-excellence.md`, `frontend-design-language.md`, `frontend-motion-and-perf.md`. This is the final gate before shipping.**

---

## The Device Gate (Phase 5.1 Checklist)

Every frontend deliverable must pass **every item** below before it ships. No exceptions.

---

## Layout & Viewport

- [ ] **Viewport meta present:** `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] **Fluid units:** Layout uses `rem`, `%`, `fr`, `clamp()`, `min()`, `max()` — **no fixed px widths** on containers
- [ ] **No horizontal scroll** at any width from 320px up (test at 320, 360, 375, 390, 768, 1024, 1280, 1440, 1920)
- [ ] **`dvh`/`svh` for full-height sections** — not `100vh` (breaks on mobile address bar)
- [ ] **`env(safe-area-inset-*)` respected** on notched devices (top, bottom, left, right)
- [ ] **No fixed positioning** that blocks content on small screens

---

## Touch & Interaction

- [ ] **Touch targets ≥ 44×44px** (WCAG 2.5.5) — buttons, links, form controls, icons
- [ ] **Hover-only interactions have touch/keyboard equivalent** — no `:hover`-only reveals
- [ ] **Input types set correctly:** `email`, `tel`, `url`, `number`, `search`, `date`
- [ ] **`autocomplete` / `inputmode` set correctly** — `inputmode="numeric"` for OTP, `autocomplete="one-time-code"` for 2FA
- [ ] **Forms usable with on-screen keyboard** — no fixed bottom bars covering inputs
- [ ] **Focus visible on all interactive elements** — never `outline: none` without visible alternative
- [ ] **Keyboard navigable** — Tab order logical, skip links present, focus trapping in modals

---

## Images & Media

- [ ] **Responsive images:** `srcset`/`sizes` on all `<img>`, `<picture>` with WebP/AVIF + JPEG fallback
- [ ] **Correct sizing** — no 2000px images in 400px slots; `srcset` widths: 320, 640, 768, 1024, 1440, 1920w
- [ ] **Lazy-loaded below fold:** `loading="lazy"` (not on hero/above-fold)
- [ ] **Alt text on every image** — descriptive, not "image" or filename
- [ ] **Video:** `preload="metadata"`, `playsinline`, poster image, mute for autoplay
- [ ] **Heavy media** (WebGL, canvas, particles) degrades to static fallback on low-power / `prefers-reduced-motion`

---

## Network & Offline

- [ ] **Slow network handling** — skeleton screens for full-page loads, spinner only after ~300ms
- [ ] **Offline/failed request state** visible — not blank screen, not spinner forever
- [ ] **Retry mechanism** for failed requests (exponential backoff, max 3 retries)
- [ ] **Cache strategy** — `Cache-Control` headers, service worker for offline (if PWA)
- [ ] **No loading spinners on fast connections** — delay spinner ~300ms

---

## Accessibility (WCAG 2.2 AA)

- [ ] **Contrast:** All text/bg pairs ≥ 4.5:1 (body), ≥ 3:1 (large text ≥ 24px / 18.5px bold, UI components)
- [ ] **Focus visible** on every interactive element — never `outline: none` without visible alternative
- [ ] **Landmarks & headings:** `<main>`, `<nav>`, `<aside>`, `<header>`, `<footer>`, `<section>` with `aria-labelledby` where needed
- [ ] **Heading hierarchy:** One `<h1>`, logical order (h1 → h2 → h3), no skipped levels
- [ ] **ARIA labels** on icon-only buttons, complex widgets
- [ ] **Form labels** — every `<input>` has associated `<label>` or `aria-label`
- [ ] **Error messages** announced (`aria-live="polite"`), associated with field (`aria-describedby`)
- [ ] **Reduced motion respected** — `prefers-reduced-motion: reduce` disables non-essential motion
- [ ] **Skip link** — "Skip to main content" as first focusable element
- [ ] **Language declared:** `<html lang="en">` (or appropriate)

---

## Light / Dark Themes

- [ ] Both themes pass contrast (WCAG AA)
- [ ] No hardcoded colors — all via CSS custom properties
- [ ] System preference respected (`prefers-color-scheme`)
- [ ] Manual toggle available (persisted in localStorage)
- [ ] No flash of wrong theme on load (inline script in `<head>`)

---

## Forms

- [ ] Native validation where possible (`required`, `type`, `pattern`, `min`/`max`)
- [ ] Errors on **blur**, not mid-typing
- [ ] Error messages: specific, actionable, linked to field (`aria-describedby`)
- [ ] Success confirmation for submissions
- [ ] Optimistic UI with undo for reversible actions (delete, archive, etc.)
- [ ] Disabled state during submission (prevent double-submit)

---

## Performance (Core Web Vitals)

| Metric | Target | Device |
|--------|--------|--------|
| LCP | ≤ 2.5s | Mobile (mid-range) |
| CLS | ≤ 0.1 | All |
| INP | ≤ 200ms | All |
| FCP | ≤ 1.8s | Mobile |
| TTFB | ≤ 800ms | All |

- [ ] Lighthouse mobile passes all thresholds
- [ ] Images optimised (WebP/AVIF, `srcset`, `sizes`, lazy below fold)
- [ ] Fonts: `font-display: swap`, subset, preload critical, WOFF2
- [ ] Critical CSS inlined, non-critical lazy-loaded
- [ ] Code splitting: route-level + component-level for heavy features
- [ ] No unused CSS/JS (tree-shaken, purged)

---

## Security

- [ ] **HTTPS enforced** in production (HSTS, `Secure` cookies)
- [ ] **CSP headers** configured (no `'unsafe-inline'`/`'unsafe-eval'` without documented removal plan)
- [ ] **CORS** properly configured (no `*` in production)
- [ ] **No secrets in client code** — API keys, tokens only server-side
- [ ] **Server-side authorization** — never trust client-set roles/IDs
- [ ] **Input validation** server-side (Zod, Valibot) — client validation is UX only
- [ ] **File uploads** validated server-side (size, magic bytes, re-encoded)
- [ ] **Rate limiting** on all API endpoints (stricter on expensive ops)
- [ ] **Secrets** in env vars / secret manager — never in repo

---

## Error & Offline States

- [ ] **404 page** — helpful, branded, search/link to home
- [ ] **500 page** — friendly, contact/support link, request ID for debugging
- [ ] **Offline page** — cached, shows last known state or "You're offline"
- [ ] **Failed requests** — toast/notification with retry button (not silent failure)
- [ ] **Empty states** — helpful illustration + action (not "No data")

---

## Browser Support Matrix

| Browser | Versions | Notes |
|---------|----------|-------|
| Chrome | Last 2 stable | Primary test target |
| Firefox | Last 2 stable | |
| Safari | Last 2 major | iOS/macOS |
| Edge | Last 2 stable | Chromium-based |

**Real-device testing required:**
- Android Chrome (real device)
- iOS Safari (real device)

**Emulator alone is never sufficient.** Real Android/iOS where available.

---

## Testing Checklist (Manual + Automated)

### Automated (CI)
- [ ] `npm run lint` / `npm run typecheck` — pass
- [ ] `npm run test` — unit/integration pass (≥ 80% coverage)
- [ ] `npm run test:e2e` — Playwright critical flows pass (Chromium, Firefox, WebKit)
- [ ] `npm run test:a11y` — axe-core passes
- [ ] `npm run lighthouse` — CI thresholds pass
- [ ] `npm run check-links` — no broken links
- [ ] `npm run contrast` — all pairs pass WCAG AA

### Manual (Per Deploy)
- [ ] Real Android device (Chrome) — click every control, submit every form
- [ ] Real iOS device (Safari) — click every control, submit every form
- [ ] Desktop Chrome/Firefox/Safari/Edge — keyboard-only navigation
- [ ] Reduced motion ON — verify all animations respect it
- [ ] Dark mode — all pages, all components
- [ ] Offline mode — disable network, verify states
- [ ] Slow 3G throttle — verify skeletons, progressive loading
- [ ] Zoom 200% — no horizontal overflow, text readable

---

## Content & Copy

- [ ] No placeholder text ("Lorem ipsum", "Your title here", "Add content")
- [ ] No generic AI phrasing ("delve", "unlock", "elevate", "revolutionize", "seamless", "tapestry", "robust")
- [ ] Real product names, real flows, real amounts (₦ with two decimals for NGN)
- [ ] Units correct (₦, %, px, rem, ms)
- [ ] Dates in user's locale (Intl.DateTimeFormat)
- [ ] Numbers formatted (Intl.NumberFormat)
- [ ] Currency in naira (₦) with two decimals for Nigerian context

---

## Security & Privacy

- [ ] No `console.log` in production build
- [ ] No debug logging of user data
- [ ] No `localStorage`/`sessionStorage` for sensitive data
- [ ] CSP `frame-ancestors 'none'` (prevent clickjacking)
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] Permissions-Policy configured (camera, mic, geolocation only where needed)
- [ ] Cookie `SameSite=Lax` (or `Strict` where cross-site entry not needed), `Secure`, `HttpOnly`

---

## Deployment

- [ ] Build passes on clean checkout (`git clone → npm ci → npm run build`)
- [ ] No `node_modules` / `.next` / `dist` / `.turbo` in repo (`.gitignore`)
- [ ] Environment variables documented (`.env.example`)
- [ ] Deploy preview works (Vercel/Netlify/Cloudflare preview URLs)
- [ ] Rollback plan documented (previous version tag)
- [ ] Monitoring/alerting configured (error rates, Core Web Vitals)

---

## Device Matrix (Test on These)

| Device | Viewport | User Agent | Notes |
|--------|----------|------------|-------|
| Phone small | 360×640 | Android Chrome | Low-end |
| Phone modern | 390×844 | iOS Safari / Android Chrome | Primary |
| Tablet | 768×1024 | iPad Safari / Android | Landscape + portrait |
| Laptop | 1280×800 | Chrome / Firefox | |
| Desktop | 1440×900 | Chrome / Firefox / Safari / Edge | |
| Desktop wide | 1920×1080 | Chrome | Wide layouts |

**Also test:**
- [ ] One emulated touch device (DevTools device toolbar)
- [ ] One with `prefers-reduced-motion: reduce`
- [ ] One with dark mode forced
- [ ] One at 200% zoom
- [ ] One offline (DevTools → Network → Offline)
- [ ] One slow 3G (DevTools → Network → Slow 3G)

---

## Quick Reference: "Ship / Don't Ship"

| Condition | Ship? |
|-----------|-------|
| Any broken link | **NO** |
| Any contrast pair < 4.5:1 (body) | **NO** |
| Any horizontal scroll at 320px | **NO** |
| Any touch target < 44×44px | **NO** |
| Any `:hover`-only interaction | **NO** |
| Any `outline: none` without visible focus | **NO** |
| Any hardcoded color not in palette | **NO** |
| Any placeholder copy shipped | **NO** |
| Any secret in client bundle | **NO** |
| LCP > 2.5s mobile | **NO** |
| CLS > 0.1 | **NO** |
| INP > 200ms | **NO** |
| All checks pass | **YES** |

---

## Quick Reference: File Checklist

Before committing any frontend change:

- [ ] `references/frontend-excellence.md` consulted
- [ ] `references/frontend-design-language.md` palette/tokens applied
- [ ] `references/frontend-motion-and-perf.md` motion budget respected
- [ ] `references/frontend-device-compat.md` all gates pass
- [ ] `scripts/palette.mjs` run, tokens committed
- [ ] `scripts/contrast.mjs` passes
- [ ] `scripts/check-links.mjs` passes
- [ ] `scripts/screenshot.mjs` run, images reviewed
- [ ] `scripts/verify-install.mjs` passes

---

## Last Verified
**Date:** 2026-12-18  
**Next Review:** Before next device-compat task