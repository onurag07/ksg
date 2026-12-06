---
name: ship-check
description: Pre-release verification gate running check, build, e2e, ui-verifier, security-auditor, release-checklist, and drafting PR notes without pushing
argument-hint: [base]
disable-model-invocation: true
---
Run pre-ship verification (base: `${ARGUMENTS:-main}`). Never push, tag, or deploy.

1. Run `npm run check`, `npm run build`, and `npm run test:e2e`.
2. Run `ui-verifier` and `security-auditor` in parallel (read-only against code; artifacts to `test-results/`).
3. Apply the `release-checklist` skill to verify `.env.example` parity, SEO/metadata/a11y, migrations (if any), and rollback notes.
4. Return readiness verdict, command outputs, any Blockers/Should-fix items, and a draft PR title + description.
