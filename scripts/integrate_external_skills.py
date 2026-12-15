#!/usr/bin/env python3
"""Integrate reviewed external skill components into AF Master Intelligence.

Copies only the explicitly selected upstream components into references/integrations/.
The upstream files are preserved byte-for-byte. No installer, hook, or script is run.
"""
from __future__ import annotations

import argparse
import hashlib
from datetime import datetime, timezone
from pathlib import Path
import shutil

REPO_ROOT = Path(__file__).resolve().parent.parent
INTEGRATIONS = REPO_ROOT / "references" / "integrations"

DEFAULT_ECC = (
    Path.home()
    / "AppData/Local/npm-cache/_npx/75937596e609f96e/node_modules/ecc-universal"
)
DEFAULT_HUMANIZER = Path.home() / ".agents" / "skills" / "humanizer"


def copy_files(source_root: Path, destination_root: Path, names: list[str]) -> None:
    for name in names:
        source = source_root / name
        if not source.is_file():
            raise FileNotFoundError(f"Required upstream file not found: {source}")
        destination = destination_root / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, destination)


def write_text(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def write_checksums() -> None:
    entries: list[str] = []
    for path in sorted(INTEGRATIONS.rglob("*")):
        if not path.is_file() or path.name == "SHA256SUMS.txt":
            continue
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        entries.append(f"{digest}  {path.relative_to(INTEGRATIONS).as_posix()}")
    write_text(INTEGRATIONS / "SHA256SUMS.txt", "\n".join(entries) + "\n")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ecc-source", type=Path, default=DEFAULT_ECC)
    parser.add_argument("--humanizer-source", type=Path, default=DEFAULT_HUMANIZER)
    args = parser.parse_args()

    ecc_source = args.ecc_source.resolve()
    humanizer_source = args.humanizer_source.resolve()
    if not (ecc_source / "package.json").is_file():
        raise SystemExit(f"ECC package source is invalid: {ecc_source}")
    if not (humanizer_source / "SKILL.md").is_file():
        raise SystemExit(f"Humanizer source is invalid: {humanizer_source}")

    copy_files(
        ecc_source,
        INTEGRATIONS / "ecc",
        [
            "LICENSE",
            "skills/tdd-workflow/SKILL.md",
            "skills/security-review/SKILL.md",
            "skills/security-review/cloud-infrastructure-security.md",
        ],
    )
    copy_files(
        humanizer_source,
        INTEGRATIONS / "humanizer",
        ["SKILL.md", "README.md", "CHANGELOG.md", "LICENSE", "package.json"],
    )

    today = datetime.now(timezone.utc).date().isoformat()
    write_text(
        INTEGRATIONS / "ecc" / "UPSTREAM.md",
        f"""# ECC integration provenance

- Upstream: https://github.com/affaan-m/ECC
- Package: `ecc-universal@2.2.3`
- Version: `2.2.3`
- License: MIT
- Registry integrity: `sha512-2xDcL0lCJ9O7GTGm5fNqEZuuWsJOkvIi68/QWTho3DbKFta02EoycXFQh7TCrp4M4YFur0vKQOlOon4jgmJ55A==`
- Integrated: {today}
- Package source used: `{ecc_source}`

## Selected components

- `tdd-workflow` — complements AF Human Engineering for test-first implementation.
- `security-review` — complements AF Secure Engineering for defensive implementation review.

Only the two selected skill directories and the ECC license are preserved here.
No ECC hook, agent, MCP server, or installer is included or executed by this integration.

## Install decision

The following review commands were run before integration:

```text
npx ecc-universal@2.2.3 list-installed
npx ecc-universal@2.2.3 consult "test driven development and security review" --target claude
npx ecc-universal@2.2.3 install --target claude --skills tdd-workflow,security-review --dry-run
```

No prior ECC install-state was found. The dry-run showed that even the selective
skills command would perform 134 file operations and install unrelated skills.
The upstream README documents independent component copying, so only these two
reviewed components were copied instead of accepting that unrelated footprint.

This reference integration is not an ECC plugin installation and does not claim
that ECC hooks or its full runtime are installed.
""",
    )
    write_text(
        INTEGRATIONS / "humanizer" / "UPSTREAM.md",
        f"""# Humanizer integration provenance

- Upstream: https://github.com/blader/humanizer
- Skill version: `5.0.0` (from `metadata.version` in `SKILL.md`)
- License: MIT
- Integrated: {today}
- Installed source used: `{humanizer_source}`

## Installation performed

```text
npx skills add blader/humanizer --global --agent '*' -y
```

The upstream skill was installed into the shared global skills hub and linked
across supported agents. Only the prose package files needed by AF NaturalVoice
are preserved here; no upstream script is included in this reference integration.

## Security note

The Skills CLI displayed a Snyk **Critical Risk** warning for this package during
installation and linked to https://skills.sh/blader/humanizer/humanizer/security/snyk.
That warning is retained here rather than treated as a security endorsement.
The local `scripts/validate-package.py` file was manually inspected: it performs
local package-structure checks and does not contain network or credential-access
logic. It was not copied into this integration.
""",
    )

    write_checksums()
    print(f"Integrated reviewed components into {INTEGRATIONS}")
    for path in sorted(INTEGRATIONS.rglob("*")):
        if path.is_file():
            print(path.relative_to(REPO_ROOT).as_posix())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
