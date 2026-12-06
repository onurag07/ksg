---
name: review
description: Run reviewer and security-auditor in parallel on the current branch diff without editing any files
argument-hint: [base]
disable-model-invocation: true
---
Review changes against base `${ARGUMENTS:-HEAD}` (use `main...HEAD` when reviewing a feature branch with no argument):

1. Launch `reviewer` and `security-auditor` in parallel in read-only mode on `git diff <base>...HEAD` (or `git diff HEAD` if uncommitted).
2. Do not edit any files during the review.
3. Merge findings strictly into **Blockers**, **Should-fix**, and **Nits** with `path:line` citations and `npm run check` / `npm audit` status.
