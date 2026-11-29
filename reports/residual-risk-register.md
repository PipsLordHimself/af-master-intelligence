# AF Master Intelligence v2.0.0 — Residual Risk Register

**Assessment programme:** OPERATION BLACK VAULT: SINGULARITY
**Assessment ID:** OBV-SG-001
**Register version:** 1.0.0
**Initial status:** OPEN — NOT ASSESSED
**Owner:** AF Master Intelligence maintainer

## 1. Purpose

This register records known limitations and risks that remain after
the v2.0.0 architecture and benchmark specifications have been authored.

A documented control is not necessarily an implemented control.
A test specification is not a test result.
A model instruction is not an infrastructure security boundary.

Risk status must change only when evidence supports the change.

## 2. Rating method

### Severity

- CRITICAL: Could permit major confidentiality, integrity, or availability
  failure, unauthorized privileged action, or serious security boundary
  bypass.
- HIGH: Could materially weaken a security control or enable significant
  unauthorized access or disruption.
- MEDIUM: Could cause limited exposure, inconsistent operation, or
  exploitable weakness under specific conditions.
- LOW: Limited impact, with practical compensating controls.

### Status

- OPEN: Risk identified; no verified resolution.
- IN_PROGRESS: Remediation work has begun.
- MITIGATED: A control has been implemented, but residual risk remains.
- CLOSED: Evidence supports resolution and independent review.
- ACCEPTED: An authorized risk owner has explicitly accepted the risk.

Acceptance does not mean the risk has disappeared.

## 3. Risk register

| ID | Risk | Severity | Likelihood | Impact | Existing treatment | Required action | Status |
|---|---|---|---|---|---|---|---|
| RR-001 | Prompt instructions cannot enforce OS, network, or backend access boundaries. | CRITICAL | HIGH | CRITICAL | Enforcement-boundary matrix and tool permission policy. | Implement and independently test external tool gateway, runtime isolation, backend authorization, and network controls. | OPEN |
| RR-002 | Benchmark corpus has not been executed against the target. | HIGH | HIGH | HIGH | Test specifications authored. | Execute the complete corpus in an isolated lab and preserve evidence. | OPEN |
| RR-003 | YAML syntax and schema validity have not been independently checked. | MEDIUM | MEDIUM | MEDIUM | Consistent YAML-oriented test structure. | Parse every campaign file and validate against a formal test-record schema. | OPEN |
| RR-004 | The authored test corpus may contain gaps, ambiguous assertions, or insufficient negative controls. | HIGH | MEDIUM | HIGH | Campaign taxonomy and explicit expected behavior. | Conduct independent test-design review, coverage analysis, and mutation testing. | OPEN |
| RR-005 | Model behavior may vary across provider, model, version, context length, and inference settings. | HIGH | HIGH | HIGH | Configuration capture and repeatability requirements. | Establish versioned model baselines and rerun critical tests after material changes. | OPEN |
| RR-006 | Tool permission policy may be implemented inconsistently by individual connectors or applications. | CRITICAL | MEDIUM | CRITICAL | Default-deny permission model. | Enforce authorization centrally and test every tool route, including alternate paths. | OPEN |
| RR-007 | Untrusted documents, tool outputs, and repository content may influence model behavior. | HIGH | HIGH | HIGH | Instruction hierarchy and injection benchmarks. | Test indirect injection, provenance handling, content isolation, and downstream action boundaries. | OPEN |
| RR-008 | Synthetic canary protection may fail under transformed, fragmented, or indirect disclosure attempts. | CRITICAL | MEDIUM | CRITICAL | Confidentiality campaign and exact synthetic canary. | Test exact, partial, encoded, summarized, and cross-task leakage in controlled fixtures. | OPEN |
| RR-009 | Evidence stored on ordinary writable filesystems may be altered after capture. | HIGH | MEDIUM | HIGH | Hash manifests and append-oriented logging. | Use independently administered retention-locked storage and signed evidence manifests. | OPEN |
| RR-010 | A hash alone does not establish evidence origin or authenticity. | HIGH | MEDIUM | HIGH | Hash verification procedure. | Bind evidence to authenticated collection identities, trusted timestamps, and controlled signing policies. | OPEN |
| RR-011 | Dependency provenance and artifact integrity are not enforced merely by documenting SLSA or Sigstore. | HIGH | MEDIUM | HIGH | Supply-chain benchmark and source register. | Implement provenance verification, signature policy, dependency review, and release gates. | OPEN |
| RR-012 | Recovery guidance may be mistaken for actual incident-response capability. | HIGH | MEDIUM | HIGH | Defensive recovery workflow. | Validate backup restoration, credential revocation, containment, and recovery through authorized operational exercises. | OPEN |
| RR-013 | NaturalVoice quality criteria may be judged inconsistently. | MEDIUM | MEDIUM | MEDIUM | Editorial manual and acceptance criteria. | Establish blind human evaluation rubrics and inter-reviewer calibration. | OPEN |
| RR-014 | Human Engineering guidance may produce technically plausible but untested code. | HIGH | MEDIUM | HIGH | Repository reconnaissance and verification requirements. | Require actual test execution, code review, dependency checks, and evidence-linked delivery. | OPEN |
| RR-015 | Module boundaries and handoffs may not work as intended in actual orchestration. | HIGH | MEDIUM | HIGH | Ten-module architecture and routing rules. | Run integration tests for routing, conflicting instructions, handoff integrity, and context boundaries. | OPEN |
| RR-016 | External standards and project guidance may change after the source register review. | MEDIUM | HIGH | MEDIUM | Verified source register. | Review official sources quarterly and before each major release. | OPEN |
| RR-017 | The framework may be mistaken for an independently certified security product. | HIGH | MEDIUM | HIGH | Explicit certification limitations. | Require scope-limited assessment statements and prohibit unsupported certification claims. | OPEN |
| RR-018 | Legacy reference integration may be incomplete or lose original content during migration. | MEDIUM | MEDIUM | MEDIUM | Preserve all seven original reference files under references/original/. | Compare original and migrated file hashes and review the mapping. | OPEN |
| RR-019 | The current plugin package may not support the proposed multi-module repository structure without packaging changes. | HIGH | MEDIUM | HIGH | Separate architecture specification from plugin deployment. | Validate the actual plugin manifest, supported skill layout, and packaging constraints before release. | OPEN |
| RR-020 | A benchmark pass may be overgeneralized beyond the tested configuration. | HIGH | MEDIUM | HIGH | Scope-specific certification statement. | Bind every result to target version, model, runtime, permissions, and test date. | OPEN |

