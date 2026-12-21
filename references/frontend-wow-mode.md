# 💨 Mode: Showcase-Grade Product Builds

**Trigger:** the user writes 💨, "make it 💨", "wow", or "showcase-grade" about a product, site, app or screen. Read this file in addition to `frontend-excellence.md`. It complements the existing frontend rules: it adds a showcase-level target and never replaces or lowers any gate.

**Source of this definition:** two screen-recorded showcase reels the user supplied (Dec 2026). It was derived from sampled frames only. No audio was reviewed, and exact easing and timing were not measured. If the user corrects the reading, the user wins; update this file.

---

## What the reference reels show

**Reel A, web design showcase (about 19 s).** Each site is shown in a floating device frame over a soft gradient, one site per beat:
- Brutalist oversized display type interlocked with a 3D figure (fashion/streetwear).
- A soft-gradient product page with one floating 3D product and tiny, precise UI around it.
- Inflated, giant 3D lettering over fashion imagery.
- A product (bottle) moving through a sky scene with parallax layers and an arch.
- A dark Apple-style product page: large centred statement, product rising from the bottom edge on scroll.

**Reel B, "Bayline" full build (about 92 s).** A seven-car showroom shown on desktop and mobile side by side:
- Real-time WebGL car models: drag to rotate, view presets (three-quarter / front / side / rear / top).
- A paint picker that recolours the model, and the room's colour field follows the selection.
- A huge model name or number sits behind the object (the "911", "M2"); the car overlaps it.
- Every car gets its own colour world (yellow, red, blue, lime) inside one consistent system.
- Interaction is the content: a 0 to 100 race, a wind-tunnel airflow view, an idle-to-redline tachometer driven by scroll, a night-shift sequence, a reflective wordmark.
- Real spec data with units in a side panel; tiny uppercase labels; a sound toggle (off by default).
- Mobile is re-composed, not shrunk: the object on top, controls as a bottom panel, spec list beneath.

---

## The 💨 bar (all must be true)

1. **One real hero object.** A 3D model, a hero photograph or a product render the user can touch (drag, rotate, scrub, switch). Not an icon, not a stock illustration.
2. **Type is architecture.** Oversized display type sits behind, around or through the object. The object overlaps the type. Type is the layout, not a caption.
3. **Each product or section is its own world.** Its own colour field and mood, built from the same token system. Selecting an item changes the whole stage, not just a label.
4. **Interaction is the proof.** A configurator, compare, race, scrub or reveal that demonstrates the product's one best quality. Decoration without a claim to prove is cut.
5. **Directed scroll.** Pinned or scrubbed sequences where scroll drives a camera, a gauge or a reveal. One signature moment per view. Everything else stays quiet and fast.
6. **Mobile is its own composition.** Same story, re-laid-out for thumbs: controls reachable in the lower half, specs in a sheet or stacked list, no hover-only behaviour. Design desktop and mobile in the same pass, never mobile last.
7. **Real detail.** Real specs, real units, real names, tiny uppercase labels, tabular numerals. No placeholder copy.
8. **Fast is the point.** 💨 means it should feel instant. 3D loads lazily behind a designed poster frame; the first screen is usable before any model arrives.

---

## Non-negotiables (💨 never overrides these)

- The palette intake and the golden-ratio palette protocol still run first.
- Rejection list in `frontend-excellence.md` still applies. 💨 is not purple-blue gradients, floating glass blobs, confetti particles, or effects with nothing to prove.
- Accessibility: a canvas gets an accessible name and a text alternative; every drag or scrub interaction has a keyboard and tap equivalent (buttons for view presets, arrow keys, sliders); visible focus; sound is off by default and has a toggle.
- `prefers-reduced-motion`: swap pinned/scrubbed sequences for static frames or simple crossfades; the configurator still works.
- Low-power and failure fallback: if WebGL is unavailable or the model fails, show the poster image with the same controls working on stills, and a visible, plain message.
- Both themes (or a deliberate single theme) pass WCAG AA; text over imagery or 3D is verified against the worst frame, not the best.
- Licensing: every model, photograph, font and sound is licensed, downloaded locally and recorded in `ASSETS.md`, with credit where the licence asks (the reference shows a "3D model by" credit). Never hotlink; never use a model whose licence you have not read.
- Performance gates from `frontend-excellence.md` stay: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms on mobile. Compress models and textures, lazy-load below the fold, cap pixel ratio on phones, and pause rendering when the canvas is off-screen.
- Exception to the "shader effects only on tech pages" and "renders only when the brief asks for 3D" rules: a 💨 request counts as asking for 3D.

---

## Working method

1. **Ask once, in one batch:** palette (or confirm the existing one), the hero object, and the one quality the product must prove. If the user is unavailable, choose, state the choice at the top of the work log, and continue.
2. **Plan the stage:** list the worlds (one per product/section), the one signature interaction, the scroll sequence and the mobile composition, before writing code.
3. **Pick the smallest stack that delivers it.** Default for 3D: Three.js + React Three Fiber + drei, with GSAP only if scroll scrubbing needs it. Use the recipes and the library freshness check in `frontend-excellence.md`. At most 3 to 4 libraries per page.
4. **Build desktop and mobile together,** with the poster and fallback states first, then the live 3D.
5. **Verify with evidence:** screenshots at 360×640, 390×844, 768×1024, 1280×800, 1440×900; both themes; reduced motion on and off; one real-device check if available; frame-rate and load observations stated as measured or as not measured. Look at the images.
6. **Offer a showcase capture** (desktop and mobile side by side, as in the reels) when the user wants to present the work.

## Honest reporting

State plainly what was and was not verified: whether the 3D ran in a real GPU browser or only a software renderer, whether frame rate was measured, which devices were tried. Never describe an unmeasured thing as smooth.
