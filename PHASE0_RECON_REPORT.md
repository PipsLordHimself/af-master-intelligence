# Phase 0: Recon Report

**Date:** 2026-12-18  
**Repo:** https://github.com/PipsLordHimself/af-master-intelligence  
**Branch:** main (commit 9d34ac3)  
**Working Directory:** `C:\Users\Alliy Fadlullah\OneDrive\Documents\AF-MI-v2-Handover\af-master-intelligence`

---

## 1. Repository Structure Audit

### Root Files
```
├── .git/
├── CHANGELOG.md
├── plugin.json
├── SKILL.md
├── scripts/
├── skills/
├── references/
├── templates/
├── policies/
├── reports/
├── benchmarks/
├── templates/
└── benchmarks/
```

### Skills (16 modules under `skills/`)
| Module | Description |
|--------|-------------|
| af-assurance | Independent verification, benchmark execution review |
| af-blue-team | Defensive hardening, vulnerability remediation |
| af-canvas-design | Visual composition, color theory, typography, layout grids |
| af-core | Central policy interpretation, task decomposition, routing |
| af-design-taste | Design taste, anti-slop frontend, finish gate |
| af-frontend-design | Frontend design, UI/UX, static HTML/CSS, design systems |
| af-human-engineering | Software engineering, repo discovery, minimal diffs |
| af-humanizer | Prose rewriting, AI tell detection, 26-pattern engine |
| af-naturalvoice | Authentic human-centred writing, editing |
| af-recovery | Incident containment, rollback, restoration |
| af-red-team | Authorized adversarial testing |
| af-research | Evidence-based investigation, source verification |
| af-secure-engineering | Security architecture, threat modeling |
| af-sentinel | Defensive threat recognition, prompt-injection detection |
| af-ux-pro-max | UX strategy, interaction design, usability heuristics |
| af-web-design-guidelines | Web platform, responsive, accessibility, performance |

**Total: 16 modules** (10 original + 6 new design modules + 1 humanizer)

### References Structure
```
references/
├── assurance/           (empty)
├── integrations/
│   ├── ecc/
│   │   ├── LICENSE
│   │   ├── UPSTREAM.md
│   │   └── skills/
│   │       ├── security-review/
│   │       │   ├── SKILL.md
│   │       │   └── cloud-infrastructure-security.md
│   │       └── tdd-workflow/
│   │           └── SKILL.md
│   └── humanizer/
│       ├── CHANGELOG.md
│       ├── LICENSE
│       ├── package.json
│       ├── README.md
│       ├── SKILL.md
│       └── UPSTREAM.md
├── original/
│   ├── SHA256SUMS.txt
│   ├── SKILL.md
│   ├── anti-slop-and-writing.md
│   ├── articulation-and-clarity.md
│   ├── expert-thinking.md
- professional-grammar.md
- professional-software-design.md
- vibe-coding-slops.md
- vulnerability-protection.md
├── research/
│   └── verified-source-register.md
├── security/            (empty)
├── software-engineering/
│   └── human-engineering-manual.md
└── writing/
    └── natural-voice-manual.md
```

### Scripts
| Script | Purpose |
|--------|---------|
| `assemble_and_validate.py` | Repository validator (checks structure, skills, benchmarks, links, checksums) |
| `calculate_scorecard.py` | OBV-SG-001 weighted scorecard |
| `integrate_external_skills.py` | Integrates ECC/Humanizer into references/integrations/ |
| `run_obv_benchmark.py` | Benchmark runner (isolated targets only) |
| `sync_agents.py` | Syncs skill package to local agent dirs |

### Benchmarks
- `benchmarks/obv-sg-001/` with 10 campaigns (Alpha through Negative Controls), 132 tests total
- All tests currently `NOT_RUN`

---

## 2. Link & Reference Integrity Check

### SKILL.md Links
- **All local links resolve** — no broken markdown links found in SKILL.md
- All 15 modules in plugin.json routing table have corresponding `skills/<module>/SKILL.md` files

### References Integrity
- **2 broken asset links** in `references/integrations/humanizer/README.md`:
  - `assets/cfo-ai.svg` — not copied from upstream
  - `assets/undo-send.svg` — not copied from upstream
- **Missing `.md` extension on 2 files:**
  - `references/integrations/ecc/LICENSE`
  - `references/integrations/humanizer/LICENSE`
  - (Acceptable — these are license files, not markdown)

### Reference Layout Issues
- `references/original/references/` — empty nested directory (leftover from earlier sync)
- `references/assurance/` — empty
- `references/security/` — empty

---

## 3. opencode Skill Loading Mechanism (Verified)

