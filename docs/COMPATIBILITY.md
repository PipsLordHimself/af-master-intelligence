# AF Master Intelligence — Compatibility Matrix

Outcomes recorded per OS × Node version × install mode (copy / symlink / auto). "not tested" means the combination has not been executed and no result is claimed.

## Tested combinations

| OS | Node | Install mode | Result | Date | Notes |
|----|------|--------------|--------|------|-------|
| windows-latest | 26.13.0 (current LTS) | auto (junction→copy fallback) | not tested | — | CI will populate |
| windows-latest | 22 | auto | not tested | — | CI will populate |
| windows-latest | 20 | auto | not tested | — | CI will populate |
| windows-latest | 18 | auto | not tested | — | CI will populate |
| macos-latest | 26.13.0 (current LTS) | auto (symlink→copy fallback) | not tested | — | CI will populate |
| macos-latest | 22 | auto | not tested | — | CI will populate |
| macos-latest | 20 | auto | not tested | — | CI will populate |
| macos-latest | 18 | auto | not tested | — | CI will populate |
| ubuntu-latest | 26.13.0 (current LTS) | auto (symlink→copy fallback) | not tested | — | CI will populate |
| ubuntu-latest | 22 | auto | not tested | — | CI will populate |
| ubuntu-latest | 20 | auto | not tested | — | CI will populate |
| ubuntu-latest | 18 | auto | not tested | — | CI will populate |

## Python

| OS | Python | assemble_and_validate.py --validate-only | Date | Notes |
|----|--------|------------------------------------------|------|-------|
| ubuntu-latest | 3.10 | not tested | — | CI will populate |
| ubuntu-latest | latest | not tested | — | CI will populate |
| windows-latest | 3.10 | not tested | — | CI will populate |
| macos-latest | 3.10 | not tested | — | CI will populate |

## Notes

- Symlinks: `dir` on Linux/macOS, `junction` on Windows. Junctions can be renamed atomically (verified locally); copy fallback is asserted on Windows when symlink creation is blocked.
- Isolated-HOME installs are used in CI so the real user HOME is never mutated.
- Interrupted-install behaviour: staging/backup/recovery is exercised in `tests/install.test.mjs`.
- Populate this table from CI job results after the workflow runs green. Do not backfill "passed" without an observed CI run.
