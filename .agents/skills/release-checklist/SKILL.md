---
name: release-checklist
description: Use when preparing a branch or PR for release to verify build, env parity, tests, and rollback readiness without deploying.
---

# Release Readiness Checklist

1. **Env parity**: compare keys in `.env.example` against code references (`process.env.*`) without reading any real `.env*` files.
2. **Full verification**: confirm `npm run check`, `npm run build`, and `npm run test:e2e` (including axe-core a11y checks) pass cleanly.
3. **SEO & assets**: check Next.js metadata, canonical/OG tags, headings, and broken links/images on modified routes.
4. **Data & migrations**: verify any schema/content migrations are backwards-compatible and document a concrete rollback plan.
5. **Human-only release**: draft PR summary and rollback note; never run `git push`, preview deploys, or production deploys from an agent.
