---
name: llm-features
description: Use when authoring or changing LLM prompts, model calls, or structured output parsing in src/prompts/ or src/lib/.
---

# LLM Feature Guidelines

- Keep prompt templates in `src/prompts/` and schema parsing in `src/lib/`.
- Always validate LLM output with Zod schemas; fail closed on malformed responses.
- Never interpolate unsanitized user transcripts/resumes into system instructions without clear delimiters.
- Gate live API calls behind explicit flags (`EVAL_LIVE=1`); default to deterministic mock mode in tests and evals.
- Set explicit timeouts and rate limits on any LLM-backed API route.
