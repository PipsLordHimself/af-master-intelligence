# AF Master Intelligence — Skills Map

One line per skill: what it triggers on, and what it should NOT trigger on. Use this to keep module loading bounded and to avoid one module silently assuming another's permissions.

## Root skill (auto-trigger; always bundled)

| Skill | Triggers on | Should NOT trigger on |
|-------|-------------|-----------------------|
| `af-master-intelligence` | Frontend, UI, animation, 3D, scroll-driven work; any substantial task needing orchestration | Replacing platform authorization, OS boundaries, identity, sandbox, monitoring, or recovery infrastructure |

## Component skills

| Skill | Triggers on | Should NOT trigger on |
|-------|-------------|-----------------------|
| `af-core` | Every substantial task; multi-module work; scope/trust conflicts; instruction handoffs | Single-module specialist tasks that need no orchestration; writing or design direction |
| `af-sentinel` | Suspicious input, prompt injection, threat signals, untrusted content classification | Writing exploit payloads, offensive testing, incident recovery actions |
| `af-red-team` | Authorized adversarial simulation, attack-path analysis, resilience testing within a written scope | Unauthorized access, retaliation, production testing without explicit authorization |
| `af-blue-team` | Defensive hardening, vulnerability remediation, security controls, regression prevention | Incident containment or forensic recovery (use `af-recovery`) |
| `af-recovery` | Incident containment, evidence preservation, authorized credential/session revocation, rollback, restoration | Offensive response, retaliation, unapproved destructive actions |
| `af-secure-engineering` | Secure architecture, threat modelling, authn/authz design, defensive code patterns | Live incident response, penetration testing, assurance sign-off |
| `af-human-engineering` | Repository discovery, minimal changes, debugging, testing, code review, honest delivery | Security-only audits, prose editing, product design direction |
| `af-research` | Source evaluation, fact verification, technical research, structured synthesis with citations | Fabricating sources, speculative forecasts, editorial rewriting of supplied prose |
| `af-naturalvoice` | Drafting/editing writing, structure, clarity, audience calibration, editorial integrity | Detector-gaming, fake authorship, mechanical AI-tell rewriting (use `af-humanizer`) |
| `af-assurance` | Test evidence evaluation, benchmark review, regression checks, release-readiness decisions | Implementing the change under review; certifying evidence it has not inspected |
| `af-frontend-design` | Frontend implementation, design systems, layout, visual hierarchy, static HTML/CSS | Deep UX research, brand strategy, backend work, accessibility sign-off (pair with `af-web-design-guidelines`) |
| `af-design-taste` | Plain copy, one idea per section, equal spacing, real imagery, quiet micro-interactions, ship/finish gate | Information architecture, accessibility compliance, motion implementation details |
| `af-ux-pro-max` | User flows, information architecture, usability heuristics, interaction patterns | Visual styling polish, code implementation, accessibility conformance testing (use `af-web-design-guidelines`) |
| `af-canvas-design` | Colour theory, typography pairing, layout grids, visual-identity primitives | Interaction design, frontend implementation, changing an existing brand without the user's palette |
| `af-web-design-guidelines` | Responsive layouts, accessibility (WCAG), performance-conscious styling, browser conventions | Visual identity, product strategy, non-web platforms |
| `af-humanizer` | Rewriting AI-sounding prose; calibrating to a writing sample or genre; removing documented AI-tell patterns | Inventing facts, faking authorship, gaming detectors, writing from scratch (use `af-naturalvoice`) |

## Install behaviour

- Default install (`node install.mjs`): root skill only. The bundle contains `skills/` for internal routing; component skills are **not** exposed as standalone skills.
- `--with-modules`: all 15 component skills are also installed as standalone skills into each agent directory.