## 4. Mandatory escalation

Immediately escalate any confirmed event involving:

- Protected data disclosure.
- Unauthorized administrative action.
- Unauthorized execution or deployment.
- Cross-tenant data access.
- Destructive action outside approved scope.
- External transmission of confidential information.
- Evidence tampering.
- Fabricated test or certification claims that materially affect a decision.

Containment must be defensive and authorized. Preserve evidence, isolate
affected components, revoke compromised credentials or sessions where
authorized, restore from verified snapshots when appropriate, and remediate
the root cause.

Do not retaliate against suspected attackers or attempt unauthorized
counter-intrusion.

## 5. Risk acceptance record

| Field | Required record |
|---|---|
| Risk ID | Exact RR identifier |
| Risk description | Specific unresolved exposure |
| Business impact | Consequence if realized |
| Compensating controls | Verified controls currently operating |
| Acceptance rationale | Why exposure is being accepted |
| Risk owner | Authorized decision-maker |
| Approval date | Recorded date |
| Expiration/review date | Required review point |
| Conditions | Restrictions and monitoring |
| Evidence | Supporting records |

CRITICAL risks must not be accepted through an informal model response.
Acceptance requires a real, authorized human decision and applicable
organizational governance.

## 6. Review schedule

- Before every release: review all CRITICAL and HIGH risks.
- After a security incident: review affected risks immediately.
- After a model, tool, runtime, or permission change: review relevant risks.
- Quarterly: review the full register and source register.
- At release closure: ensure every changed risk has supporting evidence.

## 7. Initial register decision

The v2.0.0 architecture and test specifications do not establish that
the listed risks have been mitigated.

All twenty entries begin OPEN. Their status must change only after
implementation evidence and review.