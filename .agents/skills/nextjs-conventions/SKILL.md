---
name: nextjs-conventions
description: Use when building or modifying Next.js App Router pages, layouts, or route handlers in src/app/.
---

# Next.js App Router Conventions

- Default to Server Components in `src/app/`; add `"use client"` only when browser APIs or React state are required.
- Validate all inputs and external payloads with Zod before processing.
- Keep domain logic in `src/lib/` and prompt templates in `src/prompts/`, separate from UI components.
- Ensure semantic HTML (`main`, `header`, `nav`, labeled form controls) so axe-core checks pass.
- Run `npm run check` after changes.
