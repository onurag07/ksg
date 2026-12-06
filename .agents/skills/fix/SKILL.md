---
name: fix
description: Diagnose and fix a bug or failing test with a mandatory regression test and fresh-context review
argument-hint: <bug or failing test>
disable-model-invocation: true
---
Fix this issue: $ARGUMENTS

Follow `.agents/ORCHESTRATION.md` strictly. Never use git worktrees or weaken assertions.

1. Delegate to `debugger`: reproduce the bug with a failing test first, isolate root cause, and apply a minimal fix (stop after 2 failed hypotheses).
2. If the fix spans >2 files or needs test/code separation, hand the implementation slice to `implementer`; run `npm run check`.
3. Run `reviewer` on the diff to verify the regression test, edge cases, and check status.
4. Final report: root cause, regression test path, fix summary, and `npm run check` output. Never push.
