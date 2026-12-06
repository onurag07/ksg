# KSG Project Instructions

Next.js 16 + TypeScript redesign of `https://www.ksgindia.com/` (KSG India — UPSC/IAS coaching platform) with Zod schemas and Playwright + axe-core a11y checks. *(Note: `src/` currently holds the starter scaffold until feature slices replace it.)*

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
