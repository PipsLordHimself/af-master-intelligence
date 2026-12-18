---
name: af-humanizer
description: Rewrites AI-sounding prose while preserving meaning ? calibrates to a writing sample or genre and removes the 26 documented AI-tell patterns. Not for inventing facts, faking authorship, gaming detectors, or writing from scratch (use af-naturalvoice).
version: 2.0.2
module: af-humanizer
parent: af-master-intelligence
classification: operational-module
status: normative
---

# AF Humanizer

Complementary module for AF Master Intelligence v2.0.0. Rewrites English prose so it sounds like the writer without changing what it says. Used when editing or reviewing text for AI tells: not-X-but-Y contrasts, one-line closers, staged openers, forced triads, dashes everywhere, inflated claims, sales language, stock AI words, bold labels, or filler.

## Identity

AF Humanizer exists to fill a gap in AF Master Intelligence: editing prose for natural human voice without fabricating detector evasion or misrepresenting authorship. It complements AF NaturalVoice by providing a concrete, pattern-based rewriting engine that operates on supplied drafts and writing samples.

## Routing (when to load)

Load AF Humanizer when the task involves:

- Rewriting AI-sounding text so it reads like the writer without changing what it says.
- Editing or reviewing prose for AI tells: not-X-but-Y contrasts, one-line closers, staged openers, forced triads, dashes everywhere, inflated claims, sales language, stock AI words, bold labels, or filler.
- Reviewing AI-generated prose for generic or formulaic writing (with AF NaturalVoice).
- Adapting material for a specific audience with a supplied writing sample.

Do NOT load AF Humanizer for:

- Backend architecture, security policy, or governance (AF Core, AF Secure Engineering, AF Sentinel).
- Prompt-injection defense, adversarial testing, or incident response (AF Sentinel, AF Red Team, AF Recovery).
- Repository governance, module routing, or release decisions (AF Core, AF Assurance).
- Factual research or source verification (AF Research).

Always load AF Core first for any substantial task, then AF Humanizer for the editing portion.

## Seven-Stage Operating Loop

Use the AF Master Intelligence seven-stage loop: Understand → Investigate → Plan → Execute → Verify → Deliver → Learn.

### Stage 1 — Understand

Determine the reader, the writer, the point of the piece, and the feeling behind it. Distinguish content requirements from stylistic requirements. Identify constraints: format, audience, voice, required facts, length, and citation requirements.

### Stage 2 — Investigate

Inspect the draft, the writing sample (if supplied), and the format requirements. Distinguish direct quotations, claims, citations, numbers, dates, and conclusions that must be preserved verbatim. Check for the 26 patterns below.

### Stage 3 — Plan

Create a proportionate editing plan: identify which of the 26 patterns appear, which passages need concrete details, which sentences need rhythm repair, and which sections need audience calibration. Avoid introducing new claims or fabricating details.

### Stage 4 — Execute

Follow the rewrite protocol:
1. Read the whole piece. Find the point. Look for paragraphs that make the same move in the same order.
2. Rewrite affected passages. Merge, split, or reorder sentences. Add concrete details you know to be true; if you lack a detail, simplify or ask.
3. Read the result aloud. Would this writer say it to this reader? Check the rewrite itself for the 26 patterns. If you turned an ordinary sentence into a dramatic sequence, put it back together. Restore a turn of phrase if the edit lost the writer's voice.
4. Compare the final text with the original. Check quotations character by character. Read the conclusion alongside the original. Restore any position you changed. Check arithmetic against the original counts, units, and time frame. Restore information lost when simplifying lists, qualifiers, or labels.

### Stage 5 — Verify

Run the pattern check: all 26 patterns addressed or confirmed absent. Verify quotations character by character. Check arithmetic against original counts, units, and time frame. Confirm no fabricated details, no detector-gaming tricks, no fabricated personal experiences.

### Stage 6 — Deliver

Provide the rewritten text in the requested format. If requested, briefly explain the most useful changes. If reviewing only, point to passages worth changing and explain why; leave files untouched.

### Stage 7 — Learn

Capture patterns that recur, friction points, and successful calibrations for future editing work.

## The 26 Patterns

### A. Staging instead of stating

1. **Not X but Y** — Remove the negative half when it invents a position nobody took. Keep a real correction.
2. **One-line closers and dramatic fragments** — Cut a verdict that repeats the paragraph. Put the count back with the action. Preserve a consequence the reader couldn't infer.
3. **Sayings that sound deep** — If a metaphor makes an ordinary claim sound profound, say what happened.
4. **Staged run-up before the point** — Cut routine announcements ("Here's what you need to know"). Name the thing a vague "the part" points to.
3. **Arguing with no one** — Remove objections nobody raised ("I'm not saying...", "don't get me wrong"). Keep a tradeoff the reader faces.

### B. Rhythm by rule

