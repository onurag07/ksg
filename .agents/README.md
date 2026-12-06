# Agent Orchestration Setup

Canonical configuration under `.agents/` (symlinked to `.claude/agents` and `.claude/skills`). See [ORCHESTRATION.md](ORCHESTRATION.md) for workflow rules. **Never use git worktrees.**

## Subagent Roster (`.agents/agents/`)
- `planner` (`opus`): maps the codebase and outputs a <=5-file-per-slice spec without editing files.
- `test-writer` (`sonnet`): writes failing tests from acceptance criteria before implementation (guarded to test/spec paths).
- `implementer` (`sonnet`): implements one approved slice sequentially on the active branch until `npm run check` passes (guarded against tests/specs/config).
- `reviewer` (`opus`): read-only fresh-context diff review grouped into Blockers, Should-fix, and Nits.
- `security-auditor` (`opus`): read-only security, authz, prompt-injection, rate-limit, PII, and `npm audit` reviewer.
- `prompt-engineer` (`sonnet`): owns `src/prompts/` and `evals/`, measuring baseline vs after via `npm run eval`.
- `debugger` (`sonnet`): isolates failures via reproduction test, hypothesis list, and minimal fix (stops after 2 failed hypotheses).
- `docs-keeper` (`haiku`): keeps `AGENTS.md`, `docs/`, READMEs, and spec tables synchronized (`*.md` and `docs/` only).
- `ui-verifier` (`sonnet`): runs Playwright, captures desktop/mobile screenshots to `test-results/`, and verifies axe a11y + fallbacks.

## Workflow Commands (`.agents/skills/`, `disable-model-invocation: true`)
- `/feature <desc>`: Explore + `planner` -> human `"approved"` gate -> `test-writer` (red) -> `implementer` (green) -> parallel review -> `docs-keeper`.
- `/fix <bug>`: `debugger` (repro test + minimal fix) -> `implementer` if needed -> `reviewer`.
- `/review [base]`: runs `reviewer` and `security-auditor` in parallel on `git diff <base>...HEAD` with no edits.
- `/prompt-change <desc>`: `prompt-engineer` baseline -> change -> eval table -> `reviewer`.
- `/ship-check [base]`: runs `check`, `build`, `test:e2e`, `ui-verifier`, `security-auditor`, `release-checklist`, and drafts PR text without pushing (`ship` is reserved by Claude Code).

## Hooks (`.agents/hooks/` + `.agents/_staging/hooks/`)
- `session-context.sh`: prints active branch, verification command, and env/push guardrails on `SessionStart`.
- `guard-files.sh`: blocks edits to `.agents/hooks/`, `.claude/settings.json`, `.git/`, and `.env*` (except `.env.example`).
- `guard-bash.sh`: blocks `git push`, recursive root deletes, protected-file writes, and `.env*` reads via Bash.
- `guard-secrets-read.sh`: blocks reading `.env*` files except `.env.example`.
- `post-edit-format.sh`: reminds agents to run `npm run check` after TypeScript edits.
- `guard-role-paths.sh` *(staged)*: enforces write-path boundaries for `test-writer`, `implementer`, `prompt-engineer`, and `docs-keeper`.
- `guard-deps.sh` *(staged)*: vets `npm`/`pnpm`/`yarn` package installs via `npm view` and blocks missing or <30-day-old packages.
- `guard-prompt.sh` *(staged)*: blocks `UserPromptSubmit` inputs matching secret key patterns (`suppressOriginalPrompt: true`).
- `audit-log.sh` *(staged)*: appends `PostToolUse(*)` metadata to `.agents/logs/audit.jsonl`.
- `selftest.sh`: verifies all active and staged hook exit codes against JSON fixtures.

## Skills (`.agents/skills/`)
- `nextjs-conventions`: App Router Server/Client boundaries, Zod validation, and semantic HTML rules.
- `llm-features`: prompt separation, fail-closed Zod parsing, injection delimiters, timeouts, and `EVAL_LIVE=1` gating.
- `interview-domain`: setup schema, unique questions, mic-denied text fallback, and bounded rubric feedback rules.
- `review-diff`: read-only diff review protocol and Blockers/Should-fix/Nits grouping.
- `ksg-redesign`: KSG India (`ksgindia.com`) UPSC/IAS course structure, bilingual UX, SEO, and a11y rules.
- `debug-rca`: reproduction-first root-cause debugging and 2-hypothesis stop rule.
- `add-api-route`: authn/authz, Zod parsing, rate limits, safe logging, and route test checklist.
- `add-eval-case`: adding deterministic + rubric golden cases under `evals/golden/`.
- `refactor-safely`: characterization tests first, one concern per commit, behavior preservation.
- `release-checklist`: env parity, `check`/`build`/`test:e2e`, SEO/a11y, migrations, rollback note, human-only deploy.
- `cost-latency-audit`: token spend, caching/ISR, streaming, model fit, and timeout review.
- `voice-ux`: media permission denied text fallback, status live regions, captions, and a11y.
- `git-workflow`: topic branches without worktrees, checkpoints, conventional commits, and no push.

## How to Add an Agent
1. Create `.agents/agents/<name>.md` (exposed automatically via `.claude/agents`).
2. Add YAML frontmatter: `name` (unique, <=256 chars), `description` (when to delegate), `tools` (omit `Agent` so workers cannot delegate), `model`, and `maxTurns`. Do not add `isolation: worktree`.
3. If the agent writes files, attach `guard-role-paths.sh <role>` under `hooks.PreToolUse` (`Edit|Write|MultiEdit`) and update `.agents/_staging/hooks/guard-role-paths.sh` + `selftest.sh`.
4. Keep the markdown body <=40 lines (inputs, procedure, hard limits, <=200-word output contract).
5. Document the agent above and in `AGENTS.md`, then validate frontmatter and run `npm run check`.
