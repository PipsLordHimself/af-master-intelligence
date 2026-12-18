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

1. Loads the `af-master-intelligence` skill (from `~/.config/opencode/skills/af-master-intelligence/` globally, or project-local `.opencode/skills/af-master-intelligence/`; also discoverable via the `npx skills` registry at `~/.agents/skills/`).
2. Reads `references/frontend-excellence.md` for the mandatory order of work
3. Applies the palette, motion, device, and finish-gate standards on every frontend task

---

## One-Command Install

Run this in any project to make the skill available:

```bash
# Clone the repo (or use existing checkout)
git clone https://github.com/PipsLordHimself/af-master-intelligence.git
cd af-master-intelligence

# Install into another project (or run from inside the target project)
node install.mjs --project ../my-app
```

This will:
1. Install a project-local copy/symlink of the skill into `<project>/.codex/skills/`, `<project>/.opencode/skills/`, `<project>/.claude/skills/`, and `<project>/.cursor/skills/` (documented OpenCode location: `.opencode/skills/`).
2. Append the auto-prime snippet to `<project>/AGENTS.md` (or create it)
3. Create a project command `.opencode/commands/prime-af-mi.md` for one-shot priming
4. Run `verify-install.mjs --project <project>` to confirm everything is present

Project mode does not modify global agent directories. Globally, the installer targets `~/.config/opencode/skills/af-master-intelligence/` (OpenCode), `~/.codex/skills/`, `~/.claude/skills/`, and `~/.cursor/skills/`.

---

## Manual Alternative

If you prefer not to run the installer, add this to your project's `.opencode/commands/prime-af-mi.md`:

```markdown
# Prime AF Master Intelligence Context

The af-master-intelligence skill is installed at `.opencode/skills/af-master-intelligence` in this project (documented OpenCode project location). For any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.
```

Then run `node install.mjs --project` from the af-master-intelligence repo root (or `node install.mjs --project <project-dir>`) to install the skill and update `AGENTS.md`.

---

## Verification

After installation, verify the skill is discoverable:

```bash
# From the af-master-intelligence repo root
node scripts/verify-install.mjs

# Globally, OpenCode skills live at ~/.config/opencode/skills/af-master-intelligence/
```

This checks all four agent directories and the global skills registry.