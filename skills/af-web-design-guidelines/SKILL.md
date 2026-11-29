---
name: af-web-design-guidelines
description: Web design guidelines that complement AF Master Intelligence — web-specific design standards, performance-conscious styling, responsive layouts, accessibility, and production-grade frontend guidance for the web platform.
version: 2.0.0
module: af-web-design-guidelines
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Web Design Guidelines

Complementary module for AF Master Intelligence v2.0.0. Provides web design guidelines for the web platform — web-specific design standards, performance-conscious styling, responsive layouts, accessibility, and production-grade frontend guidance — without introducing a separate competing skill.

## Identity

AF Web Design Guidelines exists to fill a gap in AF Master Intelligence: deliberate, production-grade guidance for designing on the web. It is not a replacement for AF Master Intelligence, nor a standalone web-design operating system. It complements AF Core, `af-frontend-design`, `af-design-taste`, `af-ux-pro-max`, and `af-canvas-design` by focusing on the web-specific layer: responsive design, performance, accessibility, and platform conventions.

## Routing (when to load)

Load AF Web Design Guidelines when the task involves:

- Designing for the web platform (responsive layouts, breakpoints, fluid typography).
- Applying web-specific design standards (progressive enhancement, graceful degradation, performance budgets).
- Ensuring web accessibility (WCAG, semantic HTML, ARIA, keyboard navigation, focus management).
- Creating production-grade frontend code for the web (optimized assets, lazy loading, Core Web Vitals).
- Reviewing a web UI for platform-conformance defects: non-responsive layouts, poor performance, accessibility barriers.

Do NOT load AF Web Design Guidelines for:

- Backend architecture, security policy, or governance (AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).
- Non-web surfaces (print, native mobile, desktop apps without web tech).

Always load AF Core first for any substantial task, then AF Web Design Guidelines for the web-specific portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the web page's purpose, audience, and device targets. Distinguish web requirements from native-app requirements. Identify constraints: performance budget, accessibility targets, browser support, network conditions.

### Stage 2 — Investigate

Inspect existing web pages, performance metrics, accessibility audits, and platform patterns. Distinguish intentional design decisions from technical debt. Check accessibility (WCAG, semantic HTML, keyboard navigation) before styling.

### Stage 3 — Plan

Create a proportionate web-design plan: responsive breakpoints, fluid typography, performance budget, accessibility targets, and platform-conformance checklist. Avoid introducing build systems, frameworks, or dependencies without a concrete reason.

### Stage 4 — Execute

Follow existing conventions. Design for the web: progressive enhancement (content works without JavaScript), responsive layouts (fluid grids, flexible images), performance-conscious styling (optimized assets, critical CSS), and accessibility-first markup (semantic HTML, ARIA, focus management). Keep secrets out of source and logs.

### Stage 5 — Verify

Run the web-design review: check responsive behavior at breakpoints, performance (Core Web Vitals), accessibility (WCAG contrast, keyboard navigation, screen readers), and platform conformance. Test on real devices and browsers.

### Stage 6 — Deliver

Provide the web-design spec, responsive components, or production frontend code in a usable form. Report what was designed, what passed review, what remains, and any assumptions.

### Stage 7 — Learn

Capture responsive patterns that worked, accessibility issues found, performance bottlenecks, and friction points for future web work.

## Module Architecture

### Core web design principles

1. **Progressive enhancement** — Core content and functionality work without JavaScript; enhancements layer on top.
2. **Responsive by default** — Layouts adapt to any viewport; breakpoints are content-driven, not device-driven.
3. **Performance-conscious** — Assets are optimized, critical CSS is inlined, and Core Web Vitals are budgeted.
4. **Accessibility-first** — Semantic HTML, ARIA where needed, keyboard navigation, focus management, and WCAG contrast.
5. **Platform conventions** — Web platform behaviors (scroll, focus, back button, links) are respected, not broken.

## Web Design Review Checklist

Before delivering any web work, confirm:

- [x] Core content works without JavaScript (progressive enhancement)
- [x] Layouts adapt to all viewports (responsive breakpoints)
- [x] Typography is fluid and readable across devices
- [x] Assets are optimized (images, fonts, critical CSS)
- [x] Core Web Vitals are within budget
- [x] Semantic HTML with appropriate ARIA
- [x] Keyboard navigation and focus management work
- [x] WCAG contrast and text scaling are met
- [x] Web platform behaviors (scroll, focus, back button) are respected
- [x] Tested on real devices and browsers

## Relationship to AF Master Intelligence

AF Web Design Guidelines is a module under AF Master Intelligence v2.0.0. It defers to AF Core for governance, authorization, and trust classification. It complements `af-frontend-design` (implementation), `af-design-taste` (taste), `af-ux-pro-max` (experience), and `af-canvas-design` (visual) by focusing on the web-platform layer. It does not grant itself new authority, override a higher tier, or convert a web-design recommendation into implementation authorization.

All AF Master Intelligence Prime Directives apply. Safety, accuracy, and integrity take precedence over polish.
