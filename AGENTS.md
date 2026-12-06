# KSG Project Instructions

Next.js 16 + TypeScript redesign of `https://www.ksgindia.com/` (KSG India — UPSC/IAS coaching platform) with Zod schemas, zero-DB Vercel static/serverless architecture, and Playwright + axe-core a11y checks.

## Orchestration & Workflows
- Multi-agent contract: [.agents/ORCHESTRATION.md](.agents/ORCHESTRATION.md) (read before running multi-slice tasks).
- Subagents (`.agents/agents/`, symlinked at `.claude/agents/`): `planner`, `test-writer`, `implementer`, `reviewer`, `security-auditor`, `prompt-engineer`, `debugger`, `docs-keeper`, `ui-verifier`.
- Workflow skills (`.agents/skills/`, user-invoked): `/feature <desc>`, `/fix <bug>`, `/review [base]`, `/prompt-change <desc>`, `/ship-check [base]` (named `ship-check` because Claude Code reserves `/ship` for auto-push PRs).

## Commands
- `npm run check`: typecheck (`tsc --noEmit`), lint (`eslint .`), and unit tests (`vitest run`).
- `npm run build`: production Next.js build.
- `npm run test:e2e`: Playwright smoke + axe a11y tests (`e2e/`).
- `npm run eval`: deterministic eval harness (`EVAL_LIVE=1` only when explicitly requested).

## Repository Layout
- `src/app/`: Next.js App Router pages, layouts, and route handlers.
- `src/prompts/`: LLM prompt templates (delimited user input, Zod output contracts).
- `src/lib/`: domain logic, Zod schemas, and `*.test.ts` unit tests.
- `e2e/`: Playwright + axe E2E specs (`test-results/` holds verification screenshots).
- `evals/`: golden cases (`evals/golden/`) and runner (`evals/run.ts`).
- `docs/specs/`: approved feature specs and slice ownership tables.
- `.agents/`: canonical skills, hooks, agents, and staging (`.claude/` symlinks here).

## Hard Rules
- Never use git worktrees (`git worktree`, `isolation: worktree`, or `EnterWorktree`).
- Never read or commit `.env*` files except `.env.example`.
- Never bypass `.agents/hooks/guard-files.sh` or edit `.agents/hooks/` / `.claude/settings.json` directly (stage changes in `.agents/_staging/`).
- Never run `git push`, deploy, or add npm dependencies without `npm view` verification and asking first.
- Keep `npm run check` green after every change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
