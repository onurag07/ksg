# KSG India Website Redesign — Design Specification

**Date:** 2026-12-06
**Branch:** `chore/agent-orchestration`
**Stitch Project:** `KSG India Website Redesign` (`projects/7523676788232374854`)
**Stitch Design System:** `KSG India — Design System` (`assets/canvas_node_node_9698642809892752609`)

---

## 1. Goal & Scope

Complete the 11-page KSG India (`ksgindia.com`) UPSC/IAS digital platform across two coordinated stages using specialized agent teams:

1. **Stage 1 — Stitch Design Completion:** Use a parallel Stitch MCP agent team (`EnableMCPTools: true`) to generate the 5 missing `1280px` desktop screens inside `projects/7523676788232374854` using `KSG India — Design System`, then download and archive all 11 screens (HTML + `=w1280` PNGs) under `.stitch/`.
2. **Stage 2 — Next.js 16 Implementation:** Replace the starter UI scaffold (`/setup`, `/interview`, `/feedback`) with the 11 KSG India routes, typed Zod data catalogs, and validated `/api/counseling` + `/api/admission` handlers via sequential `<=5`-file vertical slices under `.agents/ORCHESTRATION.md`.

### Non-Goals & Vercel Zero-Database Constraint
- No separate `MOBILE` Stitch screens (mobile `390px` responsiveness is implemented directly in Next.js using the `-mobile` typography scale and single-column collapse rules from `KSG India — Design System`).
- **Vercel Zero-Database Readiness:** No external database, ORM, Redis, live payment gateway SDK, or new npm runtime/build dependencies. All 11 routes pre-render cleanly (`generateStaticParams` + `dynamicParams = false` on `/courses/[slug]`), and `/api/counseling` + `/api/admission` run as stateless Next.js Route Handlers with zero required environment variables (returning instant confirmation reference IDs with best-effort per-instance rate limiting).
- `src/lib/interview.ts`, `src/prompts/interview.ts`, and `evals/` remain intact so `npm run eval` stays green while starter UI routes are retired.

---

## 2. Unified 11-Page Sitemap

| # | Route | Page Title | Stitch Screen | Status in Stitch |
|---|-------|-----------|---------------|------------------|
| 1 | `/` | Home — KSG India | `Home — KSG India` (`node_7262491889573191441`) | Existing |
| 2 | `/about` | About Us & Dr. Khan | `About Us & Dr. Khan` (`node_18115582900403021008`) | Existing |
| 3 | `/courses` | Courses & Programs | `Courses & Programs` (`node_11352303624075655047`) | Existing |
| 4 | `/admissions` | Admission & Fee Portal | `Admission & Fee Portal` (`node_10346018071680429092`) | Existing |
| 5 | `/upsc-hub` | UPSC Exam Hub | `UPSC Exam Hub` (`node_2512727288470281217`) | Existing |
| 6 | `/current-affairs` | Current Affairs & Blog | `Current Affairs & Blog` (`node_1111909398295136773`) | Existing |
| 7 | `/courses/[slug]` | Course Detail & Batch Compare | `Course Detail & Batch Compare` | Stage 1 New |
| 8 | `/centers` | Centers & Branches | `Centers & Branches` | Stage 1 New |
| 9 | `/results` | Results & Toppers | `Results & Toppers` | Stage 1 New |
| 10 | `/test-series` | Test Series & AWSDP+ | `Test Series & AWSDP+` | Stage 1 New |
| 11 | `/contact` | Contact & Book Counseling | `Contact & Book Counseling` | Stage 1 New |

---

## 3. Stage 1 — Stitch Agent Team Architecture

