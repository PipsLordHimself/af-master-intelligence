# ECC integration provenance

- Upstream: https://github.com/affaan-m/ECC
- Package: `ecc-universal@2.2.3`
- Version: `2.2.3`
- License: MIT
- Registry integrity: `sha512-2xDcL0lCJ9O7GTGm5fNqEZuuWsJOkvIi68/QWTho3DbKFta02EoycXFQh7TCrp4M4YFur0vKQOlOon4jgmJ55A==`
- Integrated: 2026-12-15
- Package source used: `C:\Users\Alliy Fadlullah\AppData\Local\npm-cache\_npx\75937596e609f96e\node_modules\ecc-universal`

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
