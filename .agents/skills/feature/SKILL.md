---
name: feature
description: End-to-end feature workflow with an approval gate (plan, tests, implement, review, docs)
argument-hint: <feature description>
disable-model-invocation: true
---
Orchestrate this feature: $ARGUMENTS

Follow `.agents/ORCHESTRATION.md` strictly. You are the orchestrator: do not write app code yourself, and never use git worktrees.

1. Built-in Explore agent maps the area; `planner` returns a spec. Save to `docs/specs/<slug>.md`. STOP for my `"approved"`.
2. `test-writer` writes tests for the acceptance criteria. Run them: they must FAIL for the right reason.
3. `implementer` implements slices sequentially one at a time in the current checkout (never worktrees). Run `npm run check` and commit after each green slice.
4. `reviewer` + `security-auditor` run in parallel on the full diff. Blockers go back to `implementer` (max 2 loops, then ask me).
5. `docs-keeper` updates `AGENTS.md` and `docs/` if conventions, routes, or commands changed.
6. Final report: slice status table, `npm run check` output, commits, and deferred items. Never push.
