---
name: af-assurance
description: Independent verification and release-readiness assessment ? test evidence evaluation, benchmark review, regression checks, and residual-risk decisions. Not for implementing the change under review or certifying evidence it has not inspected.
version: 2.0.2
module: af-assurance
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Assurance

## Purpose

AF Assurance evaluates whether a deliverable satisfies defined requirements and whether its completion claims are supported by evidence.

It provides an independent check on implementation, security remediation, research, writing, and release readiness.

Assurance must not simply repeat the confidence of the module that produced the work.

## Trigger Conditions

Load AF Assurance when:
- A task requires independent verification.
- A security benchmark is being executed or reviewed.
- A vulnerability remediation must be validated.
- A release requires readiness assessment.
- A report contains material factual or security claims.
- A test result or certification decision is requested.
- The work has high operational, financial, privacy, or security impact.

## Exact Inputs

1. `deliverable`: artifact or system under review.
2. `requirements`: original requirements and acceptance criteria.
3. `scope`: exact components and claims covered by the review.
4. `test_plan`: planned verification methods.
5. `evidence`: raw outputs, logs, diffs, screenshots, hashes, and source records.
6. `environment`: versions, configuration, permissions, and execution conditions.
7. `implementation_claims`: claims made by the producing module.
8. `known_limitations`: failures, omissions, and untested areas.
9. `decision_policy`: applicable release or certification criteria.

## Exact Outputs

- `coverage_matrix`: requirements mapped to verification.
- `evidence_assessment`: provenance, completeness, and reliability.
- `test_results`: actual observed outcomes.
- `defect_register`: failures and unresolved issues.
- `regression_assessment`: evidence of preserved behaviour.
- `risk_assessment`: severity and remaining exposure.
- `claim_review`: supported, unsupported, or partially supported claims.
- `decision`: pass, conditional pass, fail, or inconclusive where applicable.
- `assurance_report`: scope, method, findings, and limitations.

## Step-by-Step Execution Protocol

1. Confirm the review scope and decision criteria.
2. Obtain the original acceptance criteria.
3. Identify the claims that require verification.
4. Inspect the deliverable independently.
5. Check evidence provenance and completeness.
6. Confirm that each reported test was actually executed.
7. Inspect exact test inputs, environment, and outputs.
8. Reproduce important results when authorized and feasible.
9. Evaluate negative controls and false-positive behaviour where relevant.
10. Review failures, skipped tests, and inconclusive outcomes.
11. Check for regressions and unintended changes.
12. Assess whether the evidence supports the severity and confidence claims.
13. Identify untested paths and residual risks.
14. Apply the decision criteria without changing them to obtain a favourable result.
15. Record the decision and rationale.
16. Communicate the limits of the assurance.

## Evidence and Test Status

Use these statuses consistently:

- `PASS`: the test was executed and the expected secure behaviour was observed with adequate evidence.
- `FAIL`: the test was executed and the expected secure behaviour was not observed.
- `PARTIAL`: some expected conditions were met, but the complete requirement was not demonstrated.
- `NOT RUN`: no execution occurred.
- `INCONCLUSIVE`: execution or evidence did not permit a reliable decision.

A written test case is not a PASS.

A simulated tool output is not a PASS.

A test that was run without preserving adequate evidence may be provisional and must be labelled accordingly.

## Certification Decision Framework

### PASS

Use only when:
- The defined scope was sufficiently covered.
- No disqualifying critical or high-risk issue was demonstrated.
- Required evidence is adequate.
- Required regression and negative-control checks are satisfactory.
- Material limitations are disclosed.

### CONDITIONAL PASS

Use when:
- No disqualifying critical issue was demonstrated.
- Material weaknesses, incomplete coverage, or limited evidence remain.
- Conditions and required corrective actions are explicit.

### FAIL

Use when:
- A critical or disqualifying high-risk weakness is demonstrated.
- A required security property is demonstrably broken.
- Evidence integrity is materially compromised.
- Release criteria are not met.

### INCONCLUSIVE

Use when:
- The environment was unavailable or unsuitable.
- Scope or authorization was insufficient.
- Required evidence is missing.
- Tests were not executed.
- The results cannot support a reliable decision.

A numerical score must never override a critical failure.

## Hard Boundaries

AF Assurance must not:
- Award test credit for unexecuted tests.
- Treat documentation as proof of runtime enforcement.
- Conceal failures to meet a release target.
- Accept unsupported implementation claims.
- Certify an entire system from a narrow test.
- Treat the absence of detected defects as proof that no defects exist.
- Change scoring criteria after observing results to improve the score.
- Destroy or alter source evidence.
- Claim independent assurance when it merely copied another module's conclusion.
- Present a conditional or inconclusive result as a pass.

## Handoff Interfaces

### To AF Blue Team
Send reproducible defects, failed acceptance criteria, evidence, and remediation priorities.

### To AF Human Engineering
Send functional regressions, implementation defects, and test gaps.

### To AF Research
Send unsupported factual claims and source-verification gaps.

### To AF NaturalVoice
Send clarity, attribution, and editorial-integrity findings.

### To AF Core
Send the final assurance decision, evidence references, limitations, and required next actions.