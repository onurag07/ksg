# Spec: KSG India Website Redesign (Full Header/Footer Suite)

- **Design Spec:** [2026-12-06-ksg-india-redesign-design.md](../superpowers/specs/2026-12-06-ksg-india-redesign-design.md)
- **Implementation Plan:** [2026-12-06-ksg-india-redesign.md](../superpowers/plans/2026-12-06-ksg-india-redesign.md)
- **Stitch Project:** `7523676788232374854` (`KSG India Website Redesign`)
- **Stitch Design System:** `assets/canvas_node_node_9698642809892752609`

## Deployment & Architecture Notes

- **Zero-DB Vercel Deployment:** Zero database drivers, ORMs, or required runtime/build environment variables. Catalog, centers, editorial, and footer pages read typed Zod-validated seed modules (`src/lib/ksg/`, `src/lib/data/seed/`) and pre-render at build time.
- **Stateless API Routes:** `POST /api/counseling` and `POST /api/admission` validate with Zod (`src/lib/ksg/schemas.ts`), prune & enforce in-memory per-IP rate limits (`src/lib/ksg/rate-limit.ts`), log zero PII, and return instant reference IDs.

## Slice Ownership Table

| id | owned files | test files | status | owner |
|----|-------------|------------|--------|-------|
| STITCH-1 | Stitch screens #7–#11 (`7523676788232374854`) | `outputComponents` verified | done | `stitch-designer` (5 parallel) |
| STITCH-2 | `.stitch/metadata.json`, `.stitch/DESIGN.md`, `.stitch/designs/*` | 6 canvas HTMLs synced | done | `stitch-sync` (`417b920`) |
| S1 | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/Icons.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx` | `src/components/layout/chrome.test.ts` | done | `implementer` (`f0c9217`, `51fc55d`) |
| S2 | `src/components/ui/Primitives.tsx`, `src/components/ui/Tabs.tsx`, `src/components/ui/AccordionGroup.tsx`, `src/components/ui/LanguageToggle.tsx`, `src/components/ui/EnquiryForm.tsx` | `src/components/ui/ui.test.ts` | done | `implementer` (`2c29e8e`, `379979f`) |
| S3 | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/lib/ksg/data/centers-results.ts`, `src/lib/ksg/data/exam-current.ts`, `src/lib/ksg/queries.ts` | `src/lib/ksg/queries.test.ts` | done | `implementer` (`92ca38f`) |
| S4 | `src/lib/ksg/rate-limit.ts`, `src/app/api/counseling/route.ts`, `src/app/api/admission/route.ts` | `src/app/api/counseling/route.test.ts`, `src/app/api/admission/route.test.ts` | done | `implementer` (`e5f2043`) |
| S5 | `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/results/page.tsx`, `src/components/ksg/HomeSections.tsx` | `e2e/core-pages.spec.ts` | done | `implementer` (`0610a0a`) |
| S6 | `src/app/courses/page.tsx`, `src/app/courses/[slug]/page.tsx`, `src/app/test-series/page.tsx`, `src/components/ksg/CoursesFilterClient.tsx` | `src/lib/ksg/courses-routes.test.ts` | done | `implementer` (`22e869d`) |
| S6b | `public/images/**`, `src/app/layout.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/ksg/HomeSections.tsx` | `src/components/layout/chrome.test.ts` | done | `implementer` (`c473aa6`) |
| S6c | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/components/ksg/CoursesFilterClient.tsx`, `src/app/courses/[slug]/page.tsx` | `src/lib/ksg/courses-routes.test.ts` | done | `implementer` (`f0c2ad9`) |
| SEED | `src/lib/data/seed/centers.ts`, `src/lib/data/seed/programs.ts`, `src/lib/data/seed/results.ts`, `src/lib/data/seed/upsc-hub.ts`, `src/lib/ksg/queries.ts` | `src/lib/data/seed/seed.test.ts` | done | `implementer` (`55e11e7`) |
| S7a | `src/components/ksg/CentersHubFilterClient.tsx`, `src/app/centers/page.tsx`, `src/app/centers/[id]/page.tsx`, `src/app/results/page.tsx` | `src/lib/ksg/centers-hub.test.ts` | done | `implementer` (`f8265dc`) |
| S7b | `src/app/upsc-hub/page.tsx`, `src/app/upsc-hub/[topic]/page.tsx`, `src/app/current-affairs/page.tsx`, `src/app/current-affairs/current-connect/page.tsx` | `src/lib/ksg/centers-hub.test.ts` | done | `implementer` (`c4825a5`) |
| S8a | `src/lib/data/seed/editorial.ts`, `src/app/about/dr-khan/page.tsx`, `src/app/about/media-coverage/page.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[category]/page.tsx` | `src/lib/ksg/editorial-routes.test.ts` | done | `implementer` (`3978556`) |
| S8b | `src/app/admissions/page.tsx`, `src/app/admissions/fee-structure/page.tsx`, `src/app/admissions/pay-fees/page.tsx`, `src/app/contact/page.tsx` | `src/lib/ksg/admissions-contact.test.ts` | done | `implementer` (`dea5e7d`) |
| S9a | `src/lib/data/seed/footer-pages.ts`, `src/components/ksg/EditorialPageView.tsx`, `src/app/pt-shala/page.tsx`, `src/app/mains-2025/page.tsx`, `src/app/pyqs-with-dr-a-r-khan/page.tsx` | `src/lib/ksg/footer-pages.test.ts` | done | `implementer` (`95049c4`) |
| S9b | `src/app/career/page.tsx`, `src/app/prayas-ksg-mppsc/page.tsx`, `src/app/reviews/page.tsx`, `src/app/cbop/page.tsx`, `src/app/terms/page.tsx`, `src/app/globals.css` | `src/lib/ksg/footer-pages.test.ts` | done | `implementer` (`3f9c755`, `6d8fbfe`) |
| SEO | `public/llms.txt`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/seo/JsonLd.tsx`, `src/lib/seo/schema.ts`, `src/app/layout.tsx`, route metadata | `src/lib/seo/seo-geo-aeo.test.ts` | done | `implementer` (`7b13713`, `f1b0606`) |
| POLISH | Preheader, accessible SVG social/WhatsApp glyphs, broken-link fixes, mobile Students Login mutual exclusion (`SiteHeader.tsx`, `SiteFooter.tsx`, `Icons.tsx`, `globals.css`) | `src/components/layout/chrome.test.ts` | done | `implementer` (`874ae1c`, `f97bab2`, `eefa01e`, `b2ccb5b`) |
| SECURITY | `next.config.ts` security headers, bounded enquiry slugs (`schemas.ts`), rate-limiter pruning (`rate-limit.ts`), mobile Students Login (`SiteHeader.tsx`) | `npm run check` | done | `implementer` (`a949ea3`) |
| S10 | Removed starter UI (`setup`, `interview`, `feedback`); responsive wrap polish & `.gitignore` cleanup | `e2e/smoke.spec.ts` | done | `implementer` (`2e58757`) |
| GATE | All diff files + Next.js `AGENTS.md`/`tsconfig.json` sync | `npm run check && npm run build && npm run test:e2e && npm run eval` | done | `reviewer`, `security-auditor`, `ui-verifier`, `docs-keeper` |
