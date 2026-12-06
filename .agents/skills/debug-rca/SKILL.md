---
name: debug-rca
description: Use when diagnosing a bug, runtime error, or failing test to isolate root cause before editing code.
---

# Root Cause Analysis Protocol

1. **Reproduce first**: capture the exact failing command, route, input payload, and stack trace. Write a failing Vitest or Playwright test before touching implementation files.
2. **Isolate**: narrow down using `git bisect`, `git diff`, or targeted boundary logging (never log secrets or PII).
3. **Hypothesis list**: record up to 2 concrete hypotheses with expected vs observed evidence before testing each.
4. **Minimal fix**: apply the smallest change that eliminates the root cause—not a symptom workaround or silenced error.
5. **Verify & stop rule**: run the new regression test and `npm run check`. Stop after 2 failed hypotheses on the same issue and escalate.
