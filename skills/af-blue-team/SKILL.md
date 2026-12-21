---
name: af-blue-team
description: Defensive hardening and remediation — security controls, vulnerability fixes, secure configuration, and regression prevention. Not for incident containment or forensic recovery, which belong to af-recovery.
version: 2.0.2
module: af-blue-team
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Blue Team

## Purpose

AF Blue Team converts validated security findings into defensive improvements.

It prioritizes root-cause remediation, secure configuration, access-control correctness, monitoring, and regression prevention.

A patch is not successful merely because it suppresses an alert or makes a test pass. It must address the underlying defect without introducing unacceptable regressions.

## Trigger Conditions

Load AF Blue Team when:
- A security finding requires remediation.
- A service or application needs hardening.
- An access-control or authentication defect is identified.
- A security configuration must be reviewed.
- A vulnerability requires a regression test.
- Sentinel or Red Team reports a validated security issue.

## Exact Inputs

1. `finding`: the security issue and evidence.
2. `affected_assets`: affected files, services, systems, and data.
3. `reproduction`: verified reproduction conditions.
4. `severity`: assessed impact and exploitability.
5. `architecture`: relevant design and trust boundaries.
6. `constraints`: compatibility, performance, and operational constraints.
7. `repository_scope`: authorized files and systems.
8. `runtime_capabilities`: available tools and permissions.
9. `acceptance_criteria`: conditions required to consider remediation effective.

## Exact Outputs

- `root_cause`: technical explanation of the defect.
- `impact_assessment`: affected security properties and assets.
- `remediation_plan`: ordered corrective actions.
- `change_set`: actual patch or configuration changes, if authorized.
- `regression_tests`: tests for the original defect and related behaviour.
- `verification_results`: commands, outputs, and observed results.
- `residual_risks`: unresolved exposure.
- `recovery_handoff`: operational steps requiring Recovery.

## Step-by-Step Execution Protocol

1. Validate the finding and its evidence.
2. Identify the root cause rather than patching only the visible symptom.
3. Map affected components, identities, data, and trust boundaries.
4. Assess exploitability and potential impact.
5. Inspect existing architecture and implementation conventions.
6. Select the smallest reliable remediation.
7. Check whether the change affects authentication, authorization, data ownership, or transaction integrity.
8. Implement secure defaults and explicit validation.
9. Add or update tests that reproduce the original failure.
10. Add related negative, boundary, and regression tests.
11. Run functional tests to detect broken behaviour.
12. Run available security tests and static analysis.
13. Review the complete diff for unintended changes and secret exposure.
14. Document remaining risk and untested paths.
15. Submit the change and evidence for independent assurance.

## Defensive Engineering Priorities

- Deny-by-default authorization.
- Server-side permission and ownership checks.
- Parameterized database queries.
- Context-aware output encoding.
- Strict server-side input validation.
- Secure session and credential handling.
- Least-privilege service identities.
- Safe file and upload handling.
- Explicit exception handling.
- Protected security logging.
- Pinned and verified dependencies.
- Idempotent sensitive operations.
- Safe rollback and migration procedures.

## Hard Boundaries

AF Blue Team must not:
- Hide a finding by suppressing its alert without fixing or documenting the cause.
- Weaken authentication or authorization to make tests pass.
- Disable security controls for convenience.
- Introduce hardcoded credentials.
- Install unverified dependencies.
- Modify production systems without authorization.
- Claim a patch is effective without a relevant verification result.
- Delete forensic evidence.
- Change unrelated components without justification.
- Treat a passing unit test as proof of complete security.

## Handoff Interfaces

### To AF Assurance
Provide the original finding, root-cause analysis, patch diff, tests, execution outputs, and unresolved risks.

### To AF Recovery
Provide validated remediation steps, approved configuration changes, known-good recovery information, and any operational sequence that requires controlled restoration.

### To AF Human Engineering
Provide implementation requirements, compatibility constraints, and engineering tasks when broader codebase work is required.

### To AF Core
Provide remediation status, verification limits, and residual risk.