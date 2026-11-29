# AF Master Intelligence — Verified Security Source Register

**Register version:** 1.0.0
**Framework version:** 2.0.0
**Last reviewed:** 2026-11-26
**Review method:** Official publisher and project pages
**Status:** Initial source verification completed; periodic review required

## 1. Purpose

This register identifies authoritative public references used to inform
AF Master Intelligence security, engineering, testing, and assurance
practices.

A reference in this register is not automatically a certification criterion.
The framework must map each adopted requirement to an explicit control,
test, or engineering practice.

Official publication pages take precedence over secondary summaries.

## 2. NIST — Secure Software Development Framework

### NIST SP 800-218, Secure Software Development Framework (SSDF) v1.1

- Publisher: National Institute of Standards and Technology.
- Identifier: NIST SP 800-218.
- Version: 1.1.
- Publication date: 2022-02-03.
- Status: Final.
- Official publication register:
  https://csrc.nist.gov/Projects/ssdf/publications
- Purpose: Establishes high-level secure software development practices
  that can be integrated into the software development life cycle.
- AF mapping:
  - AF Human Engineering.
  - AF Secure Engineering.
  - AF Assurance.
  - Supply-chain controls.
  - Secure development and release procedures.

### NIST SP 800-218 Rev. 1, SSDF v1.2

- Publisher: NIST.
- Status shown by NIST publication register: Draft.
- Draft publication date shown: 2025-12-17.
- Official publication register:
  https://csrc.nist.gov/Projects/ssdf/publications
- Use: Monitor for changes and prepare a future mapping.
- Restriction: Do not describe the draft as a final standard or silently
  replace the final v1.1 reference with it.

### NIST SP 800-218A, Secure Software Development Practices for Generative AI
and Dual-Use Foundation Models

- Publisher: NIST.
- Status: Final.
- Publication date: 2024-07-26.
- Official publication register:
  https://csrc.nist.gov/Projects/ssdf/publications
- Purpose: Community profile applying SSDF practices to generative AI and
  dual-use foundation model development.
- AF mapping:
  - AI-assisted engineering.
  - Model and data supply-chain considerations.
  - Secure AI development processes.
  - Assurance and documentation.

## 3. NIST — Systems Security Engineering

### NIST SP 800-160 Vol. 1 Rev. 1, Engineering Trustworthy Secure Systems

- Publisher: NIST.
- Publication date: 2022-11.
- Status: Final.
- Official publication:
  https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final
- Purpose: Systems security engineering principles, concepts, activities,
  and tasks across the system life cycle.
- AF mapping:
  - AF Core architecture.
  - Trust boundaries.
  - Security requirements.
  - System life-cycle engineering.
  - Assurance planning.

## 4. NIST — Security and Privacy Controls

### NIST SP 800-53 Rev. 5

- Publisher: NIST.
- Title: Security and Privacy Controls for Information Systems and Organizations.
- Official publication:
  https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- Base revision: Rev. 5.
- Update: NIST published Release 5.2.0 on 2025-08-27.
- Purpose: A flexible catalogue of security and privacy controls.
- AF mapping:
  - Access control.
  - Audit and accountability.
  - Configuration management.
  - Identification and authentication.
  - Incident response.
  - System and communications protection.
  - System and information integrity.
  - Supply-chain risk management.

Use the current NIST publication and supplemental material when mapping
specific control identifiers. Do not assume that the base 2020 PDF contains
every later update.

### NIST SP 800-53A Rev. 5

- Publisher: NIST.
- Title: Assessing Security and Privacy Controls in Information Systems
  and Organizations.
- Official publication:
  https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- Purpose: Assessment procedures and guidance for evaluating security
  and privacy controls.
- AF mapping:
  - Assessment planning.
  - Evidence collection.
  - Evaluator procedures.
  - Assessment result analysis.

## 5. CISA — Secure by Design

### Principles and Approaches for Secure by Design, Secure by Default

- Publisher: Cybersecurity and Infrastructure Security Agency and
  collaborating government agencies.
- Official source:
  https://www.cisa.gov/sites/default/files/2023-04/principles_approaches_for_security-by-design-default_508_0.pdf
- Purpose: Guidance on shifting security responsibility toward technology
  manufacturers and embedding security into product design and defaults.
- AF mapping:
  - Secure defaults.
  - Product security ownership.
  - Threat modelling.
  - Memory-safe implementation where appropriate.
  - Reduced reliance on customer hardening.
  - Leadership accountability.

### Software Acquisition Guide for Government Enterprise Consumers

- Publisher: CISA.
- Official source:
  https://www.cisa.gov/sites/default/files/2024-07/PDM24050%20Software%20Acquisition%20Guide%20for%20Government%20Enterprise%20ConsumersV2_508c.pdf
- Purpose: Software acquisition guidance, including secure-by-design
  expectations and software supply-chain considerations.
- AF mapping:
  - Dependency selection.
  - Supplier assurance.
  - Security requirements in acquisition.
  - Software transparency.

