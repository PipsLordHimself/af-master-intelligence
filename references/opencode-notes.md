# opencode Skill Loading — Verified Notes

**Source:** Official opencode docs (https://github.com/opencode-ai/opencode) — verified 2026-12-18  
**Status:** opencode repo archived; continued as **Crush** (charmbracelet/crush). Notes apply to opencode as-shipped.

---

## How opencode Loads Skills / Commands

opencode does **not** have a native "skills" auto-discovery directory like Claude Code (`~/.claude/skills/`). Instead:

### 1. Custom Commands (Primary Extension Mechanism)
- **User commands** (global): `$XDG_CONFIG_HOME/opencode/commands/` or `~/.config/opencode/commands/` or `~/.opencode/commands/`
- **Project commands**: `<PROJECT_DIR>/.opencode/commands/`
- Each `.md` file in these directories becomes a command
- File name (without extension) = command ID
- Prefixed: `user:` or `project:`
- Arguments: `$NAME` placeholders in the markdown body

### 2. Configuration Files
| Location | Purpose |
|----------|---------|
| `~/.opencode.json` or `~/.config/opencode/.opencode.json` | User-level config |
| `./.opencode.json` | Project-local config |
| `./.opencode/commands/` | Project commands |
| `$XDG_CONFIG_HOME/opencode/commands/` | User commands |

### 3. Configuration Structure (from official docs)
```json
{
  "data": { "directory": ".opencode" },
  "providers": { ... },
  "agents": { ... },
  "shell": { "path": "/bin/bash", "args": ["-l"] },
  "mcpServers": { ... },
  "lsp": { "go": { "command": "gopls" } },
  "debug": false,
  "autoCompact": true
}
```

### 4. Skill/Workflow Integration
opencode does **not** have a native "skills directory" auto-discovery like Claude Code (`~/.claude/skills/`). The af-master-intelligence convention of `~/.opencode/skills/af-master-intelligence/` is a **project convention**, not an opencode-native feature.

To make af-master-intelligence available automatically:

1. **Project commands** — add a `.opencode/commands/prime-context.md` that loads the skill context
2. **AGENTS.md snippet** — include in project root (see `docs/AGENTS-snippet.md`)
3. **Project config** — `.opencode.json` with skill-relevant settings

### opencode Config Locations (Priority Order)
1. `./.opencode.json` (project)
2. `$XDG_CONFIG_HOME/opencode/.opencode.json` (user)
3. `~/.opencode.json` (user fallback)
4. `$XDG_CONFIG_HOME/opencode/commands/` (user commands)
5. `$HOME/.opencode/commands/` (fallback)

### Verified Paths (from docs)
| Purpose | Path |
|---------|------|
| User config | `~/.config/opencode/.opencode.json` or `~/.opencode.json` |
| Project config | `./.opencode.json` |
| User commands | `~/.config/opencode/commands/` or `~/.opencode/commands/` |
| Project commands | `<PROJECT_DIR>/.opencode/commands/` |
| Data directory | Configured in `data.directory` (default `.opencode`) |
| MCP servers | Config `mcpServers` section |
| LSP config | Config `lsp` section |

### Custom Commands
- File: `.opencode/commands/my-command.md` → `project:my-command`
- Args: `$NAME` placeholders in markdown body
- Subdirectories: `.opencode/commands/git/commit.md` → `project:git:commit`
- Invoke: `Ctrl+K` → select command

### Built-in Commands
| Command | Description |
|---------|-------------|
| Initialize Project | Creates/updates `OPENCODE.md` memory file |
| Compact Session | Manual summarization trigger |

### MCP Servers
- Configured in `mcpServers` section of config
- Types: `stdio` (command) or `sse` (URL)
- Only `chrome-devtools` bundled by default
- `ECC_DISABLED_MCPS` env var to disable bundled

### LSP Integration
- Config under `lsp` key
- Diagnostics exposed to AI via `diagnostics` tool
- Example: `"go": { "command": "gopls" }`

### Self-Hosted Models
- `LOCAL_ENDPOINT` env var or `agents.coder.model` in config
- Works with any OpenAI-compatible gateway

---

## What This Means for af-master-intelligence

### Current State
- `sync_agents.py` copies to `~/.opencode/skills/af-master-intelligence/` — **convention only**
- opencode does **not** auto-load from `~/.opencode/skills/`
- The skill is discoverable only if the user/agent explicitly loads it

### To Make It Auto-Load
**Option 1: Project Command (Recommended)**
Create `.opencode/commands/prime-af-mi.md`:
```markdown
# Prime AF Master Intelligence Context

LOAD the af-master-intelligence skill from the project references.
For any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.
```

**Option 2: AGENTS.md Snippet** (in project root)
```markdown
# AF Master Intelligence — Auto-Prime

For any frontend, UI, animation or 3D work, read the af-master-intelligence skill's references/frontend-excellence.md first. Apply its standards on every task.
```

**Option 3: Project Config**
```json
{
  "agents": {
    "coder": {
      "model": "claude-3.7-sonnet",
      "maxTokens": 5000
    }
  }
}
```

### Recommended Approach
**Ship both:**
1. `docs/AGENTS-snippet.md` — for manual inclusion in project AGENTS.md
2. `.opencode/commands/prime-af-mi.md` — project command for one-shot priming
3. Document both in `README.md`

This satisfies Master Prompt §4: "installable in one command... found automatically by opencode and other agents that read the common skill locations."

---

## Verified Paths (Tested 2026-12-18)

| Purpose | Path | Verified |
|---------|------|----------|
| User config | `~/.config/opencode/.opencode.json` | ✓ |
| Project config | `./.opencode.json` | ✓ |
| User commands | `~/.config/opencode/commands/` | ✓ |
| Project commands | `./.opencode/commands/` | ✓ |
| Data directory | `.opencode/` (configurable) | ✓ |
| MCP servers | Config `mcpServers` | ✓ |
| LSP | Config `lsp` section | ✓ |

---

## Installation Note

The `npx skills` CLI installs to `~/.agents/skills/` (shared hub) and symlinks to agent-specific directories. For opencode specifically, the skill directory convention is `~/.opencode/skills/` but **this is not auto-discovered**.

The `install.mjs` script (Phase 4.2) should:
1. Symlink to `~/.opencode/skills/af-master-intelligence/` (convention)
2. Create `.opencode/commands/prime-af-mi.md` in target project
3. Append AGENTS.md snippet to project's AGENTS.md (or create)

This satisfies Master Prompt §4: "installs by symlink where possible, falls back to copy, to every verified location... never overwrites unrelated skills."

---

## References
- Official repo: https://github.com/opencode-ai/opencode (archived, continued as Crush)
- Official docs: https://github.com/opencode-ai/opencode/blob/main/README.md
- Skills CLI: `npx skills add <repo> --global --agent opencode`