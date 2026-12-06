# KSG Project Instructions

Next.js 16 + TypeScript mock-interview application with structured Zod outputs and Playwright a11y checks.

## Commands
- `npm run check`: typecheck (`tsc --noEmit`), lint (`eslint .`), and unit tests (`vitest run`).
- `npm run build`: production Next.js build.
- `npm run test:e2e`: Playwright smoke + axe a11y tests (`e2e/`).
- `npm run eval`: deterministic eval harness (`EVAL_LIVE=1` only when explicitly requested).

## Repository Layout
- `src/app/`: Next.js App Router pages (`setup`, `interview`, `feedback`).
- `src/prompts/`: LLM prompt templates.
- `src/lib/`: domain logic and Zod schemas (`interview.ts`, `*.test.ts`).
- `e2e/`: Playwright + axe E2E specs.
- `evals/`: golden cases (`evals/golden/`) and runner (`evals/run.ts`).
- `.agents/`: canonical skills, hooks, and agent definitions (`.claude/` symlinks here).

## Hard Rules
- Never read or commit `.env*` files except `.env.example`.
- Never bypass `.agents/hooks/guard-files.sh` or edit `.agents/hooks/` / `.claude/settings.json` directly.
- Never run `git push`, deploy, or add npm dependencies without verifying via `npm view` and asking first.
- Keep `npm run check` green after every change.
