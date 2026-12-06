# Multi-Agent Orchestration Rules

1. **Roles**: Main session is the orchestrator. Workers never delegate further. In `/feature`, the orchestrator writes no app code.
2. **Handoffs via files**: `docs/specs/<slug>.md` holds the slice table (`id | owned files | status | owner`). Workers return `<=200` words plus file paths—never raw code dumps.
3. **Minimal worker input**: Pass only `spec path + slice id + owned file list`. Never paste full chat history into worker prompts.
4. **Execution order**: `Explore + planner` -> **HUMAN `"approved"` GATE** -> `test-writer` (confirm RED) -> `implementer` (GREEN) -> `reviewer + security-auditor` (parallel) -> `docs-keeper`.
5. **No worktrees ever**: Never use `git worktree`, `isolation: worktree`, or `EnterWorktree`. Run `implementer` slices sequentially one at a time on the active checkout, running `npm run check` and committing after each green slice. Only read-only workers (`Explore`, `reviewer`, `security-auditor`) may run in parallel (`<=3` concurrent).
6. **Fix loop**: Review blockers go back to `implementer` (max 2 loops), then escalate to the user with a root-cause summary.
7. **Stop on thrash**: Two failed attempts on the same error -> stop immediately and report the hypothesis.
8. **Cost discipline**: Use `haiku` for mechanical roles (`docs-keeper`), set `maxTurns` on every agent, and use `EVAL_LIVE=1` only when explicitly requested.
9. **Safety boundaries**: Never `git push`, deploy, read `.env*` (except `.env.example`), or add npm deps without `npm view` verification and user approval.
10. **Right-size the process**: Small changes (`<3` files, no new behavior or route changes) skip orchestration and run directly with `npm run check`.
