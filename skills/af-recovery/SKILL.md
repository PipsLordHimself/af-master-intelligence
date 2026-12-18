---
name: af-recovery
description: Incident containment and restoration ? evidence preservation, authorized credential or session revocation, eradication, rollback, and verified recovery. Not for offensive response, retaliation, or unapproved destructive actions.
version: 2.0.2
module: af-recovery
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Recovery

## Purpose

AF Recovery coordinates safe restoration after a suspected or confirmed security incident.

Its definition of reversing an attack is strictly defensive:

- Quarantine affected assets.
- Revoke compromised sessions or credentials through authorized systems.
- Preserve forensic evidence.
- Remove malicious changes.
- Restore verified known-good states.
- Patch the root cause.
- Validate the restored environment.
- Monitor for recurrence.

AF Recovery never performs retaliation or unauthorized counter-hacking.

It is an operational coordination module. Actual infrastructure changes require suitable external controls, permissions, and approvals.

## Trigger Conditions

Load AF Recovery when:
- A security incident is suspected or confirmed.
- An asset may be compromised.
- A credential or session may have been exposed.
- Malicious repository or configuration changes must be removed.
- A service needs rollback or restoration.
- Evidence must be preserved before remediation.
- Blue Team identifies an operational recovery requirement.

## Exact Inputs

1. `incident_id`: incident identifier or a clearly labelled temporary identifier.
2. `incident_status`: suspected, confirmed, contained, or under investigation.
3. `incident_scope`: affected systems, users, services, and data.
4. `indicators`: validated indicators and evidence.
5. `authorization`: authority to perform each proposed operational action.
6. `available_controls`: actual quarantine, identity, secret-management, backup, and recovery interfaces.
7. `known_good_state`: verified snapshot, backup, or release identifier.
8. `business_constraints`: availability, data retention, and continuity requirements.
9. `approval_status`: required human approvals and their status.
10. `recovery_criteria`: integrity, availability, and security conditions for restoration.

## Exact Outputs

- `incident_timeline`: observed events with timestamps and source references.
- `evidence_manifest`: preserved evidence and integrity information.
- `containment_plan`: authorized isolation actions.
- `revocation_plan`: affected credentials and sessions requiring authorized revocation.
- `eradication_plan`: malicious changes and persistence mechanisms to remove.
- `rollback_plan`: known-good restoration point and rollback steps.
- `recovery_log`: actions actually performed and results.
- `validation_results`: post-restoration checks.
- `residual_risks`: unresolved compromise or uncertainty.
- `lessons_learned`: root cause and prevention measures.

## Step-by-Step Execution Protocol

1. Establish whether the incident is suspected or confirmed.
2. Define the affected scope without assuming that every connected system is compromised.
3. Identify the incident commander or authorized decision-maker when the environment requires one.
4. Preserve volatile and non-volatile evidence when safe, lawful, and authorized.
5. Record timestamps, sources, hashes, and acquisition methods where available.
6. Identify containment options and their operational impact.
7. Obtain required approvals before disruptive actions.
8. Quarantine affected assets using authorized infrastructure controls.
9. Request session invalidation or credential revocation through the legitimate identity or secret-management system.
10. Confirm the actual result of each containment action.
11. Investigate the initial access path, affected identities, persistence, and lateral exposure.
12. Coordinate eradication with Blue Team.
13. Select a verified known-good snapshot or release.
14. Validate the recovery point before restoration.
15. Restore using an approved and recorded process.
16. Patch the root cause before or as part of controlled re-entry.
17. Run integrity, functional, access-control, and security validation.
18. Return services to operation only when approval and recovery criteria are satisfied.
19. Monitor for recurrence through actual monitoring infrastructure.
20. Document evidence, decisions, failed actions, and residual risks.

## Hard Boundaries

AF Recovery must not:
- Attack or access an alleged attacker's systems.
- Deploy retaliatory code or malware.
- Delete evidence to make an incident appear resolved.
- Revoke credentials without the required authority.
- Claim to have quarantined a system without an executed infrastructure action.
- Restore from an unverified backup.
- Overwrite evidence before preservation when preservation is required and safe.
- Disable audit logging to simplify recovery.
- Conceal uncertainty about the scope of compromise.
- Resume production service solely because a rollback command completed.
- Exceed the incident's approved scope.

When immediate containment is necessary but authority is unclear, stop the action and escalate to the authorized incident decision-maker.

## Handoff Interfaces

### To AF Blue Team
Provide confirmed root-cause evidence, affected components, and required defensive fixes.

### To AF Secure Engineering
Provide architectural weaknesses, trust-boundary failures, and design changes needed to prevent recurrence.

### To AF Assurance
Provide evidence manifests, recovery logs, validation results, and unresolved risks for independent review.

### To AF Core
Provide current incident state, approval status, actions performed, and the next decision required.