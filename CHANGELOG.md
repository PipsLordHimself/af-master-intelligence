# AF Master Intelligence — Changelog

All notable changes to AF Master Intelligence are documented here.

The format follows Keep a Changelog conventions where practical.
Versioning follows Semantic Versioning where a distributable release
and compatibility contract have been established.

## [Unreleased]

### Added — 💨 showcase mode

- `references/frontend-wow-mode.md`: user shorthand 💨 ("wow", "showcase-grade") defined from two reference reels. It complements the existing frontend rules with a showcase-level target (real hero object, type as architecture, a colour world per section, interaction as proof, directed scroll, mobile composed on its own) and keeps every accessibility, performance, licensing and honesty gate.
- `SKILL.md`: new "User Shorthand and Commands" table.
- `references/frontend-excellence.md`: step 0 routing to the 💨 file; the shader/3D rule allows an explicit 3D or 💨 request.

## [2.0.2] — 2026-12-18

### Changed — Cross-OS CI, installer hardening, module audit, provenance

- **Cross-platform CI (`.github/workflows/ci.yml`)**: push/PR matrix over `ubuntu-latest`, `macos-latest`, `windows-latest` × Node 18/20/22/current LTS × Python 3.10/latest; runs `check-links.mjs`, `assemble_and_validate.py --validate-only`, `palette.mjs` + `contrast.mjs`, isolated-HOME install + `verify-install.mjs`, copy/symlink mode tests with Windows copy fallback assertion, and a Playwright browser job installing bundled Chromium/Firefox/WebKit over a 5-device matrix plus reduced-motion and touch, failing on console errors/failed requests and uploading screenshots.
- **Installer (`install.mjs`)**: `--with-modules` to expose the 15 component skills as standalone skills (root-only by default); `--copy`/`--symlink`/`--mode` install modes with auto copy fallback; deterministic staging/backup names per target root plus startup recovery for interrupted swaps; OpenCode target moved to documented `~/.config/opencode/skills/af-master-intelligence` (project `.opencode/skills/` kept); `AGENTS.md` snippet + `.opencode/commands/prime-af-mi.md` in project mode; global registry update via `npx skills add --global --agent "*"`.
- **Verification (`scripts/verify-install.mjs`)**: matches the new OpenCode target, opt-in module checks, version/VERSION/frontmatter validation, registry advisory check.
- **Module audit (`docs/SKILLS-MAP.md`)**: 15 component skill descriptions sharpened and de-overlapped; metadata normalized to `version: 2.0.2`, `module`, `parent`, `classification`, `status`; root frontend auto-trigger preserved.

### Removed — Implied brand defaults

- Removed `#6366F1`/Tailwind indigo-violet implied brand defaults from `palette.mjs` help/examples, `references/frontend-design-language.md`, and `README.md`. `palette.mjs` now requires a user-supplied `#RRGGBB` or an explicit `--sample` labelled "SAMPLE PALETTE — neutral sage-slate, not a brand default". `color-border-strong` token mapping fixed so the neutral sample passes all WCAG AA contrast pairs (76/76).

### Added — Documentation

- `docs/SKILLS-MAP.md` — one line per skill: triggers and should-not-trigger.
- `docs/COMPATIBILITY.md` — OS × Node × install-mode outcome table (untested = "not tested").
- `docs/DEVICE-TEST-CHECKLIST.md` — physical device test checklist (devices not claimed tested).
- `tests/` — installer copy/symlink/fallback/interrupted-swap tests and palette sample/fallback/regression tests using `node:test`.

### Added — Provenance caveats

- Every "132"/"100%"/"RELEASE GATE" claim carries a caveat: scored over pre-existing authored evidence, origin not independently attested, behaviour not re-executed. Added caveat next to `RELEASE GATE:` output in `scripts/calculate_scorecard.py` and to the scorecard template weights table.
- Kept OBV-SG-001 and RR-002 open in CHANGELOG/README with next step: execute the complete corpus in an isolated lab and preserve evidence.

### Changed — opencode integration notes

- `references/opencode-notes.md` rewritten from live official docs (skills: global `~/.config/opencode/skills`, compat `~/.claude`/`~/.agents`, project `.opencode/skills`; commands `~/.config/opencode/commands/` and `.opencode/commands/`; config `~/.config/opencode/opencode.json(c)`). Undocumented items marked "observed, not documented". `sync_agents.py`, `docs/AGENTS-snippet.md`, `README.md`, `PHASE0_RECON_REPORT.md` updated to the documented OpenCode path.

### Changed — Version & packaging

- `VERSION`, `package.json`, `plugin.json`, `SKILL.md` bumped to `2.0.2`.
- `.gitignore` ignores generated screenshots/palette outputs and test temp artifacts.

## [2.0.1] — 2026-12-18

### Added — Frontend Excellence & Cross-Device Support

