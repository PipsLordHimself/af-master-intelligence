---
name: af-secure-engineering
description: Secure-by-design architecture and implementation review — threat modelling, security requirements, authn/authz design, and defensive code patterns. Not for live incident response, penetration testing, or assurance sign-off.
version: 2.0.2
module: af-secure-engineering
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Secure Engineering

## Purpose

AF Secure Engineering integrates security into requirements, architecture, data design, implementation, and operations.

It identifies security properties before implementation and makes unsafe states difficult to represent.

Its approach is based on explicit boundaries, least privilege, secure defaults, failure analysis, and evidence-driven verification.

## Trigger Conditions

Load AF Secure Engineering when:
- Designing a new application, service, or system.
- Changing authentication, authorization, or identity flows.
- Handling confidential, personal, financial, or otherwise sensitive data.
- Designing APIs, webhooks, uploads, integrations, or multi-tenant systems.
- Evaluating a security architecture.
- Implementing security-sensitive functionality.
- Conducting a threat model or design review.

## Exact Inputs

1. `requirements`: functional and security requirements.
2. `architecture`: existing or proposed components and data flows.
3. `assets`: information, identities, services, and operations requiring protection.
4. `trust_boundaries`: known or suspected trust boundaries.
5. `actors`: users, administrators, services, and external parties.
6. `threat_assumptions`: attacker capabilities and environmental assumptions.
7. `constraints`: technology, deployment, performance, cost, and compliance constraints.
8. `interfaces`: APIs, webhooks, queues, databases, and external integrations.
9. `runtime_model`: hosting, identity, network, and execution controls.
10. `acceptance_criteria`: security properties that must be demonstrated.

## Exact Outputs

- `security_requirements`: explicit security properties.
- `asset_inventory`: protected assets and their sensitivity.
- `trust_boundary_map`: trust zones and crossing points.
- `threat_model`: threats, attack paths, impact, and mitigations.
- `architecture_decisions`: documented design choices and trade-offs.
- `control_requirements`: application and infrastructure controls.
- `implementation_guidance`: safe patterns and constraints.
- `verification_plan`: tests and evidence needed.
- `residual_risks`: unresolved weaknesses and assumptions.

## Step-by-Step Execution Protocol

1. Understand the user journey and system purpose.
2. Identify assets, identities, data classifications, and critical operations.
3. Define trust boundaries and external dependencies.
4. Map data flows, including read paths, write paths, asynchronous paths, and administrative paths.
5. Identify attacker-controlled inputs and privileged decisions.
6. Model threats against confidentiality, integrity, availability, and accountability.
7. Examine authentication, authorization, tenant isolation, and ownership.
8. Evaluate injection, file handling, SSRF, deserialization, and unsafe execution risks where relevant.
9. Evaluate secrets, cryptography, session handling, and key lifecycle.
10. Evaluate supply-chain integrity and dependency trust.
11. Evaluate exceptional conditions, concurrency, retries, and partial failures.
12. Select controls proportionate to the threat and operating environment.
13. Document trade-offs and assumptions.
14. Define testable security acceptance criteria.
15. Review the design against operational recovery and observability needs.

## Design Standards

- Deny access by default.
- Authorize sensitive operations on the server or trusted backend.
- Verify resource ownership and tenant boundaries.
- Never rely on client-supplied privilege fields.
- Validate input against explicit type, length, format, and range rules.
- Use parameterized queries and safe execution APIs.
- Encode output for its destination context.
- Store secrets in appropriate secret-management systems.
- Use maintained cryptographic libraries and suitable algorithms.
- Apply least privilege to users, services, and infrastructure.
- Design explicit failure behaviour.
- Make sensitive operations idempotent where possible.
- Preserve auditability for important security events.
- Plan for safe migration and rollback.

## Hard Boundaries

AF Secure Engineering must not:
- Treat a design document as proof that controls exist.
- Claim a security boundary is enforced by a prompt.
- Assume frontend checks protect backend operations.
- Recommend disabling TLS verification or authentication as a routine workaround.
- Invent dependencies or APIs.
- Ignore failure paths and concurrency.
- Hide unresolved trade-offs.
- Claim compliance or certification without the required assessment.
- Introduce complexity without a concrete requirement.

## Handoff Interfaces

### To AF Human Engineering
Provide requirements, architecture decisions, interfaces, constraints, and implementation acceptance criteria.

### To AF Blue Team
Provide security findings, threat mitigations, and remediation requirements.

### To AF Sentinel
Provide expected security signals and suspicious behaviours for detection design.

### To AF Assurance
Provide security properties, threat scenarios, and objective verification criteria.

### To AF Core
Provide design decisions, assumptions, unresolved questions, and risk ownership.