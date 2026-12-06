---
name: add-api-route
description: Use when adding or modifying a Next.js App Router API route handler under src/app/api/.
---

# Add API Route Checklist

1. **Authn/authz first**: verify session, token, or public-route intent at the top of the handler (fail closed with `401`/`403`).
2. **Validate with Zod**: parse JSON/form payloads (`safeParse`) with strict size, type, and upload limits; return `400` with typed error shapes.
3. **Abuse & timeout controls**: apply rate limiting and explicit request/upstream timeouts on enquiry, upload, or LLM-backed routes.
4. **Safe logging**: never log request bodies containing PII, credentials, or raw `.env*` values.
5. **Tests**: add Vitest route tests for valid input, malformed payload, auth failure, and rate-limit/error paths; run `npm run check`.