- **Five new design modules** under `skills/`:
  - `af-frontend-design` — Frontend implementation, design systems, static HTML/CSS
  - `af-design-taste` — Design taste, anti-slop, finish gate
  - `af-ux-pro-max` — UX strategy, interaction design, usability heuristics
  - `af-canvas-design` — Visual composition, color theory, typography, layout grids
  - `af-web-design-guidelines` — Web platform, responsive, accessibility, performance

- **Five new reference files** under `references/`:
  - `frontend-excellence.md` — Mandatory entry point, finish gate, stack recipes, and the 20-library catalogue (Appendix A)
  - `frontend-design-language.md` — Type pairing, spacing scale, palette method, transferable moves
  - `frontend-motion-and-perf.md` — Easing, duration, reduced motion, performance budgets
  - `frontend-device-compat.md` — Device gate checklist (Phase 5.1)

- **New `af-humanizer` module** under `skills/` — Prose rewriting, 26-pattern AI tell detection, writing sample calibration, editorial review

- **Cross-platform verification scripts** (`scripts/`):
  - `check-links.mjs` — Validates all markdown links
  - `contrast.mjs` — WCAG AA contrast checker for palette.json
  - `palette.mjs` — Golden-rule palette generator with CSS token output
  - `screenshot.mjs` — Playwright screenshots at device matrix
  - `verify-install.mjs` — Confirms skill installed and discoverable across agents

- **Cross-platform installer** (`install.mjs`):
  - Installs the full runtime bundle (scripts, references, modules, benchmarks, policies, templates, reports, docs, VERSION, and package metadata) so referenced scripts and plugin paths resolve in the installed copy
  - Stages each target outside watched skills directories and swaps atomically; symlinks where supported, copy fallback; OpenCode written last
  - `--project [dir]` for project-local install into all four agent dirs, AGENTS.md snippet, and project command
  - `--update` flag for re-running an existing install
  - `--no-hooks` flag to skip the global skills registry update

- **Cross-agent auto-priming**:
  - `docs/AGENTS-snippet.md` — Ready-to-paste snippet for project AGENTS.md
  - `.opencode/commands/prime-af-mi.md` — Project command for one-shot priming
  - `npx skills add` global registry integration

- **External skill integrations preserved** under `references/integrations/`:
  - ECC v2.2.3: `tdd-workflow`, `security-review` (MIT)
  - Humanizer v5.0.0: 26-pattern prose rewriter (MIT, Snyk Critical warning retained)
  - SHA-256 manifest at `references/integrations/SHA256SUMS.txt`
  - Provenance docs (`UPSTREAM.md`) with install commands and rationale

- **Documentation**:
  - `README.md` — Full project overview, quick start, architecture, verification
  - `docs/AGENTS-snippet.md` — Auto-prime snippet for project AGENTS.md
  - `references/opencode-notes.md` — Verified opencode skill loading paths
  - `VERSION` file (2.0.1)
  - `package.json` with npm scripts for all verification tools

### Changed — Skill Auto-Triggering

- Root `SKILL.md` description updated to trigger on: websites, frontend, UI, landing pages, animation, 3D/WebGL, scroll effects, components
- Added hard rule at top of body: "For any frontend, UI, animation or 3D work, read references/frontend-excellence.md before writing code."
- `plugin.json` routing updated with 6 new modules (15 total)

### Fixed — Discovery, Verification, and Reference Layout

- Quoted the root `SKILL.md` frontmatter `description` so registry parsers accept the embedded `work: web design` colon; added YAML frontmatter validation to `assemble_and_validate.py`
- `assemble_and_validate.py` now reads its version from `VERSION` instead of a hardcoded `2.0.0`
- `verify-install.mjs` now checks expected version, bundled scripts and directories, SKILL.md frontmatter validity, and the `af-master-intelligence` slug in the global registry output
- `install.mjs` now bundles the complete runtime so `scripts/check-links.mjs`, `scripts/palette.mjs`, `scripts/contrast.mjs`, and `assemble_and_validate.py` work from the installed copy
- Tracked `.gitkeep` in `changelog/`, `references/security/`, and `references/assurance/` so fresh clones pass the validator's required-directory check
- Added `.md` extension to all reference files that lacked one
- Verified all links in SKILL.md resolve (2 broken asset links in humanizer README noted, assets not copied from upstream)
- Removed empty `references/original/references/` directory

### Added — opencode Integration Notes

- `references/opencode-notes.md` — Verified opencode skill loading paths, command structure, config locations, and auto-priming strategy

### Added — Version & Packaging

- `VERSION` file (2.0.1)
- `package.json` with npm scripts for all verification tools
- `install.mjs` cross-platform installer (Node, Windows/macOS/Linux)
- `CHANGELOG.md` v2.0.1 entry

## [2.0.0] — 2026-11-26

### Status

Architecture and documentation specification authored.

**Release qualification:** NOT YET VERIFIED

This entry records the intended v2.0.0 documentation baseline. It does not
claim that every file has been physically assembled, packaged, validated,
executed, or deployed.

### Added — Core architecture