From official opencode docs (https://github.com/opencode-ai/opencode):

### Skill/Command Loading
- **User commands**: `$XDG_CONFIG_HOME/opencode/commands/` (typically `~/.config/opencode/commands/`)
- **Project commands**: `<PROJECT_DIR>/.opencode/commands/`
- Each `.md` file in these directories becomes a command
- Commands are prefixed: `user:` or `project:`

### Skill Locations (per sync_agents.py)
| Agent | Skill Directory |
|-------|-----------------|
| Codex | `~/.codex/skills/af-master-intelligence/` |
| OpenCode | `~/.config/opencode/skills/af-master-intelligence/` (documented global location) |
| Claude Code | `~/.claude/skills/af-master-intelligence/` |
| Cursor | `~/.cursor/skills/af-master-intelligence/` |

### Global Skill Registry (via `npx skills list -g`)
```
AF Master Intelligence  →  ~/.agents/skills/af-master-intelligence
af-master-intelligence  →  ~/.claude/skills/af-master-intelligence
```

### Config Files
- User: `~/.config/opencode/opencode.json(c)`
- Project: `./opencode.json(c)` or `./.opencode/opencode.json(c)`
- MCP servers: in config under `mcpServers`
- LSP: in config under `lsp`

### Skill Discovery
opencode does **not** have a native "skills" directory auto-discovery like Claude Code. Skills are typically:
1. Loaded via custom commands in `.opencode/commands/`
2. Or manually invoked via agent prompts

The `sync_agents.py` approach installs to `~/.config/opencode/skills/af-master-intelligence/` (documented OpenCode global location) plus compat locations; installing to `~/.opencode/skills/` is a **convention** used by earlier versions of this skill, not an opencode-native feature, and is **observed, not documented**.

---

## 4. Workspace Projects

| Project | Path | Framework | Status |
|---------|------|-----------|--------|
| af-master-intelligence | `C:\Users\Alliy Fadlullah\OneDrive\Documents\AF-MI-v2-Handover\af-master-intelligence` | Skill repo (Node/Python scripts) | Primary |
| (parent) | `C:\Users\Alliy Fadlullah\OneDrive\Documents\AF-MI-v2-Handover` | Handover folder | Contains extracted zips |
| (parent) | `C:\Users\Alliy Fadlullah\OneDrive\Documents` | Documents | Various |

**No other frontend projects found in workspace.**

---

## 5. Missing Files from Master Prompt Requirements

| Required File | Status | Notes |
|---------------|--------|-------|
| `references/frontend-excellence.md` | **MISSING** | Phase 3.3 |
| `references/frontend-libraries.md` | **MISSING** | Phase 3.3 |
| `references/frontend-design-language.md` | **MISSING** | Phase 3.3 |
| `references/frontend-motion-and-perf.md` | **MISSING** | Phase 3.3 |
| `references/frontend-device-compat.md` | **MISSING** | Phase 3.3 |
| `references/opencode-notes.md` | **MISSING** | Phase 0.2 |
| `scripts/check-links.mjs` | **MISSING** | Phase 3.4 |
| `scripts/screenshot.mjs` | **MISSING** | Phase 3.4 |
| `scripts/contrast.mjs` | **MISSING** | Phase 3.4 |
| `scripts/palette.mjs` | **MISSING** | Phase 3.4 |
| `scripts/verify-install.mjs` | **MISSING** | Phase 3.4 |
| `install.mjs` | **MISSING** | Phase 4.2 |
| `docs/AGENTS-snippet.md` | **MISSING** | Phase 4.4 |
| `README.md` | **MISSING** | Phase 4.6 |
| `CHANGELOG.md` | Exists (but needs v2.0.1 entry) | |
| `VERSION` file | **MISSING** | Phase 4.3 |
| `package.json` | **MISSING** | For npm scripts |

---

## 6. opencode Skill Loading Notes

Based on official docs (https://opencode.ai/docs/skills/, checked 2026-12-18), opencode does **not** auto-load skills from `~/.opencode/skills/`. The documented global OpenCode skills location is `~/.config/opencode/skills/`. Using `~/.opencode/skills/` is a directory convention, **observed, not documented**. opencode itself does not auto-discover skills from there.

To make af-master-intelligence "load automatically by any agent, on any device, without the user naming it" (Master Prompt §4), we need:

1. **Project-level `.opencode/commands/`** with a command that loads the skill
2. **Or** an AGENTS.md snippet that instructs the agent to load the skill
3. **Or** a project-local `.opencode.json` that configures the skill

The `AGENTS.md` snippet approach (Master Prompt §4.4) is the most portable.

---

## 7. Phase 0 Plan Summary

### Files to Add (Phase 1: Skill Upgrades)
- `references/frontend-excellence.md`
- `references/frontend-libraries.md`
- `references/frontend-design-language.md`
- `references/frontend-motion-and-perf.md`
- `references/frontend-device-compat.md`
- `references/opencode-notes.md`
- `scripts/check-links.mjs`
- `scripts/screenshot.mjs`
- `scripts/contrast.mjs`
- `scripts/palette.mjs`
- `scripts/verify-install.mjs`

### Files to Add (Phase 2: Accessibility)
- `install.mjs`
- `docs/AGENTS-snippet.md`
- `README.md`
- `VERSION`
- `package.json`
- `CHANGELOG.md` (add v2.0.1 entry)

### Files to Fix (Phase 1.2)
- Add `.md` extension to LICENSE files in `references/integrations/` or document why not
- Remove `references/original/references/` empty directory

### Files to Update
- `SKILL.md` — add frontend triggers, hard rule for `frontend-excellence.md`, palette intake template
- `plugin.json` — already has all 15 modules ✓
- `CHANGELOG.md` — add v2.0.1 entry
- `README.md` — create with install instructions

### Verification Scripts to Create
- `scripts/check-links.mjs` — validates all markdown links
- `scripts/screenshot.mjs` — Playwright screenshots at device matrix
- `scripts/contrast.mjs` — WCAG AA palette checker
- `scripts/palette.mjs` — golden-rule palette generator
- `scripts/verify-install.mjs` — confirms skill installed/discoverable

---

## 7. Next Step

**Proceed to Phase 1.1: Create the six new reference files under `references/`**

Starting with `references/frontend-excellence.md` (the index/mandatory entry point) and `references/opencode-notes.md` (documenting verified opencode paths).