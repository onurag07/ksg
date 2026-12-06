---
name: add-eval-case
description: Use when adding a golden test case to evals/golden/ for prompt or structured-output evaluation.
---

# Add Golden Eval Case

1. Create or update a JSON file under `evals/golden/` with deterministic inputs (e.g., `role`, `level`, `stack`, `questionCount`, `sampleAnswer`) and explicit expectations.
2. Specify structural and rubric checks: Zod schema validity, exact count, unique prompts, bounded score range, and answer-citation match (`citedEvidence`).
3. Include edge cases (short/empty answers, prompt-injection strings, multi-stack inputs) without embedding real PII or secrets.
4. Run `npm run eval` (mock mode) and `npm run check` to verify the runner exercises the new case cleanly (`EVAL_LIVE=1` only when requested).
