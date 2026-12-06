# Spec: KSG India Website Redesign (11 Pages)

- **Design Spec:** [2026-12-06-ksg-india-redesign-design.md](../superpowers/specs/2026-12-06-ksg-india-redesign-design.md)
- **Implementation Plan:** [2026-12-06-ksg-india-redesign.md](../superpowers/plans/2026-12-06-ksg-india-redesign.md)
- **Stitch Project:** `7523676788232374854` (`KSG India Website Redesign`)
- **Stitch Design System:** `assets/canvas_node_node_9698642809892752609`

## Slice Ownership Table

| id | owned files | test files | status | owner |
|----|-------------|------------|--------|-------|
| STITCH-1 | Stitch screens #7–#11 (`7523676788232374854`) | `get_project`, `list_screens` | pending | `stitch-designer` (5 parallel) |
| STITCH-2 | `.stitch/metadata.json`, `.stitch/DESIGN.md`, `.stitch/designs/*` | 11 HTML + PNG files verified | pending | `stitch-sync` |
| S1 | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/Icons.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx` | `src/components/layout/chrome.test.ts` | pending | `test-writer` -> `implementer` |
| S2 | `src/components/ui/Primitives.tsx`, `src/components/ui/Tabs.tsx`, `src/components/ui/AccordionGroup.tsx`, `src/components/ui/LanguageToggle.tsx`, `src/components/ui/EnquiryForm.tsx` | `src/components/ui/ui.test.ts` | pending | `test-writer` -> `implementer` |
| S3 | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/lib/ksg/data/centers-results.ts`, `src/lib/ksg/data/exam-current.ts`, `src/lib/ksg/queries.ts` | `src/lib/ksg/queries.test.ts` | pending | `test-writer` -> `implementer` |
| S4 | `src/lib/ksg/rate-limit.ts`, `src/app/api/counseling/route.ts`, `src/app/api/admission/route.ts` | `src/app/api/counseling/route.test.ts`, `src/app/api/admission/route.test.ts` | pending | `test-writer` -> `implementer` |
| S5 | `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/results/page.tsx`, `src/components/ksg/HomeSections.tsx` | `e2e/core-pages.spec.ts` | pending | `test-writer` -> `implementer` |
| S6 | `src/app/courses/page.tsx`, `src/app/courses/[slug]/page.tsx`, `src/app/test-series/page.tsx`, `src/components/ksg/CoursesFilterClient.tsx` | `src/lib/ksg/courses-routes.test.ts` | pending | `test-writer` -> `implementer` |
| S7 | `src/app/centers/page.tsx`, `src/app/upsc-hub/page.tsx`, `src/app/current-affairs/page.tsx`, `src/components/ksg/CentersHubFilterClient.tsx` | `src/lib/ksg/centers-hub.test.ts` | pending | `test-writer` -> `implementer` |
| S8 | `src/app/admissions/page.tsx`, `src/app/contact/page.tsx`, delete `src/app/setup/page.tsx`, `src/app/interview/page.tsx`, `src/app/feedback/page.tsx` | `e2e/smoke.spec.ts` | pending | `test-writer` -> `implementer` |
| GATE | All diff files | `npm run check && npm run build && npm run test:e2e && npm run eval` | pending | `reviewer`, `security-auditor`, `ui-verifier`, `docs-keeper` |
