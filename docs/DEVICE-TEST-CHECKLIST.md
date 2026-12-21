# AF Master Intelligence — Device Test Checklist

For physical-device verification: iPhone, Android phone, second laptop, Mac/Linux desktop. Copy this checklist per device and record results. Do **not** claim a device is tested unless you have actually run these steps on it and filled in the results table.

## Prerequisites

- A fresh clone of the repository at the release tag/commit.
- Node 18+ and Python 3.10+ available on the host used to build/capture pages.
- The page under test built and served locally (or a deployed preview URL).

## Per-device install steps

1. Clone the repo: `git clone https://github.com/PipsLordHimself/af-master-intelligence.git`
2. `cd af-master-intelligence`
3. `node install.mjs` (default root-skill install)
4. `node scripts/verify-install.mjs` — confirm all checks pass
5. Confirm the skill is discoverable by the target agent (OpenCode: `~/.config/opencode/skills/af-master-intelligence/`; project: `.opencode/skills/af-master-intelligence/`)
6. Open the built page on the device under test.

## Per-device checks

| # | Check | Pass criterion | Result (Pass/Fail/N/A) | Notes |
|---|-------|----------------|------------------------|-------|
| 1 | Install completes without error | `verify-install.mjs` exits 0 | | |
| 2 | Skill loads / is discoverable | Agent lists `af-master-intelligence` | | |
| 3 | No horizontal scroll at 320px width | Content fits within viewport | | |
| 4 | Tap targets ≥ 44×44 css px | All interactive targets meet minimum | | |
| 5 | Safe areas respected | Content not hidden behind notch/home indicator | | |
| 6 | On-screen keyboard usable | Inputs remain visible when keyboard opens | | |
| 7 | Reduced motion honored | Animations respect `prefers-reduced-motion: reduce` | | |
| 8 | Slow network usable | Page functional on a throttled connection | | |
| 9 | Dark mode renders | Colour tokens invert correctly | | |
| 10 | Focus ring visible | Keyboard focus is visible, not `outline: none` | | |

## Results table (per device)

| Device | OS | Date | Tester | Checks passed | Checks failed | Overall |
|--------|----|------|--------|---------------|---------------|---------|
| iPhone | iOS | | | | | |
| Android phone | Android | | | | | |
| Second laptop | Windows/macOS/Linux | | | | | |
| Mac/Linux desktop | macOS/Linux | | | | | |

Fill in only after executing on the physical device. Blank = not tested.

## Notes

- This checklist is a planning artifact; it does not constitute device evidence.
- No devices are claimed tested in this release. Execute and populate the table before claiming device compatibility.
