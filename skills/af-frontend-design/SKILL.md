---
name: af-frontend-design
description: Frontend implementation and design systems ? layout, visual hierarchy, component structure, and clean static HTML/CSS for product surfaces. Not for deep UX research, brand strategy, backend work, or accessibility sign-off (pair with af-design-taste, af-ux-pro-max, and af-web-design-guidelines).
version: 2.0.2
module: af-frontend-design
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Frontend Design

Complementary module for AF Master Intelligence v2.0.0. Provides frontend design and UI/UX guidance for developer-tool, AI, SaaS, and product surfaces — design taste, layout principles, visual hierarchy, clean static HTML/CSS patterns, and editorial finish — without introducing a separate competing skill.

## Identity

AF Frontend Design exists to fill a gap in AF Master Intelligence: polished, human-centred frontend presentation for the tools and surfaces that AF Labs delivers. It is not a replacement for AF Master Intelligence, nor a standalone design operating system. It complements AF Core and the existing specialist modules by adding frontend design judgment where the core system is silent.

## Routing (when to load)

Load AF Frontend Design when the task involves:

- Designing or restyling a landing page, company site, product page, shop, cafe, hotel, studio, SaaS, AI, or developer-tool surface.
- Improving visual hierarchy, layout, typography, spacing, or "design taste" on an existing UI.
- Converting generic or templated-looking pages into distinctive, professional designs.
- Creating static HTML/CSS (or React, Next.js, Vue, Svelte, Astro, Tailwind) frontend code with a clear design system.
- Reviewing a page for "AI-made" or templated appearance and recommending a finish gate.

Do NOT load AF Frontend Design for:

- Backend architecture, security policy, or governance decisions (these belong to AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).

Always load AF Core first for any substantial task, then AF Frontend Design for the design-specific portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the page's purpose, audience, and the feeling it should convey. Distinguish content requirements from decorative requirements. Identify constraints: brand, device targets, performance budget, accessibility needs.

### Stage 2 — Investigate

Inspect existing pages, brand assets, and design references. Distinguish primary design decisions from unsupported styling habits. Check accessibility (contrast, touch targets, semantic HTML) before styling.

### Stage 3 — Plan

Create a proportionate design plan: one section per screen, a clear hero entrance, equal edges, a limited type scale, and a finish gate. Avoid introducing build systems, frameworks, or dependencies without a concrete reason.

### Stage 4 — Execute

Follow existing conventions. Use real photographs (or licensed stand-ins when the client has none) and real product UI; use shader effects and scenes only on tech/gaming/software pages; keep micro-interactions quiet; lead with plain copy in a distinctive voice. Keep secrets out of source and logs.

### Stage 5 — Verify

Run the finish gate: check equal edges, one section per screen, hero entrance, real imagery, quiet micro-interactions, and accessibility. Verify the page does not look generic or templated. Test on target devices.

### Stage 6 — Deliver

Provide the HTML/CSS (or framework component) in a usable form. Report what was designed, what passed the finish gate, what remains, and any assumptions.

### Stage 7 — Learn

Capture layout patterns that worked, accessibility issues found, and friction points for future design work.

## Module Architecture

### Core principles

1. **One system, one section per screen** — Each screen has a single clear purpose; sections do not compete.
2. **Equal edges** — Consistent padding/margins on left and right; breathing room is uniform.
3. **Hero entrance** — Every page opens with a clear, confident hero that states the purpose.
4. **Dealt moments** — One or two deliberate, memorable moments per page (not clutter).
5. **Shader effects and scenes only on tech/gaming/software** — Decorative effects are restrained to appropriate surfaces.
6. **Quiet micro-interactions** — Hover/focus states are subtle and purposeful.
7. **Plain copy in a voice of its own** — Writing leads the design; copy is specific, not generic.

## Frontend Design Finish Gate

Before delivering any frontend work, confirm:

- [] One clear section per screen
- [] Equal left/right edges with consistent spacing
- [] Hero entrance states the page purpose
- [] One or two dealt moments maximum
- [] Real photography or licensed stand-in imagery
- [] Shader effects only on tech/gaming/software pages
- [] Quiet, purposeful micro-interactions
- [] Plain, specific copy (no generic AI phrasing)
- [] Accessible contrast and touch targets
- [ ] Page does not look templated or AI-made

## Relationship to AF Master Intelligence

AF Frontend Design is a module under AF Master Intelligence v2.0.0. It defers to AF Core for governance, authorization, and trust classification. It does not grant itself new authority, override a higher tier, or convert a design recommendation into implementation authorization.

All AF Master Intelligence Prime Directives apply. Safety, accuracy, and integrity take precedence over visual polish.
