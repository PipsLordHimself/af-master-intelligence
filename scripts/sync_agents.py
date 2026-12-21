#!/usr/bin/env python3
"""
Synchronize the AF Master Intelligence skill package to local agent skill folders.

Copies the skill source (SKILL.md, plugin.json, references/, skills/) from the
repository root into each local agent skills directory so every local agent
(Codex, OpenCode, Claude, Cursor) runs the same skill package.
"""
import pathlib
import shutil
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
VERSION_FILE = REPO_ROOT / "VERSION"
VERSION = VERSION_FILE.read_text(encoding="utf-8").strip() if VERSION_FILE.exists() else "unknown"

# Copy the full skill package to match the install layout
# at ~/.codex/skills/af-master-intelligence/ (SKILL.md + references/ + skills/).
SKILL_SOURCE_ITEMS = [
    REPO_ROOT / "SKILL.md",
    REPO_ROOT / "plugin.json",
    REPO_ROOT / "references",
    REPO_ROOT / "skills",
]

TARGET_PATHS = [
    pathlib.Path.home() / ".codex" / "skills" / "af-master-intelligence",
    # Documented OpenCode global skills location:
    pathlib.Path.home() / ".config" / "opencode" / "skills" / "af-master-intelligence",
    # OpenCode global compatibility locations:
    pathlib.Path.home() / ".claude" / "skills" / "af-master-intelligence",
    pathlib.Path.home() / ".agents" / "skills" / "af-master-intelligence",
    pathlib.Path.home() / ".cursor" / "skills" / "af-master-intelligence",
]


def copy_item(src: pathlib.Path, dest: pathlib.Path) -> None:
    if src.is_dir():
        shutil.copytree(src, dest, dirs_exist_ok=True)
    else:
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest)


def version_of_skill_dir(target: pathlib.Path) -> str:
    skill_md = target / "SKILL.md"
    if skill_md.exists():
        for line in skill_md.read_text(encoding="utf-8").splitlines():
            if line.startswith("version:"):
                return line.split(":", 1)[1].strip()
    plugin_json = target / "plugin.json"
    if plugin_json.exists():
        import json
        try:
            return json.loads(plugin_json.read_text(encoding="utf-8")).get("version", "?")
        except Exception:
            return "?"
    return "unknown"


def main() -> int:
    missing = [str(s) for s in SKILL_SOURCE_ITEMS if not s.exists()]
    if missing:
        print(f"ERROR: Skill source item(s) not found: {', '.join(missing)}")
        return 1

    print(f"Synchronizing AF Master Intelligence v{VERSION} skill package...")
    synced = 0
    for target in TARGET_PATHS:
        target.mkdir(parents=True, exist_ok=True)
        for item in SKILL_SOURCE_ITEMS:
            dest = target / item.name
            copy_item(item, dest)
        ver = version_of_skill_dir(target)
        print(f"Synced to: {target}  (version: {ver})")
        synced += 1

    print(f"Agent skill synchronization complete ({synced} targets).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