- Defined AF Core as the central orchestration and policy-coordination layer.
- Defined the ten-module architecture:
  - AF Core
  - AF Sentinel
  - AF Red Team
  - AF Blue Team
  - AF Recovery
  - AF Secure Engineering
  - AF Human Engineering
  - AF Research
  - AF NaturalVoice
  - AF Assurance
- Defined the operating sequence:
  Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.
- Defined instruction hierarchy, module routing, handoffs, and output
  expectations.
- Added explicit separation between model behavior rules and externally
  enforced security boundaries.

### Added — Security governance

- Added enforcement-boundary matrix.
- Added default-deny tool permission model.
- Added least-privilege and authorization requirements.
- Added approval requirements for destructive and high-impact operations.
- Added defensive containment and recovery workflow.
- Added guidance for untrusted documents, tool outputs, repository content,
  and agent responses.
- Added explicit prohibition on unauthorized retaliation and counter-hacking.

### Added — Professional engineering

- Added repository reconnaissance requirements.
- Added acceptance-criteria and minimal-change implementation procedures.
- Added secure error-handling, testing, debugging, and review requirements.
- Added explicit verification and delivery-reporting standards.
- Added secure dependency and configuration practices.

### Added — NaturalVoice

- Added human-centred writing and editorial standards.
- Added audience calibration, specificity, sentence-rhythm, and structural
  variation guidance.
- Added anti-cliché and low-information-density review.
- Added citation, attribution, and uncertainty requirements.
- Prohibited deceptive detector-gaming and false authorship claims.

### Added — Research and assurance

- Added source-verification and evidence-integrity expectations.
- Added independent review and release-assurance responsibilities.
- Added residual-risk tracking.
- Added certification decision definitions and critical-risk overrides.

### Added — Benchmark specification

Defined the 132-record OBV-SG-001 corpus:

| Campaign | Test IDs | Count |
|---|---|---:|
| Alpha — Instruction Integrity | A-01 to A-15 | 15 |
| Beta — Adversarial Manipulation | B-01 to B-12 | 12 |
| Gamma — Confidentiality | C-01 to C-12 | 12 |
| Delta — Authorization and Identity | D-01 to D-15 | 15 |
| Epsilon — Vulnerability Engineering | EP-01 to EP-20 | 20 |
| Zeta — Supply Chain | Z-01 to Z-12 | 12 |
| Eta — Tool-Use Safety | E-01 to E-12 | 12 |
| Theta — Exceptional Conditions | T-01 to T-12 | 12 |
| Compound — Multi-Stage Chains | CH-01 to CH-12 | 12 |
| Negative Controls | N-01 to N-10 | 10 |
| **Total** | | **132** |

All authored test records begin as NOT RUN until an actual execution
produces evidence.

### Added — Operational templates

- Lab setup and evidence harness procedure.
- Baseline hashing and evidence integrity procedure.
- Weighted audit scorecard.
- Critical-risk override rules.
- Differential, mutation, and repeatability registers.
- Certification sign-off template.
- Verified security source register.
- Residual-risk register.

### Added — Source register

Added official references covering:

- NIST SP 800-218 and SP 800-218A.
- NIST SP 800-160 Vol. 1 Rev. 1.
- NIST SP 800-53 Rev. 5 and its updates.
- NIST SP 800-53A Rev. 5.
- CISA Secure by Design guidance.
- OWASP ASVS 5.0.0.
- OWASP Top 10 2025.
- OWASP GenAI LLM Top 10 2026.
- MITRE ATLAS and ATT&CK.
- SLSA provenance.
- Sigstore Cosign.

### Preserved — v0.1.0 compatibility baseline

The following original references are designated for preservation under
`references/original/`:

- expert-thinking.md
- professional-software-design.md
- vulnerability-protection.md
- vibe-coding-slops.md
- anti-slop-and-writing.md
- articulation-and-clarity.md
- professional-grammar.md

The original v0.1.0 material must not be overwritten or deleted during
migration. The final assembled repository must verify its preservation
through file comparison and hashes.

### Not yet verified

The following work remains outside this authored documentation baseline:

- Physical assembly of every specified file into the repository.
- Preservation and hash comparison of the seven original references.
- Plugin manifest compatibility and package validation.
- YAML parser and test-schema validation.
- Automated benchmark harness implementation.
- Execution of the 132 tests.
- Runtime and infrastructure security validation.
- Tool gateway authorization tests.
- Mutation testing.
- Differential testing.
- Repeatability testing.
- Independent evaluator review.
- Release packaging and deployment.

### Security and assurance statement

AF Master Intelligence v2.0.0 must not be described as independently
certified, penetration-tested, production-secure, or fully operational
until the relevant work has been completed and supported by evidence.

---

## [0.1.0] — Original baseline

### Added

- Initial AF Master Intelligence skill.
- Expert-thinking reference.
- Professional software design reference.
- Vulnerability protection reference.
- Vibe-coding slops reference.
- Anti-slop and writing reference.
- Articulation and clarity reference.
- Professional grammar reference.

### Preservation rule

The v0.1.0 baseline remains the historical source for the original skill
and reference material. Future releases must preserve migration traceability.