---
name: review-diff
description: Use when reviewing a git diff or branch changes for correctness, tests, conventions, and regressions without editing files.
---

# Diff Review Protocol

1. Inspect `git diff <base>...HEAD` (or `git diff HEAD` if no base given) and `git status --short`.
2. Check acceptance criteria, edge cases, error handling, Zod validation, and test coverage.
3. Run `npm run check` (read-only verification) to confirm typecheck, lint, and tests pass.
4. Report findings grouped strictly into: **Blockers**, **Should-fix**, **Nits**.
5. Cite exact file paths and line numbers. Never edit files during a review.
