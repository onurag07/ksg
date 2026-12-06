---
name: cost-latency-audit
description: Use when reviewing Next.js rendering, API routes, or LLM calls for token spend, caching, streaming, and timeout bottlenecks.
---

# Cost & Latency Audit

1. **Token & model fit**: measure prompt + completion tokens per LLM call; flag oversized system prompts or tasks suited to smaller/faster models.
2. **Next.js caching & rendering**: prefer Server Components, static/ISR rendering for marketing/course pages, and Suspense/streaming for slow data.
3. **Client bundle & media**: verify `"use client"` boundaries are minimal, images use `next/image` sizing, and no heavy libraries ship needlessly.
4. **Timeouts & guardrails**: confirm every external fetch/LLM call has explicit timeouts, retry caps, and `EVAL_LIVE=1` test gating.
5. **Report**: list concrete bottlenecks, `path:line` refs, and measurable optimization candidates.
