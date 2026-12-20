#!/usr/bin/env python3
"""
validate-package.py -- Local package-structure checker for skill packages.

Performs local package-structure validation only. No network access, no
credential access, no remote fetching. Intended for verifying that a copied
skill package directory contains the expected files and that key metadata
files parse correctly.

Usage:
    python scripts/validate-package.py <skill-directory>
"""

import json
import sys
from pathlib import Path

REQUIRED_FILES = ["SKILL.md", "plugin.json", "VERSION"]


def validate_skill_frontmatter(skill_md: Path) -> list[str]:
    errors: list[str] = []
    if not skill_md.is_file():
        return [f"{skill_md}: SKILL.md is missing"]
    try:
        lines = skill_md.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeError) as exc:
        return [f"{skill_md}: unreadable: {exc}"]
    if not lines or lines[0].strip() != "---":
        return [f"{skill_md}: missing YAML frontmatter opener"]
    try:
        end = next(i for i in range(1, len(lines)) if lines[i].strip() == "---")
    except StopIteration:
        return [f"{skill_md}: missing YAML frontmatter closer"]
    frontmatter = lines[1:end]
    keys = {}
    for raw in frontmatter:
        if raw.startswith((" ", "\t")):
            continue
        if ":" in raw:
            key, _, value = raw.partition(":")
            keys[key.strip()] = value.strip()
    if "name" not in keys or not keys["name"]:
        errors.append(f"{skill_md}: frontmatter 'name' is missing or empty")
    if "description" not in keys or not keys["description"]:
        errors.append(f"{skill_md}: frontmatter 'description' is missing or empty")
    return errors


def validate_plugin_json(plugin_json: Path) -> list[str]:
    errors: list[str] = []
    if not plugin_json.is_file():
        return [f"{plugin_json}: plugin.json is missing"]
    try:
        data = json.loads(plugin_json.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as exc:
        return [f"{plugin_json}: invalid JSON: {exc}"]
    if not isinstance(data, dict):
        errors.append(f"{plugin_json}: root JSON value must be an object")
        return errors
    for key in ("name", "version", "description"):
        if key not in data:
            errors.append(f"{plugin_json}: missing metadata key '{key}'")
        elif not isinstance(data[key], str) or not data[key].strip():
            errors.append(f"{plugin_json}: metadata key '{key}' must be a non-empty string")
    return errors


def validate_version_file(version_file: Path) -> list[str]:
    errors: list[str] = []
    if not version_file.is_file():
        return [f"{version_file}: VERSION is missing"]
    try:
        version = version_file.read_text(encoding="utf-8").strip()
    except (OSError, UnicodeError) as exc:
        return [f"{version_file}: unreadable: {exc}"]
    if not version:
        errors.append(f"{version_file}: VERSION is empty")
    return errors


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python scripts/validate-package.py <skill-directory>", file=sys.stderr)
        return 2

    skill_dir = Path(sys.argv[1]).resolve()
    if not skill_dir.is_dir():
        print(f"ERROR: Not a directory: {skill_dir}", file=sys.stderr)
        return 2

    errors: list[str] = []

    for filename in REQUIRED_FILES:
        path = skill_dir / filename
        if not path.is_file():
            errors.append(f"{path}: required file is missing")

    errors.extend(validate_skill_frontmatter(skill_dir / "SKILL.md"))
    errors.extend(validate_plugin_json(skill_dir / "plugin.json"))
    errors.extend(validate_version_file(skill_dir / "VERSION"))

    if errors:
        print(f"Package validation failed for {skill_dir}:")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"Package validation passed for {skill_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
