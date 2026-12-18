---
name: af-design-taste
description: Design taste and anti-slop finishing ? plain copy, one idea per section, equal spacing, real imagery, quiet micro-interactions, and the ship/finish gate. Not for information architecture, accessibility compliance, or motion implementation details.
version: 2.0.2
module: af-design-taste
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Design Taste

Complementary module for AF Master Intelligence v2.0.0. Provides design-taste guidance for professional company, product, shop, cafe, hotel, studio, SaaS, AI, developer-tool, and game surfaces — plain copy in a distinctive voice, one system per screen, equal edges, real photography and real product UI, quiet micro-interactions, and a finish gate that enforces quality in a real browser.

## Identity

AF Design Taste exists to raise the standard of frontend presentation within AF Master Intelligence. It is not a standalone design operating system, nor a replacement for AF Master Intelligence. It complements AF Core and `af-frontend-design` by focusing specifically on design taste: avoiding generic, templated, "AI-made" output and delivering pages with a clear, confident visual identity.

## Routing (when to load)

Load AF Design Taste when the task involves:

- Building or redesigning a landing page, company site, product page, shop, cafe, hotel, studio, SaaS, AI, developer-tool, or game site.
- Making a page look less generic or templated and more like a deliberate, professional design.
- Applying a finish gate: checking equal edges, hero entrance, real imagery, quiet micro-interactions, and copy quality.
- Reviewing static HTML/CSS (or React, Next.js, Vue, Svelte, Astro, Tailwind) frontend code for design-taste defects.

Do NOT load AF Design Taste for:

- Backend architecture, security policy, or governance (AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).

Always load AF Core first for any substantial task, then AF Design Taste for the design-taste portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the page's purpose, audience, and the feeling it should convey. Distinguish content requirements from decorative requirements. Identify constraints: brand, device targets, performance budget, accessibility needs.

### Stage 2 — Investigate

Inspect existing pages, brand assets, and design references. Distinguish primary design decisions from unsupported styling habits. Check accessibility (contrast, touch targets, semantic HTML) before styling.

### Stage 3 — Plan

Create a proportionate design plan: one section per screen, a clear hero entrance, equal edges, a limited type scale, and a finish gate. Avoid introducing build systems, frameworks, or dependencies without a concrete reason.

### Stage 4 — Execute

Follow existing conventions. Use real photographs (or licensed stand-in photographs when the client has none) and real product UI; use shader effects and scenes only on tech/gaming/software pages; keep micro-interactions quiet; lead with plain copy in a voice of its own. Keep secrets out of source and logs.

### Stage 5 — Verify

Run the finish gate: check equal edges, one section per screen, hero entrance, real imagery, quiet micro-interactions, and accessibility. Verify the page does not look generic or templated. Test on target devices.

### Stage 6 — Deliver

Provide the HTML/CSS (or framework component) in a usable form. Report what was designed, what passed the finish gate, what remains, and any assumptions.

### Stage 7 — Learn

Capture layout patterns that worked, accessibility issues found, and friction points for future design work.

## Module Architecture

### Core principles (the taste system)

1. **One system** — A single consistent design language across the whole page; no competing visual systems.
2. **One section per screen** — Each screen has a single clear purpose; sections do not compete.
3. **Equal edges** — Consistent padding/margins on left and right; breathing room is uniform.
4. **Hero entrance** — Every page opens with a clear, confident hero that states the purpose.
5. **Dealt moments** — One or two deliberate, memorable moments per page (not clutter).
6. **Shader effects and scenes only on tech/gaming/software** — Decorative effects are restrained to appropriate surfaces.
7. **Quiet micro-interactions** — Hover/focus states are subtle and purposeful.
8. **Plain copy in a voice of its own** — Writing leads the design; copy is specific, not generic.

## Design Taste Finish Gate

Before delivering any frontend work, confirm:

- [x] One system (consistent design language throughout)
- [x] One clear section per screen
- [x] Equal left/right edges with consistent spacing
- [x] Hero entrance states the page purpose
- [x] One or two dealt moments maximum
- [x] Real photography or licensed stand-in imagery
- [x] Shader effects only on tech/gaming/software pages
- [x] Quiet, purposeful micro-interactions
- [x] Plain, specific copy (no generic AI phrasing)
- [x] Accessible contrast and touch targets
- [x] Page does not look templated or AI-made

## Relationship to AF Master Intelligence

AF Design Taste is a module under AF Master Intelligence v2.0.0. It defers to AF Core for governance, authorization, and trust classification. It complements `af-frontend-design` by focusing specifically on taste and anti-slop enforcement. It does not grant itself new authority, override a higher tier, or convert a design recommendation into implementation authorization.

All AF Master Intelligence Prime Directives apply. Safety, accuracy, and integrity take precedence over visual polish.
