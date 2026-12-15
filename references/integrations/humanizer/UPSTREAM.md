# Humanizer integration provenance

- Upstream: https://github.com/blader/humanizer
- Skill version: `5.0.0` (from `metadata.version` in `SKILL.md`)
- License: MIT
- Integrated: 2026-12-15
- Installed source used: `C:\Users\Alliy Fadlullah\.agents\skills\humanizer`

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
