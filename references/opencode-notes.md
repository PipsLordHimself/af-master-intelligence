# opencode Skill Loading — Notes from Official Docs

**Source:** https://opencode.ai/docs/ (skills, instructions, commands, config, rules)  
**Date checked:** 2026-12-18  
**Status:** Notes reflect opencode as-shipped. The opencode repo (opencode-ai/opencode) is archived; development continued as Crush (charmbracelet/crush). These notes describe opencode behaviour, not Crush.

---

## How opencode Loads Skills

OpenCode advertises and loads skills from `SKILL.md` files placed in skill directories. A directory containing `SKILL.md` is one skill; the path-derived directory name is the skill ID (case-sensitive). A `description` in frontmatter is required for the model to discover/advertise the skill; skills without one are not advertised. All frontmatter is optional at runtime.

### Directory form (recommended)

```
.opencode/skills/
└── git-release/
    ├── SKILL.md
    ├── scripts/
    │   └── changelog.ts
    └── references/
        └── release-policy.md
```

- Markdown files may also sit at the source root (e.g. `skills/review.md`).
- Hidden files/directories and `node_modules` are skipped.
- Search stops six directories below the source root.

### Discovery locations (in precedence order, lower → higher)

| Scope | Source |
|-------|--------|
| Built-in | built-in skills |
| Global compat | `~/.claude/skills`, then farthest ancestor → current dir |
| Global compat | `~/.agents/skills`, then farthest ancestor → current dir |
| Global | `~/.config/opencode/skills` |
| Project | `.opencode/skills`, farthest ancestor → current dir |
| Project compat | `.claude/skills`, `.agents/skills` |
| Explicit | `skills` array entries in config, in config/array order |

Later-registered sources with the same ID override earlier ones. Avoid duplicate IDs unless you intend to override.

### Global skill directory (documented)

`~/.config/opencode/skills/<skill-id>/SKILL.md` — this is the **documented** global OpenCode skills location.

`~/.opencode/skills/` is **not** a documented opencode skills location. Any use of it is a project convention, observed but not documented.

### Additional sources

Add directories or HTTP catalogs via the `skills` array in any `opencode.json` or `opencode.jsonc`:

```jsonc
{
  "skills": ["./team-skills", "https://example.com/opencode/skills/"]
}
```

## How opencode Loads Commands

Commands are `.md` files (template from body) or JSON entries.

| Scope | Location |
|-------|----------|
| Global | `~/.config/opencode/commands/` |
| Project | `.opencode/commands/` |

File name (minus `.md`) = command ID; nested paths become `group/command`. Only `.md` files are discovered. Project commands take precedence over global, nearer ancestors over farther.

The project command `.opencode/commands/prime-af-mi.md` is valid for af-master-intelligence.

## Configuration Locations

| Scope | Location |
|-------|----------|
| System (machine-wide) | `/etc/opencode` (Windows: `%ProgramData%\opencode`) |
| Global (per-user) | `~/.config/opencode/opencode.json(c)` |
| Project | `./opencode.json(c)` or `./.opencode/opencode.json(c)` |

OpenCode searches from the current directory to the filesystem root, merging farthest → closest; `.opencode` dirs override direct configs at the same level.

`~/.opencode.json` and `./.opencode.json` appear in older community material but are **not** documented as primary opencode config locations; treat them as observed/undocumented.

## AGENTS.md / CLAUDE.md Fallback

OpenCode loads `AGENTS.md` (global `~/.config/opencode/AGENTS.md`, then project and upward-discovered `AGENTS.md` files). In any directory without an `AGENTS.md`, OpenCode reads `CLAUDE.md` instead. A directory's `AGENTS.md` always wins over its `CLAUDE.md`. The `AGENTS.md` auto-prime snippet is the supported project-level priming mechanism for af-master-intelligence.

## What This Means for af-master-intelligence

### Current State

- The installer installs the root skill bundle to `~/.config/opencode/skills/af-master-intelligence/` (documented global OpenCode location) and to project `.opencode/skills/af-master-intelligence/`.
- It also installs to compat locations `~/.claude/skills/` and `~/.agents/skills/` so other agents can discover it.
- `npx skills add --global --agent "*" --skill af-master-intelligence` registers the skill in the shared `~/.agents/skills/` hub.
- `docs/AGENTS-snippet.md` provides the project `AGENTS.md` auto-prime snippet.
- `.opencode/commands/prime-af-mi.md` is created in project installs for one-shot priming.

### opencode Does Not Auto-Load from `~/.opencode/skills/`

OpenCode does **not** auto-discover skills from `~/.opencode/skills/`. That path is a convention used by earlier versions of this skill; it is **observed, not documented**. The documented global location is `~/.config/opencode/skills/`.

## Recommended Priming Approach

Ship all three:
1. `~/.config/opencode/skills/af-master-intelligence/SKILL.md` (global skill, installed by `install.mjs`)
2. `docs/AGENTS-snippet.md` → project `AGENTS.md` (auto-prime on load)
3. `.opencode/commands/prime-af-mi.md` (project command, installed by `install.mjs --project`)

## References

- Skills: https://opencode.ai/docs/skills/ (checked 2026-12-18)
- Instructions / AGENTS.md: https://opencode.ai/docs/instructions/ (checked 2026-12-18)
- Commands: https://opencode.ai/docs/commands/ (checked 2026-12-18)
- Config: https://opencode.ai/docs/config/ (checked 2026-12-18)
- Rules: https://opencode.ai/docs/rules/ (checked 2026-12-18)
- Config schema: https://opencode.ai/config.json