## 6. OWASP — Application Security

### OWASP Application Security Verification Standard (ASVS)

- Publisher: OWASP.
- Stable release: 5.0.0.
- Publication date: 2025-05-30.
- Official project site:
  https://asvs.owasp.org/
- Project identity:
  https://owasp.org/projects/asvs
- Source repository:
  https://github.com/OWASP/ASVS
- Purpose: Verifiable security requirements for web applications and
  web services.
- AF mapping:
  - Authentication.
  - Authorization.
  - Input validation.
  - Session management.
  - API security.
  - Secure configuration.
  - Verification planning.

Use stable releases for controlled assessments. The bleeding-edge branch
is suitable for preview and development, not as a silently substituted
stable requirement baseline.

### OWASP Top 10 — 2025

- Publisher: OWASP.
- Current edition identified by the project: 2025.
- Official project:
  https://owasp.org/projects/top-ten/
- Purpose: Awareness document covering major web application security risks.
- AF mapping:
  - Secure Engineering.
  - Vulnerability taxonomy.
  - Test planning.
  - Security review.

The Top 10 is an awareness and prioritization resource. It is not a complete
application security verification standard.

## 7. OWASP — Generative AI and Agentic AI Security

### OWASP GenAI LLM Top 10 — 2026

- Publisher: OWASP GenAI Security Project.
- Edition: 2026.
- Official resource:
  https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- Project:
  https://genai.owasp.org/
- Purpose: Current project guidance on major risks affecting LLM applications.
- AF mapping:
  - Prompt injection.
  - Sensitive information disclosure.
  - Excessive agency.
  - Insecure output handling.
  - Supply-chain risks.
  - Model and application trust boundaries.

The older OWASP Top 10 for LLM Applications project page remains useful
as a historical entry point. Active development has moved to the OWASP
GenAI Security Project. Use the 2026 resource for the current edition.

## 8. MITRE — AI Threat Knowledge

### MITRE ATLAS

- Publisher: MITRE.
- Official knowledge base:
  https://atlas.mitre.org/
- Purpose: Living knowledge base of adversary tactics and techniques
  involving AI-enabled systems.
- AF mapping:
  - Threat modelling.
  - Adversarial test scenario design.
  - AI-specific threat analysis.
  - Defensive detection and mitigation planning.

ATLAS is a threat knowledge base, not a complete security standard and
not proof that a particular test has been executed.

### MITRE ATT&CK

- Publisher: MITRE.
- Official overview:
  https://www.mitre.org/focus-areas/cybersecurity/mitre-attack
- Purpose: Knowledge base of adversary tactics and techniques for
  threat-informed cyber defence.
- AF mapping:
  - Defensive threat modelling.
  - Detection coverage.
  - Incident response planning.

Use ATT&CK for relevant conventional enterprise attack techniques.
Use ATLAS for AI-specific threat modelling. Do not force a mapping where
the technique is not applicable.

## 9. SLSA — Supply-Chain Levels for Software Artifacts

### SLSA Provenance v1.2

- Publisher: SLSA project.
- Specification:
  https://slsa.dev/spec/v1.2/provenance
- Build provenance:
  https://slsa.dev/spec/v1.2/build-provenance
- Purpose: Defines verifiable provenance information describing where,
  when, and how software artifacts were produced.
- AF mapping:
  - Build provenance.
  - Artifact integrity.
  - Dependency and build verification.
  - Release evidence.

Provenance is useful only when the verifier validates the statement,
identity, artifact digest, and trust policy. The existence of a provenance
file alone is not proof of a trustworthy build.

## 10. Sigstore — Artifact Signing and Verification

### Sigstore Cosign

- Publisher: Sigstore.
- Official quickstart:
  https://docs.sigstore.dev/quickstart/quickstart-cosign/
- Signature verification:
  https://docs.sigstore.dev/cosign/verifying/verify/
- Purpose: Signing and verifying software artifacts and container images.
- AF mapping:
  - Artifact signature verification.
  - Release integrity.
  - Identity-bound signing.
  - Transparency evidence.

A valid signature proves that the artifact matches the signed content
under the verified identity and trust policy. It does not prove that the
artifact is safe or free from vulnerabilities.

## 11. Source selection rules

When a source is updated:

1. Confirm the publisher and canonical URL.
2. Record the exact edition and publication status.
3. Identify whether the update is final, draft, preview, or archived.
4. Compare relevant requirements with the existing AF mapping.
5. Record changes in the framework changelog.
6. Update tests only after reviewing the impact.
7. Preserve previous mappings for traceability.

Do not cite search snippets as the normative source when the official
publication itself is available.

## 12. Limitations

This register is an annotated source list, not a complete legal or
regulatory compliance mapping.

AF Master Intelligence does not claim NIST, CISA, OWASP, MITRE, SLSA,
or Sigstore certification by referencing these materials.

Specific control mappings require a separate, versioned mapping exercise
and evidence of implementation.