---
name: interview-domain
description: Use when working on interview setup, question generation, voice/text capture, or rubric feedback features.
---

# Interview Domain Rules

- Setup configures `role`, `level` (`junior|mid|senior|staff`), `stack[]`, and `questionCount`.
- Questions must be distinct, role-appropriate, and paired with rubric hints.
- The interview session must always offer a working text-input fallback when microphone permission is denied or unavailable.
- Feedback must output a bounded rubric score (`1..5`), strengths, improvements, and `citedEvidence` quoting the candidate's answer.
