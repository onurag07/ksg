---
name: voice-ux
description: Use when building or auditing voice, audio, or media-capture interfaces requiring permission fallbacks and accessibility.
---

# Voice & Audio UX Standards

1. **Permission & fallback**: always detect missing `navigator.mediaDevices` or `NotAllowedError` and provide a working keyboard/text-input fallback.
2. **Visible status & captions**: announce mic/recording state via `role="status"` live regions and provide text transcripts or captions.
3. **Resilient states**: handle loading, permission-denied, silence/timeout, and retry flows cleanly without trapping focus.
4. **Accessibility**: label all controls (`aria-label` or `<label>`), support keyboard operation, and verify zero axe-core violations via Playwright.