### Team Composition
1. **5 Parallel `stitch-designer` Subagents (`EnableMCPTools: true`):**
   - One worker per missing screen (#7–#11), running concurrently via `call_mcp_tool` against `stitch:generate_screen_from_text`.
   - Fixed parameters per call:
     - `projectId`: `"7523676788232374854"`
     - `designSystem`: `"assets/canvas_node_node_9698642809892752609"`
     - `deviceType`: `"DESKTOP"`
   - Each prompt includes the `KSG India — Civic Academy Design System` palette/typography/grid block, consistent header/footer links across the 11 routes, and page-specific content requirements (GS Foundation/AFC/KOL/PMP/NEEV, multi-city centers, CSE results, AWSDP+/Prelims/Mains test schedules, counseling enquiry).
2. **1 `stitch-sync` Worker (`EnableMCPTools: true` + repo write to `.stitch/`):**
   - Runs after all 5 screens finish generating.
   - Calls `stitch:get_project`, `stitch:list_screens`, `stitch:get_screen`, and `stitch:download_file` for all 11 screens.
   - Writes `.stitch/metadata.json`, `.stitch/DESIGN.md`, and `.stitch/designs/<slug>.html` + `.stitch/designs/<slug>.png` (`=w1280`).

---

## 4. Stage 2 — Next.js 16 Architecture & Visual System

### 4.1 Zero-Dependency Design System (`src/app/globals.css` + `src/app/layout.tsx`)
- **Fonts (`next/font/google`):** `Newsreader` (`--font-display`), `Plus_Jakarta_Sans` (`--font-sans`), `JetBrains_Mono` (`--font-mono`).
- **Color Tokens (`KSG India — Civic Academy Design System`):**
  - Primary Oxford Cobalt: `#00236F`, container `#1E3A8A`, inverse `#B6C4FF`
  - Secondary Warm Amber: `#904D00`, container `#FFEDE3`, accent `#D97707`
  - Surfaces: Cool Mist `#F7F9FC`, Pure Surface `#FFFFFF`, containers `#F2F4F7` / `#ECEEF1` / `#E6E8EB`
  - Text & Outlines: `#191C1E` (`on-surface`), `#444651` (`on-surface-variant`), `#757682` (`outline`), `#C5C5D3` (`outline-variant`)
  - Semantic: Success `#15803D`, Warning `#B45309`, Error `#BA1A1A` / `#FFDAD6`
- **Grid & Responsive Rules:**
  - `1280px` max container, `24px` desktop gutters/page margin, `64px` section spacing, `4px` radius (`2px` badges, `9999px` status dots/avatars).
  - Below `768px` (`390px` mobile target): strict single-column collapse, `16px` page margins, `32px` section gaps, `-mobile` typography scale (`32px`/`28px`/`24px`), `>=44px` tap targets, and zero horizontal scroll.
- **Icons:** Inline accessible `<svg aria-hidden="true">` primitives in `src/components/ui/Icons.tsx` (zero runtime dependency on external icon CDN fonts).

### 4.2 Server / Client Boundaries
- **Server Components (default):** `RootLayout`, `SiteFooter`, all 11 page entrypoints (`page.tsx` with per-route `Metadata`), `SectionHeader`, `Breadcrumbs`, `CourseCard`, `StatGrid`, `AccordionGroup` (native `<details>`/`<summary>`).
- **Client Components (`"use client"` leaf nodes only):**
  - `SiteHeader` / `MobileNavDrawer` (menu toggle, Escape key close, focus management)
  - `Tabs` (roving `tabindex`, Left/Right arrow navigation, `aria-selected`, `role="tabpanel"`)
  - `LanguageToggle` (English / Hindi study material & syllabus preview switcher)
  - `CoursesFilterClient` (track/format/medium filter + comparison selector)
  - `CentersHubFilterClient` (city/program center filter + UPSC Hub/Current Affairs category filter)
  - `EnquiryForm` (shared validated client form for `/contact` and `/admissions`)

---

## 5. Domain Data, API Contracts & Error Handling

### 5.1 Zod Schemas & Catalog (`src/lib/ksg/`)
- `src/lib/ksg/schemas.ts` defines strict schemas:
  - `CourseProgramSchema` (`slug`, `code`, `title`, `titleHi`, `category`, `format`, `medium`, `durationMonths`, `feeInr`, `highlights`, `syllabusModules`, `nextBatchDate`, `centers`)
  - `CenterLocationSchema` (`id`, `city`, `branchName`, `address`, `phone`, `timings`, `programsOffered`, `isFlagship`)
  - `TopperResultSchema` (`id`, `name`, `rank`, `year`, `program`, `attemptNote`, `quote`, `optionalSubject`)
  - `TestSeriesItemSchema` (`id`, `title`, `stage`, `medium`, `totalTests`, `mode`, `feeInr`, `scheduleNote`)
  - `CurrentAffairsBriefSchema` (`id`, `title`, `titleHi`, `category`, `publishedDate`, `summary`, `summaryHi`, `tags`)
  - `ExamResourceSchema` (`id`, `title`, `stage`, `medium`, `format`, `summary`)
  - `CounselingRequestSchema` and `AdmissionEnquirySchema` (name 2–80 chars, 10-digit Indian mobile `/^[6-9]\d{9}$/`, valid email, preferred center/course/medium, optional message <=500 chars, honeypot `website: z.literal("").optional()`).
- Catalog datasets in `src/lib/ksg/data/*.ts` parse against these schemas at import time so invalid content fails build/tests immediately.

### 5.2 API Routes (`src/app/api/`)
- **`POST /api/counseling`** (`src/app/api/counseling/route.ts`)
- **`POST /api/admission`** (`src/app/api/admission/route.ts`)
- **Handler Pipeline:**
  1. Verify `content-type: application/json` and reject payloads `>16 KB` (`413`).
  2. Apply sliding-window per-IP rate limiter (`src/lib/ksg/rate-limit.ts`, e.g., 10 requests / 60s → `429` with `Retry-After` header).
  3. Parse JSON safely (`400` on malformed JSON), check honeypot (`website` non-empty → `400` generic rejection), and run `safeParse` on the Zod schema (`400` with `{ error, fieldErrors }`).
  4. Return `201` with `{ referenceId, status: "received", submittedAt, summary }` using deterministic/random non-PII reference codes (`KSG-CNS-XXXXXX` / `KSG-ADM-XXXXXX`).
  5. Log only non-PII metadata (`route`, `status`, `referenceId`); never log request bodies, names, emails, or phones.
- **Client Error & Fallback States:** `EnquiryForm` displays field-level validation messages linked via `aria-describedby`, `aria-invalid="true"`, pending button state, and an `aria-live="polite"` status banner covering success, `400`, `429`, and offline/network errors.

---

## 6. Multi-Agent Implementation Slices & Verification Plan

Following `.agents/ORCHESTRATION.md`, Stage 2 executes strictly on `chore/agent-orchestration` (no git worktrees) with `<=5` owned files per slice:

| Slice | Title | Owned App/Lib Files (`<=5`) | Owned Test Files (`test-writer`) | Verification |
|-------|-------|-----------------------------|----------------------------------|--------------|
| S1 | Tokens & Global Chrome | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/Icons.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx` | `src/components/layout/chrome.test.ts` (`renderToStaticMarkup` landmark/nav checks) | `npm run check` |
| S2 | Shared UI Primitives | `src/components/ui/Primitives.tsx`, `src/components/ui/Tabs.tsx`, `src/components/ui/AccordionGroup.tsx`, `src/components/ui/LanguageToggle.tsx`, `src/components/ui/EnquiryForm.tsx` | `src/components/ui/ui.test.ts` (`renderToStaticMarkup` ARIA/semantic checks) | `npm run check` |
| S3 | Zod Schemas & Catalog | `src/lib/ksg/schemas.ts`, `src/lib/ksg/data/courses.ts`, `src/lib/ksg/data/centers-results.ts`, `src/lib/ksg/data/exam-current.ts`, `src/lib/ksg/queries.ts` | `src/lib/ksg/queries.test.ts` | `npm run check` |
| S4 | Public Enquiry APIs | `src/lib/ksg/rate-limit.ts`, `src/app/api/counseling/route.ts`, `src/app/api/admission/route.ts` | `src/app/api/counseling/route.test.ts`, `src/app/api/admission/route.test.ts` | `npm run check` |
| S5 | Home, About & Results | `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/results/page.tsx`, `src/components/ksg/HomeSections.tsx` | `e2e/core-pages.spec.ts` (Playwright + axe for `/`, `/about`, `/results`) | `npm run check` |
| S6 | Courses, Detail & Tests | `src/app/courses/page.tsx`, `src/app/courses/[slug]/page.tsx`, `src/app/test-series/page.tsx`, `src/components/ksg/CoursesFilterClient.tsx` | `src/lib/ksg/courses-routes.test.ts` | `npm run check` |
| S7 | Centers, Hub & Current Affairs | `src/app/centers/page.tsx`, `src/app/upsc-hub/page.tsx`, `src/app/current-affairs/page.tsx`, `src/components/ksg/CentersHubFilterClient.tsx` | `src/lib/ksg/centers-hub.test.ts` | `npm run check` |
| S8 | Admissions, Contact & Cleanup | `src/app/admissions/page.tsx`, `src/app/contact/page.tsx`, delete `src/app/setup/page.tsx`, `src/app/interview/page.tsx`, `src/app/feedback/page.tsx` | `e2e/smoke.spec.ts` (all 11 routes, axe-core, EN/HI toggle, forms) | `npm run check && npm run build && npm run test:e2e` |

### Final Quality Gates
1. `reviewer` and `security-auditor` run in parallel on the complete diff (Blockers resolved via `implementer`, max 2 loops).
2. `ui-verifier` verifies `npm run build` and `npm run test:e2e` across all 11 routes at `1280x800` desktop and `390x844` mobile (screenshots in `test-results/`, zero axe-core violations, zero horizontal overflow, form error/success states).
3. `npm run eval` passes without regressions.
4. `docs-keeper` updates `AGENTS.md` and `docs/specs/ksg-india-redesign.md` slice statuses.
