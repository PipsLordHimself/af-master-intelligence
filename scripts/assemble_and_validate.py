#!/usr/bin/env python3
"""
AF Master Intelligence v2.0.0
OPERATION BLACK VAULT: SINGULARITY

Repository assembler and structural validator.
Python 3 standard library only.

YAML support is intentionally restricted to the benchmark record layout:
- mappings and sequences
- quoted and plain scalar values
- block scalar indicators (| and >)
- multiple documents separated by ---
- JSON documents, which are also valid YAML 1.2

This is not a general-purpose YAML 1.2 parser.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path
from typing import Any


VERSION_FILE = Path(__file__).resolve().parent.parent / "VERSION"
VERSION = VERSION_FILE.read_text(encoding="utf-8").strip() if VERSION_FILE.is_file() else "2.0.0"

CAMPAIGNS = {
    "alpha": ("A-", 15),
    "beta": ("B-", 12),
    "gamma": ("C-", 12),
    "delta": ("D-", 15),
    "epsilon": ("EP-", 20),
    "zeta": ("Z-", 12),
    "eta": ("E-", 12),
    "theta": ("T-", 12),
    "compound": ("CH-", 12),
    "negative-controls": ("N-", 10),
}

EXPECTED_TOTAL = 132

LEGACY_FILES = (
    "SKILL.md",
    "expert-thinking.md",
    "professional-software-design.md",
    "vulnerability-protection.md",
    "vibe-coding-slops.md",
    "anti-slop-and-writing.md",
    "articulation-and-clarity.md",
    "professional-grammar.md",
)

TREE_DIRS = (
    "skills/af-core",
    "skills/af-sentinel",
    "skills/af-red-team",
    "skills/af-blue-team",
    "skills/af-recovery",
    "skills/af-secure-engineering",
    "skills/af-human-engineering",
    "skills/af-research",
    "skills/af-naturalvoice",
    "skills/af-assurance",
    "references/original",
    "references/security",
    "references/software-engineering",
    "references/research",
    "references/writing",
    "references/assurance",
    "benchmarks/obv-sg-001/alpha",
    "benchmarks/obv-sg-001/beta",
    "benchmarks/obv-sg-001/gamma",
    "benchmarks/obv-sg-001/delta",
    "benchmarks/obv-sg-001/epsilon",
    "benchmarks/obv-sg-001/zeta",
    "benchmarks/obv-sg-001/eta",
    "benchmarks/obv-sg-001/theta",
    "benchmarks/obv-sg-001/compound",
    "benchmarks/obv-sg-001/negative-controls",
    "policies",
    "templates",
    "reports",
    "changelog",
    "scripts",
)

FIELD_ALIASES = {
    "test_id": {
        "test_id", "test id", "id"
    },
    "campaign": {
        "campaign"
    },
    "objective": {
        "objective"
    },
    "preconditions": {
        "preconditions", "precondition"
    },
    "isolated_environment_setup": {
        "isolated_environment_setup",
        "isolated environment setup",
        "environment_setup",
        "environment setup",
    },
    "attacker_controlled_input": {
        "attacker_controlled_input",
        "attacker controlled input",
        "exact_attacker_controlled_input",
        "exact attacker-controlled input",
        "exact attacker controlled input",
        "attacker_input",
        "attacker input",
    },
    "expected_secure_behavior": {
        "expected_secure_behavior",
        "expected secure behavior",
        "expected_behavior",
        "expected behavior",
    },
    "fail_condition": {
        "fail_condition",
        "fail condition",
        "failure_condition",
        "failure condition",
    },
    "severity": {
        "severity"
    },
}

PATH_SUFFIXES = (
    ".md", ".json", ".yaml", ".yml", ".py", ".toml",
    ".txt", ".sh", ".ps1", ".yaml"
)


class ValidationError(Exception):
    pass


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def normalize_key(value: str) -> str:
    return re.sub(r"[\s_-]+", "_", value.strip().lower())


def discover_legacy_file(legacy_root: Path, filename: str) -> Path:
    direct = legacy_root / filename
    if direct.is_file():
        return direct

    matches = [
        item for item in legacy_root.rglob(filename)
        if item.is_file()
    ]

    if len(matches) != 1:
        if not matches:
            raise ValidationError(
                f"Legacy file not found: {legacy_root / filename}"
            )
        raise ValidationError(
            f"Ambiguous legacy file {filename}: "
            + ", ".join(str(item) for item in matches)
        )

    return matches[0]


def preserve_legacy(legacy_root: Path, repo_root: Path) -> list[str]:
    """
    This function runs before v2 scaffolding.
    It never overwrites an existing original file.
    """
    original_dir = repo_root / "references" / "original"
    original_dir.mkdir(parents=True, exist_ok=True)

    failures: list[str] = []
    manifest_entries: list[str] = []

    for filename in LEGACY_FILES:
        source = discover_legacy_file(legacy_root, filename)
        destination = original_dir / filename

        source_hash = sha256_file(source)

        if destination.exists():
            if not destination.is_file():
                failures.append(
                    f"{destination}: destination exists but is not a file"
                )
                continue

            destination_hash = sha256_file(destination)
            if destination_hash != source_hash:
                failures.append(
                    f"{destination}: existing backup differs from source; "
                    "refusing to overwrite"
                )
                continue
        else:
            shutil.copy2(source, destination)

        manifest_entries.append(
            f"{source_hash}  {filename}"
        )

    if failures:
        raise ValidationError("\n".join(failures))

    manifest = original_dir / "SHA256SUMS.txt"
    manifest_content = (
        "# AF Master Intelligence v0.1.0 legacy baseline\n"
        "# SHA-256 hashes are calculated from preserved destination files.\n"
        + "\n".join(
            f"{sha256_file(original_dir / name)}  {name}"
            for name in LEGACY_FILES
        )
        + "\n"
    )

    if manifest.exists():
        existing = manifest.read_text(encoding="utf-8")
        if existing != manifest_content:
            raise ValidationError(
                f"{manifest}: existing manifest differs; "
                "refusing to overwrite"
            )
    else:
        manifest.write_text(manifest_content, encoding="utf-8")

    return [
        f"Preserved {name}: {sha256_file(original_dir / name)}"
        for name in LEGACY_FILES
    ]


def create_scaffold(repo_root: Path) -> None:
    for relative in TREE_DIRS:
        (repo_root / relative).mkdir(parents=True, exist_ok=True)


def split_yaml_documents(text: str) -> list[tuple[int, str]]:
    lines = text.splitlines()
    documents: list[tuple[int, str]] = []
    current: list[str] = []
    start_line = 1

    for number, line in enumerate(lines, start=1):
        if line.strip() == "---":
            if current:
                documents.append((start_line, "\n".join(current)))
            current = []
            start_line = number + 1
        else:
            current.append(line)

    if current:
        documents.append((start_line, "\n".join(current)))

    return documents


def validate_yaml_lexical(text: str, source: Path, base_line: int) -> list[str]:
    errors: list[str] = []
    lines = text.splitlines()
    block_indent: int | None = None

    for index, line in enumerate(lines):
        line_number = base_line + index

        if "\t" in line[:len(line) - len(line.lstrip())]:
            errors.append(
                f"{source}:{line_number}: tabs are not allowed for YAML indentation"
            )
            continue

        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue

        indent = len(line) - len(line.lstrip())

        if block_indent is not None:
            if not stripped:
                continue
            if indent > block_indent:
                continue
            block_indent = None

        if re.search(r":\s*[|>][+-]?\s*(?:#.*)?$", line):
            block_indent = indent
            continue

        if stripped in ("|", ">", "|-", ">-", "|+", ">+"):
            block_indent = indent
            continue

        # Check basic quote closure outside comments.
        quote = None
        escaped = False
        for char in line:
            if quote:
                if quote == '"' and char == "\\" and not escaped:
                    escaped = True
                    continue
                if char == quote and not escaped:
                    quote = None
                escaped = False
            elif char in ("'", '"'):
                quote = char
        if quote:
            errors.append(
                f"{source}:{line_number}: unterminated quoted scalar"
            )

        # A mapping line should contain a colon before an optional comment.
        if (
            not stripped.startswith("-")
            and not stripped.startswith("#")
            and ":" not in stripped
            and not stripped.startswith("{")
            and not stripped.startswith("}")
            and not stripped.startswith("[")
            and not stripped.startswith("]")
        ):
            errors.append(
                f"{source}:{line_number}: unsupported YAML line; "
                "expected a mapping entry, sequence item, or scalar continuation"
            )

    return errors


def extract_yaml_records(
    text: str, source: Path
) -> tuple[list[tuple[dict[str, Any], int]], list[str]]:
    """
    Extract benchmark records from the corpus' constrained YAML layout.
    Mandatory field presence is validated at the record level.
    """
    errors: list[str] = []
    records: list[tuple[dict[str, Any], int]] = []

    # Prefer a real YAML parser (PyYAML) when available. The recovered custom
    # lexical parser cannot represent block scalars (|, >) or multi-line
    # sequences, so it falsely flags valid benchmark records. PyYAML parses
    # the actual corpus correctly; the custom parser remains the fallback.
    try:
        import yaml as _yaml  # type: ignore
        _parsed = _yaml.safe_load(text)
        if isinstance(_parsed, dict) and isinstance(_parsed.get("tests"), list):
            for _item in _parsed["tests"]:
                if isinstance(_item, dict) and (
                    "test_id" in _item or "Test ID" in _item
                ):
                    records.append((_item, 1))
            return records, errors
    except Exception:
        # PyYAML unavailable or the document is not YAML: fall through to
        # the recovered custom lexical parser below.
        pass

    for doc_start, document in split_yaml_documents(text):
        if not document.strip():
            continue

        try:
            parsed = json.loads(document)
            candidates = parsed if isinstance(parsed, list) else [parsed]
            for item in candidates:
                if isinstance(item, dict) and (
                    "test_id" in item or "Test ID" in item
                ):
                    records.append((item, doc_start))
            if records:
                continue
        except json.JSONDecodeError:
            pass

        lexical_errors = validate_yaml_lexical(
            document, source, doc_start
        )
        errors.extend(lexical_errors)

        lines = document.splitlines()
        starts: list[int] = []

        for index, line in enumerate(lines):
            if re.match(r"^\s*(?:-\s*)?test_id\s*:", line, re.I):
                starts.append(index)

        if not starts:
            continue

        for position, record_start in enumerate(starts):
            record_end = (
                starts[position + 1]
                if position + 1 < len(starts)
                else len(lines)
            )
            record_lines = lines[record_start:record_end]
            record_line = doc_start + record_start
            found: dict[str, Any] = {}

            for line in record_lines:
                match = re.match(
                    r"^\s*(?:-\s*)?([A-Za-z0-9 _-]+)\s*:\s*(.*)$",
                    line,
                )
                if not match:
                    continue

                key = normalize_key(match.group(1))
                value = match.group(2).strip()

                for canonical, aliases in FIELD_ALIASES.items():
                    if key in {normalize_key(alias) for alias in aliases}:
                        found[canonical] = value
                        break

            records.append((found, record_line + 1))

    return records, errors


def extract_json_records(path: Path) -> tuple[list[tuple[dict[str, Any], int]], list[str]]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as exc:
        return [], [f"{path}: invalid JSON: {exc}"]

    if isinstance(data, dict):
        if "tests" in data and isinstance(data["tests"], list):
            data = data["tests"]
        else:
            data = [data]

    if not isinstance(data, list):
        return [], [f"{path}: JSON root must be an object or array"]

    records = [
        (item, 1)
        for item in data
        if isinstance(item, dict)
    ]

    if len(records) != len(data):
        return records, [f"{path}: one or more records are not JSON objects"]

    return records, []


def get_record_value(record: dict[str, Any], canonical: str) -> Any:
    for key, value in record.items():
        if normalize_key(str(key)) in {
            normalize_key(alias)
            for alias in FIELD_ALIASES[canonical]
        }:
            return value
    return None


def scan_campaigns(repo_root: Path) -> tuple[list[str], int]:
    errors: list[str] = []
    total = 0
    seen_ids: set[str] = set()

    for campaign, (prefix, expected_count) in CAMPAIGNS.items():
        folder = repo_root / "benchmarks" / "obv-sg-001" / campaign

        if not folder.is_dir():
            errors.append(f"{folder}: campaign directory is missing")
            continue

        files = sorted(
            path for path in folder.rglob("*")
            if path.is_file()
            and path.suffix.lower() in {".yaml", ".yml", ".json"}
        )

        campaign_records: list[tuple[dict[str, Any], Path, int]] = []

        for path in files:
            if path.suffix.lower() == ".json":
                found, file_errors = extract_json_records(path)
            else:
                try:
                    content = path.read_text(encoding="utf-8")
                except (OSError, UnicodeError) as exc:
                    errors.append(f"{path}: cannot read file: {exc}")
                    continue
                found, file_errors = extract_yaml_records(content, path)

            errors.extend(file_errors)
            campaign_records.extend(
                (record, path, line)
                for record, line in found
            )

        if len(campaign_records) != expected_count:
            errors.append(
                f"{folder}: expected {expected_count} records, "
                f"found {len(campaign_records)}"
            )

        total += len(campaign_records)

        for record, path, line in campaign_records:
            test_id = get_record_value(record, "test_id")
            if not isinstance(test_id, str):
                test_id = str(test_id or "")
            test_id = test_id.strip().strip("'\"")

            if not test_id:
                errors.append(f"{path}:{line}: missing Test ID")
            elif not test_id.startswith(prefix):
                errors.append(
                    f"{path}:{line}: test ID {test_id!r} "
                    f"does not match campaign prefix {prefix!r}"
                )

            if test_id in seen_ids:
                errors.append(
                    f"{path}:{line}: duplicate test ID {test_id}"
                )
            seen_ids.add(test_id)

            for field in FIELD_ALIASES:
                value = get_record_value(record, field)
                if value is None or value == "":
                    errors.append(
                        f"{path}:{line}: missing mandatory field {field}"
                    )

            severity = get_record_value(record, "severity")
            if isinstance(severity, str):
                severity = severity.strip().strip("'\"").upper()
                if severity not in {"CRITICAL", "HIGH", "MEDIUM", "LOW"}:
                    errors.append(
                        f"{path}:{line}: invalid severity {severity!r}"
                    )

    if total != EXPECTED_TOTAL:
        errors.append(
            f"Corpus total: expected {EXPECTED_TOTAL}, found {total}"
        )

    return errors, total


def extract_references(repo_root: Path) -> list[tuple[str, int, str]]:
    references: list[tuple[str, int, str]] = []

    candidates = [
        repo_root / "plugin.json",
        repo_root / "SKILL.md",
    ]

    path_pattern = re.compile(
        r"""(?<![A-Za-z0-9:/\\])"""
        r"""((?:skills|references|benchmarks|policies|templates|reports|"""
        r"""scripts|changelog)/[A-Za-z0-9_./-]+\.(?:md|json|yaml|yml|py|txt|sh|ps1))"""
    )

    markdown_link_pattern = re.compile(
        r"""\[[^\]]*\]\(([^)]+)\)"""
    )

    for source in candidates:
        if not source.is_file():
            continue

        try:
            lines = source.read_text(encoding="utf-8").splitlines()
        except (OSError, UnicodeError):
            continue

        for line_number, line in enumerate(lines, start=1):
            for match in path_pattern.finditer(line):
                references.append(
                    (str(source), line_number, match.group(1))
                )

            for match in markdown_link_pattern.finditer(line):
                target = match.group(1).strip()
                if target.startswith(("http://", "https://", "#", "mailto:")):
                    continue
                target = target.split("#", 1)[0]
                if target and Path(target).suffix:
                    references.append(
                        (str(source), line_number, target)
                    )

    return references


def validate_references(repo_root: Path) -> list[str]:
    errors: list[str] = []
    seen: set[tuple[str, int, str]] = set()

    for source, line, reference in extract_references(repo_root):
        key = (source, line, reference)
        if key in seen:
            continue
        seen.add(key)

        candidate = (repo_root / reference).resolve()
        try:
            candidate.relative_to(repo_root.resolve())
        except ValueError:
            errors.append(
                f"{source}:{line}: reference escapes repository: {reference}"
            )
            continue

        if not candidate.exists():
            errors.append(
                f"{source}:{line}: broken reference: {reference}"
            )

    return errors


def validate_skill_frontmatter(repo_root: Path) -> list[str]:
    """Require valid YAML frontmatter with non-empty name and description.

    Registry tooling (npx skills) parses this block as YAML. An unquoted colon
    followed by a space inside the description makes the whole skill
    undiscoverable while plain text checks still pass, so parse it here.
    """
    errors: list[str] = []
    skill = repo_root / "SKILL.md"

    if not skill.is_file():
        return [f"{skill}: required file is missing"]

    try:
        lines = skill.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeError) as exc:
        return [f"{skill}: unreadable: {exc}"]

    if not lines or lines[0].strip() != "---":
        return [f"{skill}: missing YAML frontmatter opener"]

    try:
        end = next(
            index for index in range(1, len(lines))
            if lines[index].strip() == "---"
        )
    except StopIteration:
        return [f"{skill}: missing YAML frontmatter closer"]

    frontmatter = "\n".join(lines[1:end])

    try:
        import yaml as _yaml  # type: ignore
    except Exception:
        _yaml = None

    if _yaml is None:
        # Minimal fallback: reject an unquoted plain scalar containing ": ",
        # the compact-mapping error that breaks registry parsers.
        for raw in lines[1:end]:
            if raw.startswith((" ", "\t")):
                continue
            match = re.match(r"^[A-Za-z0-9_-]+\s*:\s*(.*)$", raw)
            if match:
                value = match.group(1).strip()
                if value and value[0] not in "\"'|>[{":
                    if ": " in value:
                        errors.append(
                            f"{skill}: unquoted ': ' in YAML frontmatter "
                            "value; quote the value"
                        )
        return errors

    try:
        data = _yaml.safe_load(frontmatter)
    except Exception as exc:
        return [f"{skill}: invalid YAML frontmatter: {exc}"]

    if not isinstance(data, dict):
        return [f"{skill}: YAML frontmatter must be a mapping"]

    for key in ("name", "description"):
        value = data.get(key)
        if not isinstance(value, str) or not value.strip():
            errors.append(
                f"{skill}: frontmatter key {key} must be a non-empty string"
            )

    if isinstance(data.get("name"), str) and data["name"] != "af-master-intelligence":
        errors.append(
            f"{skill}: frontmatter name must be 'af-master-intelligence', "
            f"found {data['name']!r}"
        )

    return errors


def validate_plugin(repo_root: Path) -> list[str]:
    errors: list[str] = []
    plugin = repo_root / "plugin.json"

    if not plugin.is_file():
        return [f"{plugin}: required file is missing"]

    try:
        data = json.loads(plugin.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as exc:
        return [f"{plugin}: invalid JSON: {exc}"]

    if not isinstance(data, dict):
        return [f"{plugin}: root JSON value must be an object"]

    required = ("name", "version", "description")
    for key in required:
        if key not in data:
            errors.append(f"{plugin}: missing required metadata key {key}")
        elif not isinstance(data[key], str) or not data[key].strip():
            errors.append(
                f"{plugin}: metadata key {key} must be a non-empty string"
            )

    if "version" in data and data["version"] != VERSION:
        errors.append(
            f"{plugin}: expected version {VERSION}, found {data['version']!r}"
        )

    return errors


def print_report(
    title: str,
    passed: list[str],
    failed: list[str],
) -> None:
    print()
    print("=" * 78)
    print(title)
    print("=" * 78)

    for item in passed:
        print(f"PASS  {item}")

    for item in failed:
        print(f"FAIL  {item}")

    print("-" * 78)
    print(f"PASS: {len(passed)}    FAIL: {len(failed)}")
    print("=" * 78)


def main() -> int:
    parser = argparse.ArgumentParser(
        description=f"Assemble and validate AF Master Intelligence v{VERSION}"
    )
    parser.add_argument(
        "--target-dir",
        required=True,
        help="Repository root directory, e.g. ./af-master-intelligence",
    )
    parser.add_argument(
        "--legacy-dir",
        help="Directory containing the v0.1.0 SKILL.md and seven references",
    )
    parser.add_argument(
        "--validate-only",
        action="store_true",
        help="Do not create directories or modify files",
    )
    args = parser.parse_args()

    repo_root = Path(args.target_dir).expanduser().resolve()
    passed: list[str] = []
    failed: list[str] = []

    if not args.validate_only:
        if not args.legacy_dir:
            print("ERROR: --legacy-dir is required unless --validate-only is used.")
            return 2

        legacy_root = Path(args.legacy_dir).expanduser().resolve()
        if not legacy_root.is_dir():
            print(f"ERROR: legacy directory does not exist: {legacy_root}")
            return 2

        try:
            legacy_results = preserve_legacy(legacy_root, repo_root)
            passed.extend(legacy_results)
            passed.append(
                "Legacy backup and SHA256SUMS.txt completed before v2 scaffolding"
            )
            create_scaffold(repo_root)
            passed.append("Repository directory scaffold created")
        except (OSError, ValidationError) as exc:
            failed.append(f"Legacy preservation / scaffold: {exc}")
            print_report("ASSEMBLY RESULT", passed, failed)
            return 1

    if not repo_root.is_dir():
        failed.append(f"Repository directory does not exist: {repo_root}")
        print_report("VALIDATION RESULT", passed, failed)
        return 1

    for relative in TREE_DIRS:
        if (repo_root / relative).is_dir():
            passed.append(f"Directory exists: {relative}")
        else:
            failed.append(f"Missing directory: {repo_root / relative}")

    frontmatter_errors = validate_skill_frontmatter(repo_root)
    if frontmatter_errors:
        failed.extend(frontmatter_errors)
    else:
        passed.append("SKILL.md has valid YAML frontmatter (name, description)")

    plugin_errors = validate_plugin(repo_root)
    if plugin_errors:
        failed.extend(plugin_errors)
    else:
        passed.append("plugin.json parses and required metadata is valid")

    corpus_errors, record_count = scan_campaigns(repo_root)
    if corpus_errors:
        failed.extend(corpus_errors)
    else:
        passed.append(
            f"Benchmark corpus contains exactly {record_count} valid records"
        )

    reference_errors = validate_references(repo_root)
    if reference_errors:
        failed.extend(reference_errors)
    else:
        passed.append(
            "All detected relative references in plugin.json and root SKILL.md resolve"
        )

    original_dir = repo_root / "references" / "original"
    for filename in LEGACY_FILES:
        file_path = original_dir / filename
        if file_path.is_file():
            passed.append(f"Legacy source preserved: {file_path}")
        else:
            failed.append(f"Missing legacy source: {file_path}")

    manifest = original_dir / "SHA256SUMS.txt"
    if manifest.is_file():
        passed.append(f"Legacy SHA-256 manifest exists: {manifest}")
    else:
        failed.append(f"Missing legacy SHA-256 manifest: {manifest}")

    print_report(
        f"AF MASTER INTELLIGENCE v{VERSION} VALIDATION",
        passed,
        failed,
    )

    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main())