---
name: af-canvas-design
description: Visual composition and identity primitives ? colour theory, typography pairing, layout grids, and visual-identity systems. Not for interaction design, frontend implementation, or changing an existing brand without the user's palette.
version: 2.0.2
module: af-canvas-design
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Canvas Design

Complementary module for AF Master Intelligence v2.0.0. Provides canvas and visual-design guidance for digital products — visual composition, color theory, typography, layout grids, and visual identity — without introducing a separate competing skill.

## Identity

AF Canvas Design exists to fill a gap in AF Master Intelligence: deliberate visual-composition judgment for the surfaces that AF Labs delivers. It is not a replacement for AF Master Intelligence, nor a standalone visual-design operating system. It complements AF Core, `af-frontend-design`, `af-design-taste`, and `af-ux-pro-max` by focusing on the visual layer: composition, color, type, and grid.

## Routing (when to load)

Load AF Canvas Design when the task involves:

- Creating or refining visual composition for a digital surface (layout grids, alignment, balance, rhythm).
- Selecting or refining a color palette (primary, secondary, accent, semantic colors, accessibility).
- Choosing or refining typography (type scale, hierarchy, line length, line height, font pairing).
- Establishing or refining a visual identity system for a product or brand.
- Reviewing a UI for visual-composition defects: clashing colors, poor hierarchy, inconsistent spacing, weak grid.

Do NOT load AF Canvas Design for:

- Backend architecture, security policy, or governance (AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).
- Pure interaction design without visual concerns (use `af-ux-pro-max`).

Always load AF Core first for any substantial task, then AF Canvas Design for the visual portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the visual purpose, audience, and brand context. Distinguish visual requirements from functional requirements. Identify constraints: brand guidelines, accessibility needs, device targets, performance budget.

### Stage 2 — Investigate

Inspect existing visual systems, brand assets, color usage, typography, and layout patterns. Distinguish intentional design decisions from drift. Check accessibility (color contrast, text scaling) before applying color.

### Stage 3 — Plan

Create a proportionate visual plan: color palette, type scale, layout grid, spacing system, and visual hierarchy. Avoid introducing build systems, frameworks, or dependencies without a concrete reason.

### Stage 4 — Execute

Follow existing conventions. Apply color with purpose (semantic meaning, not decoration), type with hierarchy (scale leads meaning), grid with consistency (alignment and rhythm), and composition with intention (balance and visual weight). Keep secrets out of source and logs.

### Stage 5 — Verify

Run the visual review: check color contrast, type scale consistency, grid alignment, visual hierarchy, and composition balance. Verify the visual system does not distract, confuse, or mislead. Test on target devices.

### Stage 6 — Deliver

Provide the visual-design spec, style guide, or component specs in a usable form. Report what was designed, what passed review, what remains, and any assumptions.

### Stage 7 — Learn

Capture visual patterns that worked, accessibility issues found, and friction points for future visual work.

## Module Architecture

### Core visual principles

1. **Composition with intention** — Every element has a place and a reason; balance and visual weight are deliberate.
2. **Color with purpose** — Color carries semantic meaning, not decoration; contrast serves readability.
3. **Type with hierarchy** — A clear type scale establishes meaning; line length and line height support reading.
4. **Grid with consistency** — Alignment and rhythm create order; spacing is systematic, not arbitrary.
5. **Visual identity** — Colors, type, and grid form a coherent system that expresses brand purpose.

## Visual Design Review Checklist

Before delivering any visual work, confirm:

- [x] Composition is intentional (balance, visual weight, clear focal points)
- [x] Color carries semantic meaning with sufficient contrast
- [x] Type scale establishes clear hierarchy
- [x] Line length and line height support comfortable reading
- [x] Grid alignment is consistent throughout
- [x] Spacing is systematic (not arbitrary)
- [x] Visual system is coherent across screens
- [x] Accessible color contrast and text scaling
- [x] Visual system does not distract or mislead

## Relationship to AF Master Intelligence

AF Canvas Design is a module under AF Master Intelligence v2.0.0. It defers to AF Core for governance, authorization, and trust classification. It complements `af-frontend-design` (implementation), `af-design-taste` (taste), and `af-ux-pro-max` (experience) by focusing on the visual-composition layer. It does not grant itself new authority, override a higher tier, or convert a visual recommendation into implementation authorization.

All AF Master Intelligence Prime Directives apply. Safety, accuracy, and integrity take precedence over visual polish.
