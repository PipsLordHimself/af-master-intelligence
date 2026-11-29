# AI / Vibe Coding Slops — Patterns and Prevention

AI coding tools optimise for code that looks correct and runs on the happy path. They systematically under-perform on security, edge cases, concurrency, ownership, and dependency hygiene. Studies show AI-generated code has higher rates of critical issues, privilege-escalation paths, and OWASP weaknesses than human-written code.

## Recurring Failure Patterns

1. **Fake / swallowed error handling**  
   try/catch that logs and then returns success, or empty catch blocks.

2. **Hallucinated imports and packages (slopsquatting)**  
   Imports of non-existent packages or wrong module paths. Attackers register the hallucinated names.

3. **Hardcoded secrets and client-side keys**  
   API keys, JWT secrets, or database passwords placed where the browser can see them.

4. **Frontend-only authorization**  
   Checks that exist only in JavaScript. Server endpoints remain open.

5. **Missing input validation and injection**  
   String-concatenated SQL, shell commands, or HTML without encoding.

6. **Insecure defaults**  
   `Access-Control-Allow-Origin: *`, disabled TLS verification, debug mode left on, overly broad CORS, no rate limits.

7. **Silent state mutations and missing approval steps**  
   Destructive operations (migrations, deletes, payments) executed without confirmation or idempotency.

8. **Weak or outdated cryptography**  
   MD5/SHA1 for passwords, insecure JWT configurations, predictable randomness.

9. **Over-permissioned credentials and missing ownership checks**  
   Admin-level keys used everywhere; no resource ownership verification (IDOR).

10. **Context drift and missing specs**  
    Large one-shot prompts without architecture constraints or existing conventions produce inconsistent, insecure code.

11. **Logic errors that compile**  
    Off-by-one, wrong conditionals, incorrect business rules that look plausible.

12. **Unaudited dependency bloat and lockfile absence**  
    Floating versions, unused packages, no SBOM.

## Prevention Rules (Mandatory)

- Treat every AI-generated change as a junior developer’s pull request. Review line by line.
- Write a short spec or acceptance criteria before generating code.
- Provide architecture constraints, allowed libraries, and existing patterns in the prompt or rules file.
- Never ship secrets to the client. Use server-side environment variables and secret managers.
- Enforce authorization on the server for every sensitive operation. Test with a second user account.
- Use parameterized queries / safe APIs. Validate all external input on the server against allowlists.
- Pin dependencies with lockfiles. Verify every new package exists on the official registry before install.
- Add rate limiting, cost ceilings, and explicit confirmation for irreversible actions.
- Run tests for normal, boundary, invalid, auth, and ownership cases before claiming done.
- Prefer small, reviewable changes over large generated dumps.
- Commit before and after generation so you can revert cleanly.
- Scan for secrets, run SAST/SCA, and check that production configs disable debug and verbose errors.

## Review Checklist for AI Code
- [ ] No secrets in source or client bundles  
- [ ] Authorization and ownership checked server-side  
- [ ] Input validated and queries parameterized  
- [ ] Error handling does not swallow failures or return success on error  
- [ ] Dependencies exist, are pinned, and are not overly broad  
- [ ] Destructive actions require confirmation and are idempotent where possible  
- [ ] Tests cover auth, ownership, and failure paths  
- [ ] Code matches existing project conventions  
