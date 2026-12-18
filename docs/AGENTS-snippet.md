# AF Master Intelligence — Auto-Prime Snippet

Add this to your project's `AGENTS.md` (or `.opencode/AGENTS.md`) to auto-prime the skill:

---

```markdown
# AF Master Intelligence — Auto-Prime

For any frontend, UI, animation or 3D work, read the af-master-intelligence skill's `references/frontend-excellence.md` first. Apply its standards on every task.
```

---

## How It Works

When an agent loads this project, it reads `AGENTS.md` and sees this directive. The agent then:

1. Loads the `af-master-intelligence` skill (from `~/.opencode/skills/af-master-intelligence/` or project-local `.opencode/skills/af-master-intelligence/`)
2. Reads `references/frontend-excellence.md` for the mandatory order of work
3. Applies the palette, motion, device, and finish-gate standards on every frontend task

---

## One-Command Install

Run this in any project to make the skill available:

```bash
# Clone the repo (or use existing checkout)
git clone https://github.com/PipsLordHimself/af-master-intelligence.git
cd af-master-intelligence

# Run the installer (cross-platform, idempotent)
node install.mjs --project
```

This will:
1. Symlink the skill to your local agent directories (`~/.codex/skills/`, `~/.opencode/skills/`, `~/.claude/skills/`, `~/.cursor/skills/`)
2. Append this snippet to your project's `AGENTS.md` (or create it)
3. Create a project command `.opencode/commands/prime-af-mi.md` for one-shot priming
4. Run verification to confirm everything is linked correctly

---

## Manual Alternative

If you prefer not to run the installer, add this to your project's `.opencode/commands/prime-af-mi.md`:

```markdown
# Prime AF Master Intelligence Context

LOAD the af-master-intelligence skill from the project references.
For any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.
```

Then run `node install.mjs --project` from the af-master-intelligence repo root to symlink the skill and update your `AGENTS.md`.

---

## Verification

After installation, verify the skill is discoverable:

```bash
# From the af-master-intelligence repo root
node scripts/verify-install.mjs
```

This checks all four agent directories and the global skills registry.