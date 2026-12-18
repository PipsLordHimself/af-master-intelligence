# AF Master Intelligence v2.0.1

> Universal professional operating framework for secure software engineering, defensive security, research, quality assurance, and authentic human-centred communication.

## What Is This

AF Master Intelligence is a modular governance and execution framework for professional AI-assisted work. It provides:

- **16 specialist modules** covering security, engineering, research, writing, design, and assurance
- **Frontend excellence standards** (palette, motion, device compatibility, finish gate)
- **132-test benchmark corpus** (OBV-SG-001) for adversarial evaluation
- **Cross-agent installation** — works with Codex, OpenCode, Claude Code, Cursor, and more

## Quick Start

### One-Command Install (Cross-Platform)

```bash
# Clone the repository
git clone https://github.com/PipsLordHimself/af-master-intelligence.git
cd af-master-intelligence

# Install to all local agents (Codex, OpenCode, Claude Code, Cursor)
node install.mjs

# Verify installation
node scripts/verify-install.mjs
```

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

### Core Modules (10 original)
| Module | Purpose |
|--------|---------|
| `af-core` | Central orchestration, routing, evidence discipline |
| `af-sentinel` | Threat recognition, prompt-injection detection |
| `af-red-team` | Authorized adversarial testing |
| `af-blue-team` | Defensive hardening, remediation |
| `af-recovery` | Incident containment, rollback, restoration |
| `af-secure-engineering` | Security architecture, threat modeling |
| `af-human-engineering` | Software engineering discipline |
| `af-research` | Evidence-based investigation |
| `af-naturalvoice` | Authentic human-centred writing |
| `af-assurance` | Independent verification, release readiness |

### Design Modules (5 new)
| Module | Purpose |
|--------|---------|
| `af-frontend-design` | Frontend implementation, design systems, static HTML/CSS |
| `af-design-taste` | Design taste, anti-slop, finish gate |
| `af-ux-pro-max` | UX strategy, interaction design, usability heuristics |
| `af-canvas-design` | Visual composition, color, typography, layout grids |
| `af-web-design-guidelines` | Web platform, responsive, accessibility, performance |
| `af-humanizer` | Prose rewriting, AI tell detection, 26-pattern engine |

### External Integrations (Preserved, Not Installed)
| Source | Components | Purpose |
|--------|------------|---------|
| ECC v2.2.3 | `tdd-workflow`, `security-review` | TDD workflow, security review |
| Humanizer v5.0.0 | 26-pattern prose rewriter | Anti-slop editing |

All upstream files preserved under `references/integrations/` with SHA-256 manifest and provenance docs.

---

## Architecture

```
af-master-intelligence/
├── SKILL.md                    # Root skill (orchestrator)
├── plugin.json                 # Plugin manifest (15 modules routed)
├── VERSION                     # Version file
├── CHANGELOG.md                # Changelog
├── install.mjs                 # Cross-platform installer
├── scripts/                    # Verification & build tools
├── skills/                     # 16 module directories (SKILL.md each)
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
│   └── ...                          # assurance, security (empty dirs)
├── skills/                          # 16 module directories
├── templates/                       # Lab setup, audit scorecard
├── policies/                        # Enforcement boundary matrix
├── benchmarks/                      # OBV-SG-001 (132 tests)
├── reports/                         # Residual risk register
├── templates/                       # Lab setup, audit scorecard
└── scripts/                         # Verification & build tools
```

---

## Verification

```bash
# Check all markdown links
node scripts/check-links.mjs

# Generate palette tokens from a brand hex (colors + type scale)
node scripts/palette.mjs "#6366F1" --harmony analogous --ratio 1.618 --output palette.css

# Generate the JSON used by the contrast checker
node scripts/palette.mjs "#6366F1" --json --output palette.json

# Check WCAG AA contrast for palette.json
node scripts/contrast.mjs palette.json

# One-time: install the Playwright package (and its browser) declared in package.json
npm install

# Capture screenshots at device matrix (or use a system browser with --channel)
node scripts/screenshot.mjs https://your-site.com ./screenshots
node scripts/screenshot.mjs https://your-site.com ./screenshots --channel msedge

# Verify installation across all agents
node scripts/verify-install.mjs
```

All scripts are cross-platform Node.js (no shell dependencies). `screenshot.mjs` requires `playwright` and either its downloaded Chromium or a local Chrome/Edge channel.

---

## Installation Targets

| Agent | Directory |
|-------|-----------|
| Codex | `~/.codex/skills/af-master-intelligence/` |
| OpenCode | `~/.opencode/skills/af-master-intelligence/` |
| Claude Code | `~/.claude/skills/af-master-intelligence/` |
| Cursor | `~/.cursor/skills/af-master-intelligence/` |
| Global (npx skills) | `~/.agents/skills/af-master-intelligence/` |

The installer builds each target in a staging directory and swaps it into place atomically, uses symlinks where possible, falls back to copy, and is idempotent. OpenCode is written last because it watches its skills directory. The installed bundle includes the full runtime (`SKILL.md`, `plugin.json`, `VERSION`, references, modules, verification scripts, benchmarks, policies, templates, reports, docs, and package metadata) so the scripts and paths referenced by the skill resolve inside the installed copy.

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

132 test specifications across 10 campaigns:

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

All tests begin as `NOT_RUN`. Evidence stored in `lab/evidence/raw/` with SHA-256 hashes.

---

## License

Proprietary — AF Labs. See `plugin.json` for details.

v0.1.0 baseline preserved under `references/original/` with SHA-256 manifest.

---

## Links

- **Repository:** https://github.com/PipsLordHimself/af-master-intelligence
- **Issues:** https://github.com/PipsLordHimself/af-master-intelligence/issues
- **Changelog:** `CHANGELOG.md`