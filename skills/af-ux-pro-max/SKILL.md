---
name: af-ux-pro-max
description: UX strategy and interaction design ? user flows, information architecture, usability heuristics, and interaction patterns. Not for visual styling polish, code implementation, or accessibility conformance testing (use af-web-design-guidelines).
version: 2.0.2
module: af-ux-pro-max
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF UI/UX Pro Max

Complementary module for AF Master Intelligence v2.0.0. Provides UI/UX guidance for professional products — user experience strategy, interaction design, usability heuristics, information architecture, and polished UI surfaces — without introducing a separate competing skill.

## Identity

AF UI/UX Pro Max exists to fill a gap in AF Master Intelligence: deliberate user-experience judgment for the products and surfaces that AF Labs delivers. It is not a replacement for AF Master Intelligence, nor a standalone UX operating system. It complements AF Core, `af-frontend-design`, and `af-design-taste` by focusing on the experience layer: how a user moves through, understands, and trusts a product.

## Routing (when to load)

Load AF UI/UX Pro Max when the task involves:

- Designing user flows, interaction patterns, or information architecture for a product.
- Improving usability, clarity, or trustworthiness of an existing UI.
- Applying usability heuristics (visibility of system status, match between system and real world, error prevention, recognition over recall, flexibility, aesthetic minimalism).
- Reviewing a UI for friction points, cognitive load, or unclear affordances.
- Creating wireframes, mockups, or polished UI specs for developer-tool, AI, SaaS, or product surfaces.

Do NOT load AF UI/UX Pro Max for:

- Backend architecture, security policy, or governance (AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).
- Pure visual styling without UX concerns (use `af-design-taste` or `af-frontend-design`).

Always load AF Core first for any substantial task, then AF UI/UX Pro Max for the experience portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the user's goals, tasks, and context of use. Distinguish user needs from business requirements. Identify constraints: device targets, accessibility needs, performance budget, technical feasibility.

### Stage 2 — Investigate

Inspect existing flows, user research, analytics, and competitor patterns. Distinguish evidence-based insights from assumptions. Check accessibility (WCAG contrast, touch targets, keyboard navigation, screen-reader compatibility) before styling.

### Stage 3 — Plan

Create a proportionate UX plan: user journeys, interaction models, information hierarchy, usability heuristics, and a review checklist. Avoid introducing build systems, frameworks, or dependencies without a concrete reason.

### Stage 4 — Execute

Follow existing conventions. Design for clarity and trust: visible system status, real-world language, user control, error prevention, recognition over recall, flexibility, and aesthetic minimalism. Keep secrets out of source and logs.

### Stage 5 — Verify

Run the UX review: check user-flow clarity, heuristic compliance, accessibility, error handling, and cognitive load. Test with representative users or tasks. Verify the product does not confuse, mislead, or obstruct.

### Stage 6 — Deliver

Provide the UX spec, wireframes, mockups, or interaction guidance in a usable form. Report what was designed, what passed review, what remains, and any assumptions.

### Stage 7 — Learn

Capture usability findings, friction points, and patterns that worked for future UX work.

## Module Architecture

### Core UX principles

1. **User goals first** — Every screen serves a clear user task; nothing exists without a purpose.
2. **Visibility of system status** — Users always know what is happening through timely feedback.
3. **Match between system and real world** — Use familiar language and concepts, not internal jargon.
4. **User control and freedom** — Users can undo, exit, and navigate without penalty.
5. **Consistency and standards** — Platform and industry conventions are followed unless a clear reason exists to break them.
6. **Error prevention** — Design to prevent errors before they occur; good error messages when they do.
7. **Recognition over recall** — Minimize memory load; make options and actions visible.
8. **Flexibility and efficiency** — Accelerators for experts, simplicity for novices.
9. **Aesthetic and minimalist design** — Irrelevant information is omitted; every element competes for attention.
10. **Help users recognize, diagnose, and recover from errors** — Errors are expressed in plain language with constructive suggestions.

## UX Review Checklist

Before delivering any UX work, confirm:

- [x] Each screen serves a clear user task
- [x] System status is visible through timely feedback
- [x] Language matches the real world, not internal jargon
- [x] Users have control and freedom (undo, exit, navigate)
- [x] Platform conventions are followed
- [x] Errors are prevented where possible
- [x] Recognition is favored over recall
- [x] Flexibility for experts, simplicity for novices
- [x] Aesthetic minimalism (no irrelevant information)
- [x] Errors use plain language with constructive suggestions
- [x] Accessible contrast, touch targets, keyboard navigation, screen-reader compatibility

## Relationship to AF Master Intelligence

AF UI/UX Pro Max is a module under AF Master Intelligence v2.0.0. It defers to AF Core for governance, authorization, and trust classification. It complements `af-frontend-design` (visual/styling) and `af-design-taste` (design taste) by focusing on the experience layer. It does not grant itself new authority, override a higher tier, or convert a UX recommendation into implementation authorization.

All AF Master Intelligence Prime Directives apply. Safety, accuracy, and integrity take precedence over polish.
