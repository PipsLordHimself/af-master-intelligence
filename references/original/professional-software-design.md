# Professional Software Design and Thinking

Senior engineers design from requirements and constraints, not from the latest pattern. They make the hard decisions early, keep the design evolvable, and prefer the simplest architecture that meets actual needs.

## Core Mindset
- Clarify functional and non-functional requirements first (scale, latency, consistency, security, availability).
- Start with the simplest design that works; add complexity only when a concrete constraint forces it.
- Design deeply the things that are hard to change (data models, boundaries, contracts). Implement them carefully.
- Make illegal states difficult to represent.
- Explicitly discuss trade-offs. No design is free.
- Separate concerns. Define clear boundaries and contracts between components.
- Think in terms of failure, not just the happy path (timeouts, retries, isolation, graceful degradation).

## Practical Design Sequence
1. Understand the user journey and success criteria.
2. Define the data model and ownership boundaries.
3. Sketch high-level components and data flow (read vs write paths).
4. Identify single points of failure and hot paths.
5. Decide what is synchronous vs asynchronous.
6. Address security, observability, and operational concerns early.
7. Plan for evolution (strangler, feature flags, clear interfaces).

## Architectural Principles Worth Applying
- Separation of concerns / modularity
- Explicit contracts between components
- Dependency direction toward abstractions
- Single responsibility at the right granularity
- Prefer proven technologies over fashionable ones
- Build observability (logs, metrics, traces) from the start
- Design for rollback and safe migration

## What Separates Senior Thinking
- Anticipates system-level consequences of local changes.
- Identifies unknowns early and reduces them with experiments or spikes.
- Absorbs risk by making decisions rather than leaving ambiguity.
- Considers operability, cost, and team scaling, not only functional correctness.
- Reviews designs against real constraints (data volume, consistency needs, failure modes) instead of abstract ideals.

## Anti-Patterns to Avoid
- Designing the final large-scale system on day one without evidence.
- Tight coupling that makes change expensive.
- Leaking domain details across boundaries.
- Ignoring security and observability until later.
- Choosing microservices or complex patterns when a well-structured monolith would suffice.
