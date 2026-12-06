---
name: git-workflow
description: Use when creating branches, staging checkpoints, or writing commits to keep history small, clean, and reversible.
---

# Git Workflow Rules

1. **Branching**: create topic branches (`feat/<slug>`, `fix/<slug>`, `chore/<slug>`) off `main`; never use `git worktree`.
2. **Checkpoints**: inspect `git status --short` and commit clean baselines before starting multi-step AI edits.
3. **Conventional Commits**: use small, single-concern commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`).
4. **Safety**: run `npm run check` before committing code; never stage `.env*` secrets (only `.env.example`), and never run `git push` or `git push --force`.
