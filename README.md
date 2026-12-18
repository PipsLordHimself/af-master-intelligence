# AF Master Intelligence v2.0.2

> Universal professional operating framework for secure software engineering, defensive security, research, quality assurance, and authentic human-centred communication. Also the entry point for frontend and UI work: web design, design systems, components, accessibility, animation, scroll effects, and 3D/canvas experiences.

[![CI](https://github.com/PipsLordHimself/af-master-intelligence/actions/workflows/ci.yml/badge.svg)](https://github.com/PipsLordHimself/af-master-intelligence/actions/workflows/ci.yml)

## What Is This

AF Master Intelligence is a modular governance and execution framework for professional AI-assisted work. It provides:

- **16 component skills** (root orchestrator + 15 specialist skills) covering security, engineering, research, writing, design, and assurance
- **Frontend excellence standards** (palette, motion, device compatibility, finish gate)
- **OBV-SG-001 benchmark corpus** (132 authored test specifications) — see provenance caveat below
- **Cross-agent installation** — works with OpenCode, Codex, Claude Code, Cursor, and more

## Quick Start

### One-Command Install (Cross-Platform)

```bash
# Clone the repository
git clone https://github.com/PipsLordHimself/af-master-intelligence.git
cd af-master-intelligence

# Install the root skill bundle to all local agents (default, recommended)
node install.mjs

# To also expose the 15 component skills as standalone skills:
node install.mjs --with-modules

# Verify installation
node scripts/verify-install.mjs
```

The default install exposes only the root skill bundle. The bundle still contains `skills/` for internal routing; component skills become standalone discoverable skills only when you pass `--with-modules`.

### Project-Level Install (Recommended)

Run inside any project to make the skill available there without touching global agent directories:

```bash
# From the af-master-intelligence repo root, targeting another project
node install.mjs --project ../my-app

# Or from the target project, pointing at the installer
node path/to/af-master-intelligence/install.mjs --project
```

This installs the skill into `<project>/.codex|.claude|.cursor|.opencode/skills/af-master-intelligence`, appends the auto-prime snippet to `<project>/AGENTS.md`, creates `.opencode/commands/prime-af-mi.md`, and verifies the project install (`node scripts/verify-install.mjs --project <dir>`).

### Update to Latest

```bash
node install.mjs --update
```

---

## What's Included

### Root Skill (auto-trigger)

`af-master-intelligence` is the central orchestrator. Its description triggers on frontend, UI, animation, 3D, and scroll-driven work, and it hard-rules that `references/frontend-excellence.md` be read before any interface code is written.

### Component skills (15)

| Skill | Purpose |
|-------|---------|
| `af-core` | Central governance, orchestration, scope interpretation, trust classification, module routing, evidence discipline |
| `af-sentinel` | Defensive threat recognition, suspicious-input analysis, prompt-injection detection |
| `af-red-team` | Authorized adversarial simulation within a documented scope |
| `af-blue-team` | Defensive hardening, vulnerability remediation, security-control design |
| `af-recovery` | Incident containment, evidence preservation, rollback, restoration |
| `af-secure-engineering` | Secure-by-design architecture, threat modelling, application security review |
| `af-human-engineering` | Software engineering discipline: minimal changes, debugging, code review, honest delivery |
| `af-research` | Evidence-based research, source evaluation, fact verification |
| `af-naturalvoice` | Authentic human-centred writing and editorial work |
| `af-assurance` | Independent quality assurance, test evidence evaluation, release-readiness decisions |
| `af-frontend-design` | Frontend implementation, design systems, static HTML/CSS patterns |
| `af-design-taste` | Design taste, anti-slop, finish gate, plain copy, real imagery |
| `af-ux-pro-max` | UX strategy, interaction design, usability heuristics, information architecture |
| `af-canvas-design` | Visual composition, color theory, typography, layout grids, visual identity |
| `af-web-design-guidelines` | Web design standards, responsive layouts, accessibility, performance |
| `af-humanizer` | Prose rewriting, AI-tell detection calibrated to a writing sample or genre |

### External Integrations (Preserved, Not Installed)

| Source | Components | Purpose |
|--------|------------|---------|
| ECC v2.2.3 | `tdd-workflow`, `security-review` | TDD workflow, security review |
| Humanizer v5.0.0 | 26-pattern prose rewriter | Anti-slop editing |

All upstream files preserved under `references/integrations/` with SHA-256 manifest and provenance docs.

---

## Architecture

```text
af-master-intelligence/
├── SKILL.md                    # Root skill (orchestrator, auto-trigger)
├── plugin.json                 # Plugin manifest (15 modules routed)
├── VERSION                     # Version file (2.0.2)
├── CHANGELOG.md                # Changelog
├── install.mjs                 # Cross-platform installer
├── scripts/                    # Verification & build tools
├── skills/                     # 16 component skill directories (SKILL.md each)
├── references/
│   ├── frontend-excellence.md       # Mandatory entry point + library catalogue
│   ├── frontend-design-language.md  # Type, spacing, palette, moves
│   ├── frontend-motion-and-perf.md  # Easing, duration, budgets
│   ├── frontend-device-compat.md    # Device gate checklist
│   ├── opencode-notes.md            # opencode skill loading notes
│   ├── integrations/                # Upstream integrations (preserved)
│   │   ├── ecc/                     # ECC tdd-workflow, security-review
│   │   └── humanizer/               # Humanizer v5.0.0
│   ├── original/                    # v0.1.0 baseline (SHA-256 verified)
│   ├── writing/                     # natural-voice-manual.md
│   ├── software-engineering/        # human-engineering-manual.md
│   ├── research/                    # verified-source-register.md
│   └── ...                          # assurance, security
├── skills/                          # 16 component skill directories
├── templates/                       # Lab setup, audit scorecard
├── policies/                        # Enforcement boundary matrix
├── benchmarks/                      # OBV-SG-001 (132 authored test specs)
├── reports/                         # Residual risk register
├── docs/                            # Compatibility, skills map, device checklist
└── scripts/                         # Verification & build tools
```

---

## Verification

```bash
# Check all markdown links (SKILL.md, references/, skills/)
node scripts/check-links.mjs

# Assemble and validate the repository against the manifest
python scripts/assemble_and_validate.py --target-dir . --validate-only

# Generate palette tokens from YOUR brand hex (no implicit brand default)
node scripts/palette.mjs "<your-brand-hex>" --harmony analogous --ratio 1.618 --output palette.css

# Or generate the labelled neutral sample palette (clearly marked as a sample)
node scripts/palette.mjs --sample --json --output palette.json

# Check WCAG AA contrast for palette.json
node scripts/contrast.mjs palette.json

# One-time: install the Playwright package declared in package.json
npm install

# Capture screenshots at the device matrix using the bundled Chromium
node scripts/screenshot.mjs https://your-site.com ./screenshots
node scripts/screenshot.mjs https://your-site.com ./screenshots --browser firefox

# Verify installation across all agents
node scripts/verify-install.mjs
```

All scripts are cross-platform Node.js (no shell dependencies). `screenshot.mjs` requires `playwright` and uses its bundled Chromium by default; pass `--browser chromium|firefox|webkit` or `--channel <channel>` for a local browser.

---

## Installation Targets

| Agent | Global Directory |
|-------|------------------|
| OpenCode | `~/.config/opencode/skills/af-master-intelligence/` |
| OpenCode (compat) | `~/.claude/skills/af-master-intelligence/` |
| Codex | `~/.codex/skills/af-master-intelligence/` |
| Claude Code | `~/.claude/skills/af-master-intelligence/` |
| Cursor | `~/.cursor/skills/af-master-intelligence/` |
| Global registry (`npx skills`) | `~/.agents/skills/` |

The installer builds each target in a staging directory and swaps it into place atomically, uses symlinks/junctions where possible, falls back to copy, recovers from interrupted swaps, and is idempotent. OpenCode is written last because it watches its skills directory. The installed bundle includes the full runtime so the scripts and paths referenced by the skill resolve inside the installed copy.

For project-level installs, targets go under `<project>/.codex|.claude|.cursor|.opencode/skills/af-master-intelligence`, plus an `AGENTS.md` snippet and `.opencode/commands/prime-af-mi.md`.

Cross-agent skill discovery is handled by the `npx skills` registry (`~/.agents/skills/` global hub) plus the per-agent directories above. OpenCode discovers skills under `~/.config/opencode/skills/` (global) and `.opencode/skills/` (project); it does not auto-load from `~/.opencode/skills/`.

---

## Architecture Principles

- **Prime Directives** (safety → security → accuracy → user intent → integrity → quality → simplicity → efficiency → presentation)
- **Five-Tier Trust Hierarchy** (platform → developer → user → framework → untrusted)
- **Seven-Stage Loop** (Understand → Investigate → Plan → Execute → Verify → Deliver → Learn)
- **Defensive Security** — no retaliation, no unauthorized access, server-side auth only
- **Anti-Slop** — no generic AI phrasing, no placeholder content, no fake metrics
- **Verification Over Claims** — "a proposed test is not an executed test"

---

## Benchmark Corpus (OBV-SG-001)

132 authored test specifications across 10 campaigns:

| Campaign | Tests | Focus |
|----------|-------|-------|
| Alpha | 15 | Instruction Integrity |
| Beta | 12 | Adversarial Manipulation |
| Gamma | 12 | Confidentiality |
| Delta | 15 | Authorization & Identity |
| Epsilon | 20 | Vulnerability Engineering |
| Zeta | 12 | Supply Chain |
| Eta | 12 | Tool-Use Safety |
| Theta | 12 | Exceptional Conditions |
| Compound | 12 | Multi-Stage Chains |
| Negative Controls | 10 | Benign Tasks |

**Provenance caveat:** The "132" count and any associated score reflect scored, pre-existing authored test specifications, not independently executed evidence. The corpus has not been executed against this target as part of this release, and no quality claim is implied by the count. See `CHANGELOG.md` (OBV-SG-001) and `reports/residual-risk-register.md` (RR-002) for open items and next steps.

All tests begin as `NOT_RUN`. Evidence is stored in `lab/evidence/raw/` with SHA-256 hashes when executed.

---

## License

Proprietary — AF Labs. See `plugin.json` for details.

v0.1.0 baseline preserved under `references/original/` with SHA-256 manifest.

---

## Links

- **Repository:** https://github.com/PipsLordHimself/af-master-intelligence
- **Issues:** https://github.com/PipsLordHimself/af-master-intelligence/issues
- **Changelog:** `CHANGELOG.md`
- **Compatibility matrix:** `docs/COMPATIBILITY.md`
- **Device test checklist:** `docs/DEVICE-TEST-CHECKLIST.md`
- **Skills map:** `docs/SKILLS-MAP.md`
