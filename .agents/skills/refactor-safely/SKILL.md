---
name: refactor-safely
description: Use when restructuring existing modules, components, or routes without changing external behavior.
---

# Safe Refactoring Protocol

1. **Characterization tests first**: ensure Vitest unit tests or Playwright E2E specs lock down current routes, schemas, and DOM/accessibility behavior before moving code.
2. **One concern per commit**: separate file moves/renames, interface extraction, and cleanup into small commits.
3. **Preserve behavior**: do not alter public props, URL routes, Zod schemas, or copy during a structural refactor.
4. **Verify continuously**: run `npm run check` (and `npm run test:e2e` for UI changes) after each step; revert if a test breaks unexpectedly.
