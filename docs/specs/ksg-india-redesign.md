# Spec: KSG India Website Redesign (Full Header/Footer Suite)

- **Design Spec:** [2026-12-06-ksg-india-redesign-design.md](../superpowers/specs/2026-12-06-ksg-india-redesign-design.md)
- **Implementation Plan:** [2026-12-06-ksg-india-redesign.md](../superpowers/plans/2026-12-06-ksg-india-redesign.md)
- **Stitch Project:** `7523676788232374854` (`KSG India Website Redesign`)
- **Stitch Design System:** `assets/canvas_node_node_9698642809892752609`

## Slice Ownership Table

| id | owned files | test files | status | owner |
|----|-------------|------------|--------|-------|
| STITCH-1 | Stitch screens #7–#11 (`7523676788232374854`) | `outputComponents` verified | done | `stitch-designer` (5 parallel) |
| STITCH-2 | `.stitch/metadata.json`, `.stitch/DESIGN.md`, `.stitch/designs/*` | 6 canvas HTMLs synced | done | `stitch-sync` |
| S1 | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/Icons.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx` | `src/components/layout/chrome.test.ts` | done | `implementer` (`f0c9217`, `51fc55d`) |
| S2 | `src/components/ui/Primitives.tsx`, `src/components/ui/Tabs.tsx`, `src/components/ui/AccordionGroup.tsx`, `src/components/ui/LanguageToggle.tsx`, `src/components/ui/EnquiryForm.tsx` | `src/components/ui/ui.test.ts` | done | `implementer` (`2c29e8e`, `379979f`) |
| S3 | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/lib/ksg/data/centers-results.ts`, `src/lib/ksg/data/exam-current.ts`, `src/lib/ksg/queries.ts` | `src/lib/ksg/queries.test.ts` | done | `implementer` (`92ca38f`) |
| S4 | `src/lib/ksg/rate-limit.ts`, `src/app/api/counseling/route.ts`, `src/app/api/admission/route.ts` | `src/app/api/counseling/route.test.ts`, `src/app/api/admission/route.test.ts` | done | `implementer` (`e5f2043`) |
| S5 | `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/results/page.tsx`, `src/components/ksg/HomeSections.tsx` | `e2e/core-pages.spec.ts` | done | `implementer` (`0610a0a`) |
| S6 | `src/app/courses/page.tsx`, `src/app/courses/[slug]/page.tsx`, `src/app/test-series/page.tsx`, `src/components/ksg/CoursesFilterClient.tsx` | `src/lib/ksg/courses-routes.test.ts` | done | `implementer` (`22e869d`) |
| S6b | `public/images/**`, `src/app/layout.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/ksg/HomeSections.tsx` | `src/components/layout/chrome.test.ts` | pending | `test-writer` -> `implementer` |
| S6c | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/components/ksg/CoursesFilterClient.tsx`, `src/app/courses/[slug]/page.tsx` | `src/lib/ksg/courses-routes.test.ts` | pending | `test-writer` -> `implementer` |
| S7a | `src/components/ksg/CentersHubFilterClient.tsx`, `src/app/centers/page.tsx`, `src/app/centers/[id]/page.tsx` | `src/lib/ksg/centers-hub.test.ts` | pending | `test-writer` -> `implementer` |
| S7b | `src/app/upsc-hub/page.tsx`, `src/app/upsc-hub/[topic]/page.tsx`, `src/app/current-affairs/page.tsx`, `src/app/current-affairs/current-connect/page.tsx` | `src/lib/ksg/centers-hub.test.ts` | pending | `test-writer` -> `implementer` |
| S8a | `src/lib/ksg/data/editorial.ts`, `src/app/about/dr-khan/page.tsx`, `src/app/about/media-coverage/page.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[category]/page.tsx` | `src/lib/ksg/editorial-routes.test.ts` | pending | `test-writer` -> `implementer` |
| S8b | `src/app/admissions/page.tsx`, `src/app/admissions/fee-structure/page.tsx`, `src/app/admissions/pay-fees/page.tsx`, `src/app/contact/page.tsx` | `src/lib/ksg/admissions-contact.test.ts` | pending | `test-writer` -> `implementer` |
| S9a | `src/lib/ksg/data/footer-pages.ts`, `src/components/ksg/EditorialPageView.tsx`, `src/app/pt-shala/page.tsx`, `src/app/mains-2025/page.tsx`, `src/app/pyqs-with-dr-a-r-khan/page.tsx` | `src/lib/ksg/footer-pages.test.ts` | pending | `test-writer` -> `implementer` |
| S9b | `src/app/career/page.tsx`, `src/app/prayas-ksg-mppsc/page.tsx`, `src/app/reviews/page.tsx`, `src/app/cbop/page.tsx`, `src/app/terms/page.tsx` | `src/lib/ksg/footer-pages.test.ts` | pending | `test-writer` -> `implementer` |
| S10 | delete `src/app/setup/page.tsx`, `src/app/interview/page.tsx`, `src/app/feedback/page.tsx` | `e2e/smoke.spec.ts` | pending | `test-writer` -> `implementer` |
| GATE | All diff files | `npm run check && npm run build && npm run test:e2e && npm run eval` | pending | `reviewer`, `security-auditor`, `ui-verifier`, `docs-keeper` |
