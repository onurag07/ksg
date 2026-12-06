---
name: prompt-change
description: Modify LLM prompts or eval cases with baseline-vs-after measurement and fresh-context review
argument-hint: <prompt or eval change>
disable-model-invocation: true
---
Apply this prompt or eval change: $ARGUMENTS

Follow `.agents/ORCHESTRATION.md` strictly (`EVAL_LIVE=1` only when explicitly requested).

1. Delegate to `prompt-engineer`: run baseline `npm run eval`, update `src/prompts/` or `evals/`, re-run `npm run eval` + `npm run check`, and produce a before/after table.
2. Run `reviewer` on the diff to check Zod validation, prompt-injection delimiters, and eval coverage.
3. Final report: before/after eval table, files changed, reviewer verdict, and `npm run check` status. Never push.