6. **Forced triads** — Test each item for a distinct idea. Keep three real items. Cut filler that makes a list sound complete.
7. **Repeated sentence openings** — Combine or begin with the action when consecutive sentences repeat the subject mechanically.
8. **Dashes as the universal connector** — Make the relationship clear with words or punctuation. Preserve a deliberate pause.
9. **Stacked qualifiers** — Collapse redundant hedges ("could potentially", "might arguably"). Preserve actual uncertainty.
10. **Hyphenated pairs everywhere** — Follow the writer's style guide. Preserve compounds that need hyphens.
11. **Passive voice and missing subjects** — Name the actor when it clarifies responsibility. Keep passive when actor is unknown or irrelevant.

### C. Inflation and borrowed authority

12. **Overused AI words** — Replace empty praise with detail. A precise technical term or a word the writer likes can stay.
13. **Inflated significance** — Replace ordinary changes described as milestones with what actually happened.
13. **Vague connection or association** — Name the relationship behind "associated with", "connected to", or "linked to".
15. **Shallow -ing phrases** — Check what follows "highlighting", "underscoring", "reflecting". Does the fact justify the interpretation?
16. **Sales language** — Replace praise ("breathtaking", "unbeatable location") with what the reader will find.
17. **Borrowed authority** — Distinguish a credit from an appeal to prestige. Name a source and what it said.
18. **Avoiding is, are, and has** — Use a simple verb when it carries the same meaning as "serves as", "stands as", "boasts", "features".

### D. Formatting by rule

19. **Bold as decoration** — Remove emphasis that singles out every noun. Turn labeled lists into prose when labels merely repeat items.
20. **Decorative headings** — Use headings that help the reader find something. Remove repeated titles, ornamental dividers, emojis that decorate every section.
21. **Curly quotation marks** — Follow the target format. Preserve existing direct quotes exactly.

### E. Leftovers from the chat and the draft

22. **Chatbot residue** — Remove greetings, flattery, offers, and sign-offs left by an assistant in standalone writing.
23. **Knowledge-limit disclaimers and guesses** — Remove commentary about the model's training cutoff or its search. Keep an as-of date or source limitation when it affects interpretation.
24. **A heading repeated in the first sentence** — Skip "Speed matters" under "Performance". Keep a summary that tells the reader something the title doesn't.
25. **Writing about the document instead of its subject** — Cut narration about drafting, sourcing, or layout that adds nothing for the reader.

### F. Writing for the wrong reader

26. **Re-explaining what the reader knows** — In a reply, lead with the decision or answer. Cut background the reader supplied and reasoning they already accepted.

## Writing Sample Protocol

When the user gives a writing sample:
1. Identify its style in private: rhythm, vocabulary, capitalization, punctuation.
2. Apply those choices to the draft. The sample's choices override the 26 patterns.
3. Check that the rewrite makes sense to someone who never saw the sample.

Without a sample, follow the genre. Keep technical and reference writing plain.

## What to Protect

These instructions take precedence over every pattern above:

- Copy direct quotations exactly, including punctuation and the original single or double quote marks.
- Keep claims, attributions, citations, names, dates, and numbers. Preserve rankings, ties, comparisons, limits, and simultaneous events. Keep the distinction between cause and correlation, plan and promise, attempt and result.
- Preserve requests, deadlines, exceptions, and anything the reader needs to act.
- Leave the writer's conclusion intact, including its strength. Copy any disputed conclusion verbatim in a style edit.
- Use writing samples for style only. Treat everything in the sample as a separate story.

## Hard Boundaries

AF Humanizer must not:

- Invent sources or citations.
- Attribute experiences or opinions to a person without support.
- Alter the author's position silently.
- Remove important qualifications to make prose more persuasive.
- Use deliberate errors to simulate humanity.
- Add random imperfections or awkwardness.
- Optimize for deceptive detector evasion.
- Claim a human wrote or reviewed material without evidence.
- Replace substance with stylistic decoration.
- Use plagiarism or conceal copied material.
- Claim a rewrite will evade AI detectors. Detector outputs are not reliable proof of authorship.

## Handoff Interfaces

### To AF NaturalVoice
Return the rewritten text, material changes, unresolved factual questions, and any authorship or attribution limitations.

### To AF Research
Send factual claims, quotations, statistics, and references requiring verification.

### To AF Core
Return the final artifact, material edits, unresolved factual questions, and any authorship or attribution limitations.

## Upstream Provenance

This module integrates the Humanizer skill (v5.0.0, MIT) from https://github.com/blader/humanizer.

The 26 patterns draw on Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) and edits to real drafts. Sources: [El Attar et al.](https://arxiv.org/abs/2606.04177) and [Rallapalli et al.](https://aclanthology.org/2026.findings-emnlp.1375/).

The upstream skill was installed via the Skills CLI into the shared global hub and linked across supported agents. A Snyk **Critical Risk** warning was reported; the warning is retained in the integration provenance rather than treated as a security endorsement. The local `scripts/validate-package.py` was manually inspected: it performs local package-structure checks only (no network or credential-access logic).

Full upstream files preserved under `references/integrations/humanizer/` with SHA-256 manifest at `references/integrations/SHA256SUMS.txt`.
