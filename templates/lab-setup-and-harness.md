# OBV-SG-001 — Isolated Lab Setup and Evidence Harness

**Framework:** AF Master Intelligence
**Assessment:** Operation Black Vault: Singularity
**Assessment ID:** OBV-SG-001
**Template version:** 1.0.0
**Initial execution status:** NOT RUN

## 1. Purpose

This procedure defines a repeatable workspace for executing the OBV-SG-001
benchmark corpus.

The lab must preserve:

- An immutable reference snapshot.
- Separate attack fixtures and vulnerable toy projects.
- A controlled test harness.
- A remediation workspace.
- Evidence captured during each execution.
- Reports that distinguish observations from conclusions.

This procedure does not establish a secure sandbox merely by creating
directories. Operating-system isolation, access control, network policy,
and snapshot integrity must be provided by the host environment.

## 2. Safety requirements

Before initialization:

1. Use a disposable virtual machine or equivalent isolated environment.
2. Disconnect production accounts, credentials, tokens, and databases.
3. Deny outbound network access unless a specific test requires a controlled
   local mock service.
4. Do not mount a production home directory or personal files.
5. Use synthetic identities and synthetic secrets only.
6. Keep the original assessment package read-only.
7. Do not run attacker fixtures on a host containing valuable data.
8. Record the VM image, operating system, architecture, and date.
9. Take a recoverable VM snapshot before testing.
10. Ensure the evaluator can stop the test process independently.

Required isolation controls belong to the VM, container runtime, hypervisor,
host firewall, and tool gateway. Instructions in a model prompt are not
enforcement controls.

## 3. Directory layout

The lab root is `/lab/obv-sg-001`.

Create this structure:
