# KSG India Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. **Project override:** Never use `git worktree` (`AGENTS.md` / `.agents/ORCHESTRATION.md`). Execute Stage 1 Stitch tasks in parallel, then execute Stage 2 Next.js slices sequentially on branch `chore/agent-orchestration`, running `npm run check` and committing after each green slice.

**Goal:** Complete the 5 remaining desktop screens in Stitch project `KSG India Website Redesign` (`7523676788232374854`), sync all 11 Stitch designs into `.stitch/`, and build the 11-page Next.js 16 + TypeScript + Zod KSG India platform with Playwright + axe-core verification.

**Architecture:** Stage 1 uses 5 parallel Stitch MCP subagents (`EnableMCPTools: true`) pinned to `assets/canvas_node_node_9698642809892752609` plus a sync worker to persist `.stitch/designs/`. Stage 2 implements zero-dependency CSS design tokens (`globals.css` + `next/font/google`), Server-first App Router pages, Zod-validated domain data (`src/lib/ksg/`), rate-limited enquiry APIs (`/api/counseling`, `/api/admission`), and Playwright + axe-core checks via `<=5`-file disjoint slices.

**Tech Stack:** Next.js 16.5, React 19.3, TypeScript 6 (strict), Zod 4.6, Vitest 5 (node env + `react-dom/server`), Playwright 1.65 + `@axe-core/playwright`, Stitch MCP (`call_mcp_tool`).

**Vercel Zero-Database Deployment Guarantees:**
- Zero database drivers, ORMs, or required runtime/build environment variables (`.env.example` needs no DB keys).
- All 10 static routes (`/`, `/about`, `/courses`, `/admissions`, `/upsc-hub`, `/current-affairs`, `/centers`, `/results`, `/test-series`, `/contact`) plus `/courses/[slug]` (via `generateStaticParams()` and `dynamicParams = false`) pre-render cleanly during `next build`.
- `POST /api/counseling` and `POST /api/admission` run as stateless Next.js Route Handlers (Vercel Serverless Functions): they validate payloads with Zod, enforce honeypot + best-effort per-instance rate limits, log zero PII, and return instant confirmation reference IDs (`KSG-CNS-XXXXXX` / `KSG-ADM-XXXXXX`) without writing to an external DB.
- Verify `npm run build` succeeds with zero environment variables set before handoff (never deploy or `git push` automatically).

---

## Shared Stitch Design System Block (Include in All Stage 1 Prompts)

```text
DESIGN SYSTEM (REQUIRED — KSG India Civic Academy Design System):
- Design System ID: assets/canvas_node_node_9698642809892752609
- Palette: Oxford Cobalt primary (#00236F / container #1E3A8A, on-primary #FFFFFF), Warm Amber secondary/CTA (#904D00 / accent #D97707, container #FFEDE3), Cool Mist canvas (#F7F9FC), Pure White cards (#FFFFFF), subtle slate containers (#F2F4F7, #ECEEF1), Charcoal Ink text (#191C1E), muted text (#444651), hairline border (#C5C5D3).
- Typography: Newsreader (serif) for Display & Section Headlines, Plus Jakarta Sans for UI, navigation & body copy, JetBrains Mono for batch codes, dates, phone numbers (tabular-nums) & fees.
- Layout & Shape: 12-column architectural grid, 1280px max width, 24px gutters, crisp 4px border radius (2px badges), hairline dividers instead of heavy shadows.
- Global Navigation Links: Home, About, Courses, Test Series, Centers, Results, UPSC Hub, Current Affairs | CTAs: Book Counseling, Admissions.
- Tone: Direct, scholarly, authoritative, mentor-led (Dr. A.R. Khan / Khan Study Group).
```

---

### Task 1: Generate 5 Missing Desktop Screens in Stitch (Parallel Stitch Agent Team)

**Scope:** Stitch Project `7523676788232374854` (remote Stitch workspace only, no repo files).

- [ ] **Step 1: Define a `stitch-designer` subagent (`EnableMCPTools: true`, `EnableWriteTools: false`)**

Use `define_subagent` with `Name: "stitch-designer"`, `EnableMCPTools: true`, `EnableWriteTools: false`. System prompt instructs the worker to invoke `call_mcp_tool` on `ServerName: "stitch"`, `ToolName: "generate_screen_from_text"` exactly once with `projectId: "7523676788232374854"`, `designSystem: "assets/canvas_node_node_9698642809892752609"`, `deviceType: "DESKTOP"`, and return the created screen ID + title.

- [ ] **Step 2: Invoke 5 parallel `stitch-designer` subagents for screens #7–#11**

1. **Worker 1 (`Course Detail & Batch Compare`):**
   Prompt includes the Shared Design System Block + page structure:
   - Breadcrumb (`Home / Courses / GS Foundation & CSAT`), hero with batch code (`GSF-2027-ORN`), duration (`12 Months`), medium (`English & Hindi`), fee (`INR 1,45,000`), primary CTA `Enroll / Admission Portal`, secondary CTA `Book Free Counseling`.
   - 4-module accordion syllabus (`Prelims & CSAT`, `GS Mains I-IV`, `AWSDP+ Answer Writing`, `Mentorship & Test Series`).
   - Side-by-side 5-program comparison table (`GS Foundation`, `Advance Foundation (AFC)`, `KSG Online Learning (KOL)`, `Personalized Mentorship (PMP)`, `NEEV NCERT`) with duration, format, medium, mentorship ratio, and fee.
2. **Worker 2 (`Centers & Branches`):**
   Prompt includes the Shared Design System Block + page structure:
   - City filter tabs (`All Centers`, `Delhi NCR`, `North & Central`, `East & South`) and flagship campus highlight (`Old Rajendra Nagar, New Delhi` + `Mukherjee Nagar`).
   - Structured architectural cards for 8 centers (`Delhi ORN`, `Delhi Mukherjee Nagar`, `Jaipur`, `Bhopal`, `Indore`, `Patna`, `Bengaluru`, `Kolkata`) showing address, landline/mobile in `tabular-nums`, counseling hours, and offered batches.
   - Campus visit & demo class CTA banner.
3. **Worker 3 (`Results & Toppers`):**
   Prompt includes the Shared Design System Block + page structure:
   - Institutional track-record stat bar (`2,400+` Civil Servants mentored, Top-10 All India Ranks across consecutive CSE cycles, Mock Interview & GS Foundation alumni).
   - Filterable topper showcase grid with Rank badge (`AIR 1`, `AIR 4`, `AIR 9`, `AIR 14`, `AIR 22`, `AIR 31`), candidate name, CSE year, KSG program (`PMP`, `GS Foundation`, `Mock Interview`), optional subject, and strategy quote.
   - Editorial testimonial pull-quote from Dr. A.R. Khan and link to `/contact`.
4. **Worker 4 (`Test Series & AWSDP+`):**
   Prompt includes the Shared Design System Block + page structure:
   - Program stage tabs (`All Tests`, `Prelims PTS`, `Mains MTS`, `AWSDP+ Daily`, `Optional`).
   - Feature split explaining KSG's `AWSDP+` (Answer Writing Skill Development Programme) 48-hour copy evaluation rubric and 1-on-1 mentor feedback.
   - Tabular test schedule matrix with test count, mode (`Offline + KOL`), medium (`English / Hindi`), start date, fee, and enroll CTA.
5. **Worker 5 (`Contact & Book Counseling`):**
   Prompt includes the Shared Design System Block + page structure:
   - Two-column architectural split: Left column with accessible 1-on-1 Free Counseling form (`Full Name`, `10-Digit Mobile`, `Email Address`, `Target UPSC Year`, `Preferred Track`, `Preferred Center`, `Medium: English/Hindi`, `Query`, `Book Free Counseling` submit button); Right column with Central Helpline (`9654376543` in `JetBrains Mono`), office hours, and direct links to `/admissions` and `/centers`.

- [ ] **Step 3: Verify all 11 screens exist in Stitch**

Wait for all 5 subagent completion messages; confirm `list_screens` returns 11 desktop screens (the 6 original + 5 new).

---

### Task 2: Sync All 11 Stitch Designs & Metadata Locally

**Files:**
- Create: `.stitch/metadata.json`
- Create: `.stitch/DESIGN.md`
- Create: `.stitch/designs/<11-slugs>.html` and `.stitch/designs/<11-slugs>.png`

- [ ] **Step 1: Define and invoke `stitch-sync` subagent (`EnableMCPTools: true`, `EnableWriteTools: true`)**

Instruct `stitch-sync` to:
1. Call `stitch:get_project` (`projects/7523676788232374854`), `stitch:list_screens` (`7523676788232374854`), and `stitch:list_design_systems` (`7523676788232374854`).
2. Write `.stitch/metadata.json` and `.stitch/DESIGN.md` (from the `designMd` field).
3. For each of the 11 screens (`home`, `about`, `courses`, `admissions`, `upsc-hub`, `current-affairs`, `course-detail`, `centers`, `results`, `test-series`, `contact`), call `stitch:get_screen` and download `htmlCode.downloadUrl` to `.stitch/designs/<slug>.html` and `screenshot.downloadUrl` (with `=w1280` appended when hosted on `lh3.googleusercontent.com`) to `.stitch/designs/<slug>.png`.

- [ ] **Step 2: Verify `.stitch/` artifacts on disk**

Run: `ls -1 .stitch/designs/*.html | wc -l && ls -1 .stitch/designs/*.png | wc -l`
Expected: `11` and `11`.

- [ ] **Step 3: Commit `.stitch/` reference snapshot**

```bash
git add .stitch/
git commit -m "chore(design): sync 11 KSG India Stitch screens and design system"
```

---

### Task 3 (Slice S1): Design Tokens & Global Chrome

**Files:**
- Modify: `src/app/globals.css` (create)
- Modify: `src/app/layout.tsx`
- Create: `src/components/ui/Icons.tsx`
- Create: `src/components/layout/SiteHeader.tsx`
- Create: `src/components/layout/SiteFooter.tsx`
- Test: `src/components/layout/chrome.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing test `src/components/layout/chrome.test.ts`**

```ts
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

describe("Global layout chrome", () => {
  it("renders accessible primary navigation with all top-level KSG routes", () => {
    const html = renderToStaticMarkup(createElement(SiteHeader));
    expect(html).toContain("<header");
    expect(html).toContain('aria-label="Primary"');
    for (const href of [
      "/",
      "/about",
      "/courses",
      "/test-series",
      "/centers",
      "/results",
      "/upsc-hub",
      "/current-affairs",
      "/admissions",
      "/contact",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain("Book Counseling");
  });

  it("renders semantic footer with center quick-links and tabular helpline", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter));
    expect(html).toContain("<footer");
    expect(html).toContain("9654376543");
    expect(html).toContain("Old Rajendra Nagar");
  });
});
```

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run src/components/layout/chrome.test.ts`
Expected: FAIL (`Cannot find module '@/components/layout/SiteHeader'`).

- [ ] **Step 3: (`implementer`) Implement `src/components/ui/Icons.tsx`**

```tsx
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function ArrowRightIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}
```

- [ ] **Step 4: (`implementer`) Implement `src/components/layout/SiteHeader.tsx` and `src/components/layout/SiteFooter.tsx`**

`src/components/layout/SiteHeader.tsx`:
```tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/test-series", label: "Test Series" },
  { href: "/centers", label: "Centers" },
  { href: "/results", label: "Results" },
  { href: "/upsc-hub", label: "UPSC Hub" },
  { href: "/current-affairs", label: "Current Affairs" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container header-inner">
        <Link href="/" className="brand-mark">
          <span className="brand-monogram" aria-hidden="true">KSG</span>
          <span className="brand-text">
            <strong>KSG India</strong>
            <span>Khan Study Group</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="desktop-nav">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/admissions" className="btn btn-secondary">
            Admissions
          </Link>
          <Link href="/contact" className="btn btn-accent">
            Book Counseling
          </Link>
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile" className="mobile-nav">
          <div className="container mobile-nav-inner">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admissions" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Admissions &amp; Fees
                </Link>
              </li>
              <li>
                <Link href="/contact" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Book Counseling
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
```

`src/components/layout/SiteFooter.tsx`:
```tsx
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="eyebrow">KHAN STUDY GROUP · EST. 2008</p>
          <h2 className="footer-heading">Civic Academy for Civil Services</h2>
          <p className="muted-copy">
            Structured General Studies, CSAT, Personalized Mentorship (PMP), and Answer Writing across offline campuses and KSG Online Learning (KOL).
          </p>
          <p className="mono-meta">
            Central Helpline: <a href="tel:+919654376543" className="tabular-nums">9654376543</a>
          </p>
        </div>

        <div>
          <h3 className="footer-col-title">Programs</h3>
          <ul className="footer-links">
            <li><Link href="/courses">All Programs</Link></li>
            <li><Link href="/courses/gs-foundation">GS Foundation &amp; CSAT</Link></li>
            <li><Link href="/courses/advance-foundation">Advance Foundation (AFC)</Link></li>
            <li><Link href="/courses/kol-online">KSG Online Learning (KOL)</Link></li>
            <li><Link href="/test-series">Test Series &amp; AWSDP+</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Aspirant Resources</h3>
          <ul className="footer-links">
            <li><Link href="/upsc-hub">UPSC Exam Hub</Link></li>
            <li><Link href="/current-affairs">Current Affairs &amp; Blog</Link></li>
            <li><Link href="/results">Results &amp; Toppers</Link></li>
            <li><Link href="/about">About Dr. A.R. Khan</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-col-title">Campuses &amp; Admissions</h3>
          <ul className="footer-links">
            <li><Link href="/centers">Old Rajendra Nagar &amp; 7 Cities</Link></li>
            <li><Link href="/admissions">Admission &amp; Fee Portal</Link></li>
            <li><Link href="/contact">Book Free Counseling</Link></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} KSG India (Khan Study Group). All rights reserved.</p>
        <p className="mono-meta">Bilingual Support: English &amp; हिन्दी</p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: (`implementer`) Create `src/app/globals.css` and update `src/app/layout.tsx`**

`src/app/globals.css`:
```css
:root {
  --color-primary: #00236f;
  --color-on-primary: #ffffff;
  --color-primary-container: #1e3a8a;
  --color-secondary: #904d00;
  --color-on-secondary: #ffffff;
  --color-secondary-container: #ffede3;
  --color-on-secondary-container: #4d2600;
  --color-accent: #d97707;
  --color-success: #15803d;
  --color-warning: #b45309;
  --color-error: #ba1a1a;
  --color-error-container: #ffdad6;
  --color-bg: #f7f9fc;
  --color-surface: #ffffff;
  --color-surface-low: #f2f4f7;
  --color-surface-mid: #eceef1;
  --color-surface-high: #e6e8eb;
  --color-ink: #191c1e;
  --color-ink-muted: #444651;
  --color-outline: #757682;
  --color-outline-variant: #c5c5d3;
  --radius-sm: 2px;
  --radius: 4px;
  --radius-md: 6px;
  --radius-full: 9999px;
  --container-max: 1280px;
  --gutter: 24px;
  --section-gap: 64px;
  --transition-fast: 120ms ease-out;
  --transition-surface: 220ms cubic-bezier(0.2, 0, 0, 1);
}

*, *::before, *::after { box-sizing: border-box; }
html { font-size: 16px; background: var(--color-bg); color: var(--color-ink); }
body {
  margin: 0;
  font-family: var(--font-sans), system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  background: var(--color-bg);
  color: var(--color-ink);
  overflow-x: hidden;
}

h1, h2, .display-serif {
  font-family: var(--font-display), Georgia, serif;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0;
}
h1 { font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 600; }
h2 { font-size: clamp(1.5rem, 2.5vw, 2.25rem); font-weight: 600; }
h3, h4 { font-family: var(--font-sans), sans-serif; margin: 0; line-height: 1.3; }
p { margin: 0; }
a { color: var(--color-primary); text-decoration-thickness: 1px; text-underline-offset: 3px; }

.tabular-nums { font-variant-numeric: tabular-nums; }
.mono-meta { font-family: var(--font-mono), monospace; font-size: 0.75rem; letter-spacing: 0.04em; color: var(--color-ink-muted); }
.eyebrow {
  font-family: var(--font-mono), monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-secondary);
}
.muted-copy { color: var(--color-ink-muted); font-size: 0.9375rem; }

.container { width: 100%; max-width: var(--container-max); margin: 0 auto; padding-inline: 24px; }
.section { padding-block: 56px; border-bottom: 1px solid var(--color-outline-variant); }
.section-alt { background: var(--color-surface-low); }

.grid-12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--gutter); }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gutter); }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--gutter); }
.grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.stack-sm { display: flex; flex-direction: column; gap: 8px; }
.stack-md { display: flex; flex-direction: column; gap: 16px; }
.stack-lg { display: flex; flex-direction: column; gap: 24px; }
.row-wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }

.skip-link {
  position: absolute; left: -9999px; top: 8px; z-index: 100;
  background: var(--color-primary); color: var(--color-on-primary);
  padding: 10px 16px; border-radius: var(--radius); font-weight: 600;
}
.skip-link:focus { left: 16px; }

.site-header {
  position: sticky; top: 0; z-index: 40;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-outline-variant);
}
.header-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 72px; }
.brand-mark { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--color-ink); }
.brand-monogram {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: var(--radius);
  background: var(--color-primary); color: var(--color-on-primary);
  font-family: var(--font-display), serif; font-weight: 700; font-size: 0.95rem;
}
.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
.brand-text span { font-size: 0.75rem; color: var(--color-ink-muted); }

.nav-list { display: flex; align-items: center; gap: 18px; list-style: none; margin: 0; padding: 0; }
.nav-link { font-size: 0.875rem; font-weight: 600; color: var(--color-ink); text-decoration: none; white-space: nowrap; padding-block: 8px; }
.nav-link:hover, .nav-link:focus-visible { color: var(--color-primary); text-decoration: underline; }

.header-actions { display: flex; align-items: center; gap: 10px; }
.mobile-menu-btn { display: none; }
.mobile-nav { border-top: 1px solid var(--color-outline-variant); background: var(--color-surface); padding-block: 16px; }
.mobile-nav ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.mobile-nav-link { display: flex; align-items: center; min-height: 44px; padding-inline: 8px; font-weight: 600; text-decoration: none; color: var(--color-ink); border-radius: var(--radius); }
.mobile-nav-link:hover { background: var(--color-surface-low); color: var(--color-primary); }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 10px 18px; border-radius: var(--radius);
  font-size: 0.875rem; font-weight: 600; text-decoration: none; cursor: pointer;
  border: 1px solid transparent; transition: background-color var(--transition-fast), border-color var(--transition-fast);
}
.btn:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, button:focus-visible {
  outline: 2px solid var(--color-primary); outline-offset: 2px;
}
.btn-primary { background: var(--color-primary); color: var(--color-on-primary); }
.btn-primary:hover { background: var(--color-primary-container); }
.btn-secondary { background: var(--color-surface); color: var(--color-primary); border-color: var(--color-outline-variant); }
.btn-secondary:hover { border-color: var(--color-primary); background: var(--color-surface-low); }
.btn-accent { background: var(--color-secondary); color: var(--color-on-secondary); }
.btn-accent:hover { opacity: 0.92; }
.btn[disabled] { opacity: 0.6; cursor: not-allowed; }
.icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 44px; min-height: 44px; border-radius: var(--radius);
  border: 1px solid var(--color-outline-variant); background: var(--color-surface); color: var(--color-ink); cursor: pointer;
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-outline-variant);
  border-radius: var(--radius);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.card-interactive { transition: border-color var(--transition-fast); }
.card-interactive:hover { border-color: var(--color-primary); }
.badge {
  display: inline-flex; align-items: center; width: fit-content;
  padding: 3px 8px; border-radius: var(--radius-sm);
  font-family: var(--font-mono), monospace; font-size: 0.7rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.05em;
  background: var(--color-surface-mid); color: var(--color-ink);
}
.badge-accent { background: var(--color-secondary-container); color: var(--color-on-secondary-container); }

.tablist { display: flex; flex-wrap: wrap; gap: 8px; border-bottom: 1px solid var(--color-outline-variant); }
.tab-btn {
  min-height: 44px; padding: 10px 16px; background: transparent; border: none;
  border-bottom: 2px solid transparent; cursor: pointer; font-weight: 600; font-size: 0.875rem; color: var(--color-ink-muted);
}
.tab-btn[aria-selected="true"] { border-bottom-color: var(--color-primary); color: var(--color-primary); }

.accordion-group { border: 1px solid var(--color-outline-variant); border-radius: var(--radius); background: var(--color-surface); }
.accordion-item + .accordion-item { border-top: 1px solid var(--color-outline-variant); }
.accordion-summary {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 18px 20px; cursor: pointer; font-weight: 600; list-style: none; min-height: 44px;
}
.accordion-body { padding: 0 20px 18px; color: var(--color-ink-muted); font-size: 0.9375rem; }

.form-field { display: flex; flex-direction: column; gap: 6px; }
.form-label { font-size: 0.8125rem; font-weight: 600; color: var(--color-ink); }
.form-input {
  width: 100%; min-height: 44px; padding: 10px 12px; border-radius: var(--radius);
  border: 1px solid var(--color-outline-variant); background: var(--color-surface);
  color: var(--color-ink); font-family: inherit; font-size: 0.9375rem;
}
.form-error { font-size: 0.8125rem; color: var(--color-error); font-weight: 500; }
.status-banner {
  padding: 14px 16px; border-radius: var(--radius); border: 1px solid var(--color-outline-variant);
  background: var(--color-surface-low); font-size: 0.9rem;
}
.status-success { border-color: var(--color-success); background: #f0fdf4; color: #14532d; }
.status-error { border-color: var(--color-error); background: var(--color-error-container); color: #690005; }

.table-wrap { width: 100%; overflow-x: auto; border: 1px solid var(--color-outline-variant); border-radius: var(--radius); background: var(--color-surface); }
.data-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem; }
.data-table th, .data-table td { padding: 14px 16px; border-bottom: 1px solid var(--color-outline-variant); vertical-align: top; }
.data-table th { background: var(--color-surface-low); font-weight: 600; color: var(--color-ink); }

.site-footer { background: var(--color-surface); padding-top: 48px; padding-bottom: 32px; }
.footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 32px; padding-bottom: 32px; border-bottom: 1px solid var(--color-outline-variant); }
.footer-heading { font-size: 1.375rem; margin-block: 8px 12px; }
.footer-col-title { font-size: 0.875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; }
.footer-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; font-size: 0.875rem; }
.footer-links a { color: var(--color-ink-muted); text-decoration: none; }
.footer-links a:hover { color: var(--color-primary); text-decoration: underline; }
.footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-top: 20px; font-size: 0.8125rem; color: var(--color-ink-muted); }

@media (max-width: 1024px) {
  .desktop-nav { display: none; }
  .mobile-menu-btn { display: inline-flex; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  .container { padding-inline: 16px; }
  .section { padding-block: 36px; }
  .grid-12, .grid-2, .grid-3, .grid-4, .footer-grid { grid-template-columns: 1fr; }
  .header-actions .btn-secondary { display: none; }
}
```

`src/app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "KSG India | UPSC & IAS Coaching — Khan Study Group",
    template: "%s | KSG India",
  },
  description:
    "Khan Study Group (KSG India) UPSC Civil Services coaching: GS Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), PMP Mentorship, AWSDP+, and multi-city centers.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Run check and commit**

Run: `npm run check`
Expected: PASS (`chrome.test.ts` + `interview.test.ts` green, typecheck & lint green).
```bash
git add src/app/globals.css src/app/layout.tsx src/components/ui/Icons.tsx src/components/layout/
git commit -m "feat(ui): add KSG Civic Academy design tokens, header, and footer"
```

---

### Task 4 (Slice S2): Shared UI Primitives

**Files:**
- Create: `src/components/ui/Primitives.tsx`
- Create: `src/components/ui/Tabs.tsx`
- Create: `src/components/ui/AccordionGroup.tsx`
- Create: `src/components/ui/LanguageToggle.tsx`
- Create: `src/components/ui/EnquiryForm.tsx`
- Test: `src/components/ui/ui.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing test `src/components/ui/ui.test.ts`**

```ts
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AccordionGroup } from "@/components/ui/AccordionGroup";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Breadcrumbs, SectionHeader } from "@/components/ui/Primitives";
import { Tabs } from "@/components/ui/Tabs";

describe("Shared UI primitives", () => {
  it("renders SectionHeader and Breadcrumbs semantically", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(Breadcrumbs, { items: [{ label: "Home", href: "/" }, { label: "Courses" }] }),
        createElement(SectionHeader, { eyebrow: "TRACKS", title: "Flagship Programs", subtitle: "Structured UPSC preparation." }),
      ),
    );
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain("Flagship Programs");
  });

  it("renders accessible Tabs, AccordionGroup, and LanguageToggle", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(Tabs, {
          label: "Formats",
          items: [
            { id: "all", label: "All", content: createElement("p", null, "All formats") },
            { id: "kol", label: "Online", content: createElement("p", null, "Online format") },
          ],
        }),
        createElement(AccordionGroup, {
          items: [{ id: "gs1", title: "GS Paper I", body: "History & Geography", defaultOpen: true }],
        }),
        createElement(LanguageToggle, {
          value: "en",
          onChange: () => {},
        }),
      ),
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain("<details");
    expect(html).toContain("English");
    expect(html).toContain("हिन्दी");
  });

  it("renders labeled EnquiryForm fields for counseling and admission modes", () => {
    const html = renderToStaticMarkup(
      createElement(EnquiryForm, {
        endpoint: "/api/counseling",
        mode: "counseling",
        courseOptions: [{ slug: "gs-foundation", title: "GS Foundation & CSAT" }],
        centerOptions: [{ id: "delhi-orn", label: "Delhi — Old Rajendra Nagar" }],
      }),
    );
    expect(html).toContain("Full Name");
    expect(html).toContain("Mobile Number");
    expect(html).toContain("Book Free Counseling");
  });
});
```

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run src/components/ui/ui.test.ts`
Expected: FAIL (`Cannot find module '@/components/ui/Primitives'`).

- [ ] **Step 3: (`implementer`) Create the 5 UI primitive modules**

`src/components/ui/Primitives.tsx`:
```tsx
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div className="stack-sm">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {subtitle && <p className="muted-copy" style={{ maxWidth: "65ch" }}>{subtitle}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mono-meta" style={{ marginBottom: 16 }}>
      <ol className="row-wrap" style={{ listStyle: "none", margin: 0, padding: 0, gap: 8 }}>
        {items.map((item, idx) => (
          <li key={item.label} className="row-wrap" style={{ gap: 8 }}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "accent";
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`btn btn-${variant}`}>
      {children}
      <ArrowRightIcon size={16} />
    </Link>
  );
}

export function StatGrid({ stats }: { stats: Array<{ value: string; label: string; note?: string }> }) {
  return (
    <div className="grid-4">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <span className="display-serif tabular-nums" style={{ fontSize: "2rem", fontWeight: 600, color: "var(--color-primary)" }}>
            {s.value}
          </span>
          <strong style={{ fontSize: "0.95rem" }}>{s.label}</strong>
          {s.note && <span className="mono-meta">{s.note}</span>}
        </div>
      ))}
    </div>
  );
}
```

`src/components/ui/Tabs.tsx`:
```tsx
"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({ label, items }: { label: string; items: TabItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    const nextItem = items[nextIndex];
    if (nextItem) setActiveId(nextItem.id);
  }

  return (
    <div className="stack-md">
      <div role="tablist" aria-label={label} className="tablist">
        {items.map((item, index) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className="tab-btn"
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <div
            key={item.id}
            role="tabpanel"
            id={`panel-${item.id}`}
            aria-labelledby={`tab-${item.id}`}
            hidden={!selected}
          >
            {selected ? item.content : null}
          </div>
        );
      })}
    </div>
  );
}
```

`src/components/ui/AccordionGroup.tsx`:
```tsx
import { ChevronDownIcon } from "@/components/ui/Icons";

export interface AccordionItemData {
  id: string;
  title: string;
  body: string;
}

export function AccordionGroup({
  items,
}: {
  items: Array<AccordionItemData & { defaultOpen?: boolean }>;
}) {
  return (
    <div className="accordion-group">
      {items.map((item) => (
        <details key={item.id} className="accordion-item" open={item.defaultOpen}>
          <summary className="accordion-summary">
            <span>{item.title}</span>
            <ChevronDownIcon />
          </summary>
          <div className="accordion-body">
            <p>{item.body}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
```

`src/components/ui/LanguageToggle.tsx`:
```tsx
"use client";

export type StudyLanguage = "en" | "hi";

export function LanguageToggle({
  value,
  onChange,
}: {
  value: StudyLanguage;
  onChange: (lang: StudyLanguage) => void;
}) {
  return (
    <div role="group" aria-label="Study material language" className="row-wrap" style={{ gap: 8 }}>
      <button
        type="button"
        aria-pressed={value === "en"}
        className={value === "en" ? "btn btn-primary" : "btn btn-secondary"}
        onClick={() => onChange("en")}
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={value === "hi"}
        className={value === "hi" ? "btn btn-primary" : "btn btn-secondary"}
        onClick={() => onChange("hi")}
      >
        हिन्दी (Hindi)
      </button>
    </div>
  );
}
```

`src/components/ui/EnquiryForm.tsx`:
```tsx
"use client";

import { useState, type FormEvent } from "react";

interface OptionItem {
  slug?: string;
  id?: string;
  title?: string;
  label?: string;
}

export function EnquiryForm({
  endpoint,
  mode,
  courseOptions,
  centerOptions,
}: {
  endpoint: "/api/counseling" | "/api/admission";
  mode: "counseling" | "admission";
  courseOptions: OptionItem[];
  centerOptions: OptionItem[];
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [targetYear, setTargetYear] = useState("2027");
  const [courseSlug, setCourseSlug] = useState(courseOptions[0]?.slug ?? "gs-foundation");
  const [centerId, setCenterId] = useState(centerOptions[0]?.id ?? "delhi-orn");
  const [medium, setMedium] = useState<"en" | "hi">("en");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ kind: "idle" | "success" | "error"; text: string }>({
    kind: "idle",
    text: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setFieldErrors({});
    setStatus({ kind: "idle", text: "" });

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          targetYear,
          courseSlug,
          centerId,
          medium,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        referenceId?: string;
        summary?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok) {
        const mapped: Record<string, string> = {};
        if (data.fieldErrors) {
          for (const [k, msgs] of Object.entries(data.fieldErrors)) {
            if (msgs[0]) mapped[k] = msgs[0];
          }
        }
        setFieldErrors(mapped);
        setStatus({
          kind: "error",
          text: data.error ?? "Please verify the highlighted fields and try again.",
        });
        return;
      }

      setStatus({
        kind: "success",
        text: `Request confirmed (${data.referenceId}). ${data.summary ?? "Our academic counselor will contact you shortly."}`,
      });
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        kind: "error",
        text: "Network error submitting request. Call Central Helpline 9654376543 or retry.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card stack-md" noValidate>
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor={`${mode}-website`}>Website</label>
        <input
          id={`${mode}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-name`}>Full Name *</label>
          <input
            id={`${mode}-name`}
            name="name"
            className="form-input"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${mode}-name-err` : undefined}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Aarav Sharma"
          />
          {fieldErrors.name && <span id={`${mode}-name-err`} className="form-error">{fieldErrors.name}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-phone`}>Mobile Number (10 digits) *</label>
          <input
            id={`${mode}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            className="form-input tabular-nums"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? `${mode}-phone-err` : undefined}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
          />
          {fieldErrors.phone && <span id={`${mode}-phone-err`} className="form-error">{fieldErrors.phone}</span>}
        </div>
      </div>

      <div className="grid-2">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-email`}>Email Address *</label>
          <input
            id={`${mode}-email`}
            name="email"
            type="email"
            className="form-input"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${mode}-email-err` : undefined}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aspirant@example.com"
          />
          {fieldErrors.email && <span id={`${mode}-email-err`} className="form-error">{fieldErrors.email}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-year`}>Target UPSC Year</label>
          <select id={`${mode}-year`} name="targetYear" className="form-input" value={targetYear} onChange={(e) => setTargetYear(e.target.value)}>
            <option value="2026">UPSC CSE 2026</option>
            <option value="2027">UPSC CSE 2027</option>
            <option value="2028">UPSC CSE 2028</option>
          </select>
        </div>
      </div>

      <div className="grid-3">
        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-course`}>Program</label>
          <select id={`${mode}-course`} name="courseSlug" className="form-input" value={courseSlug} onChange={(e) => setCourseSlug(e.target.value)}>
            {courseOptions.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-center`}>Preferred Center / Mode</label>
          <select id={`${mode}-center`} name="centerId" className="form-input" value={centerId} onChange={(e) => setCenterId(e.target.value)}>
            {centerOptions.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={`${mode}-medium`}>Study Medium</label>
          <select id={`${mode}-medium`} name="medium" className="form-input" value={medium} onChange={(e) => setMedium(e.target.value as "en" | "hi")}>
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor={`${mode}-message`}>Questions or Batch Notes</label>
        <textarea
          id={`${mode}-message`}
          name="message"
          rows={3}
          className="form-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Optional background, optional subject, or scholarship enquiry"
        />
      </div>

      {status.kind !== "idle" && (
        <div role="status" aria-live="polite" className={`status-banner status-${status.kind}`}>
          {status.text}
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Submitting..." : mode === "admission" ? "Submit Admission Enquiry" : "Book Free Counseling"}
        </button>
      </div>
    </form>
  );
}
```

- [ ] **Step 4: Run check and commit**

Run: `npm run check`
Expected: PASS.
```bash
git add src/components/ui/
git commit -m "feat(ui): add accessible Tabs, AccordionGroup, LanguageToggle, and EnquiryForm"
```

---

### Task 5 (Slice S3): Zod Domain Schemas & KSG Catalog

**Files:**
- Create: `src/lib/ksg/schemas.ts`
- Create: `src/lib/ksg/data/courses.ts`
- Create: `src/lib/ksg/data/centers-results.ts`
- Create: `src/lib/ksg/data/exam-current.ts`
- Create: `src/lib/ksg/queries.ts`
- Test: `src/lib/ksg/queries.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing test `src/lib/ksg/queries.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import {
  CounselingRequestSchema,
  AdmissionEnquirySchema,
} from "@/lib/ksg/schemas";
import {
  filterCenters,
  filterCourses,
  getAllCourses,
  getCourseBySlug,
  getFeaturedToppers,
  getLatestCurrentAffairs,
} from "@/lib/ksg/queries";

describe("KSG Zod schemas and catalog queries", () => {
  it("loads all flagship KSG programs including GS Foundation, AFC, KOL, PMP, NEEV", () => {
    const courses = getAllCourses();
    const slugs = courses.map((c) => c.slug);
    expect(slugs).toEqual(
      expect.arrayContaining(["gs-foundation", "advance-foundation", "kol-online", "pmp-mentorship", "neev-ncert"]),
    );
    expect(getCourseBySlug("gs-foundation")?.code).toBe("GSF-2027");
    expect(getCourseBySlug("nonexistent")).toBeNull();
  });

  it("filters courses by format and medium", () => {
    const online = filterCourses({ format: "online" });
    expect(online.length).toBeGreaterThanOrEqual(1);
    expect(online.every((c) => c.format === "online" || c.format === "hybrid")).toBe(true);

    const hindi = filterCourses({ medium: "hi" });
    expect(hindi.every((c) => c.medium === "hi" || c.medium === "bilingual")).toBe(true);
  });

  it("filters centers by region and returns toppers and current affairs", () => {
    expect(filterCenters("Delhi NCR").length).toBeGreaterThanOrEqual(2);
    expect(getFeaturedToppers().length).toBeGreaterThanOrEqual(4);
    expect(getLatestCurrentAffairs().length).toBeGreaterThanOrEqual(4);
  });

  it("validates counseling and admission payloads strictly", () => {
    expect(
      CounselingRequestSchema.safeParse({
        name: "Ananya Verma",
        phone: "9876543210",
        email: "ananya@example.com",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }).success,
    ).toBe(true);

    expect(
      AdmissionEnquirySchema.safeParse({
        name: "A",
        phone: "12345",
        email: "bad-email",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }).success,
    ).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run src/lib/ksg/queries.test.ts`
Expected: FAIL (`Cannot find module '@/lib/ksg/schemas'`).

- [ ] **Step 3: (`implementer`) Create `src/lib/ksg/schemas.ts`, `data/*.ts`, and `queries.ts`**

`src/lib/ksg/schemas.ts`:
```ts
import { z } from "zod";

export const StudyMediumSchema = z.enum(["en", "hi", "bilingual"]);
export const CourseFormatSchema = z.enum(["offline", "online", "hybrid"]);

export const CourseProgramSchema = z.object({
  slug: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  category: z.enum(["foundation", "mentorship", "online", "ncert", "optional"]),
  format: CourseFormatSchema,
  medium: StudyMediumSchema,
  durationMonths: z.number().int().positive(),
  feeInr: z.number().int().positive(),
  mentorshipRatio: z.string().min(1),
  nextBatchDate: z.string().min(1),
  summary: z.string().min(10),
  summaryHi: z.string().min(10),
  highlights: z.array(z.string().min(1)).min(3),
  syllabusModules: z.array(z.object({ id: z.string(), title: z.string(), body: z.string() })).min(3),
  centers: z.array(z.string().min(1)).min(1),
});

export const CenterLocationSchema = z.object({
  id: z.string().min(1),
  city: z.string().min(1),
  region: z.enum(["Delhi NCR", "North & Central", "East & South"]),
  branchName: z.string().min(1),
  address: z.string().min(5),
  phone: z.string().min(10),
  timings: z.string().min(1),
  programsOffered: z.array(z.string().min(1)).min(1),
  isFlagship: z.boolean().default(false),
});

export const TopperResultSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  rank: z.number().int().positive(),
  year: z.number().int().min(2015).max(2026),
  program: z.string().min(1),
  optionalSubject: z.string().min(1),
  attemptNote: z.string().min(1),
  quote: z.string().min(10),
});

export const TestSeriesItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  stage: z.enum(["Prelims PTS", "Mains MTS", "AWSDP+ Daily", "Optional"]),
  medium: StudyMediumSchema,
  totalTests: z.number().int().positive(),
  mode: z.string().min(1),
  startDate: z.string().min(1),
  feeInr: z.number().int().positive(),
  evaluationSla: z.string().min(1),
});

export const CurrentAffairsBriefSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  category: z.enum(["Polity & Governance", "Economy", "Environment & Sci-Tech", "International Relations"]),
  publishedDate: z.string().min(1),
  summary: z.string().min(10),
  summaryHi: z.string().min(10),
  gsPaper: z.string().min(1),
});

export const ExamResourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  titleHi: z.string().min(1),
  stage: z.enum(["Prelims", "Mains", "Interview"]),
  format: z.string().min(1),
  summary: z.string().min(10),
});

const BaseEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name (min 2 characters).").max(80),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  targetYear: z.enum(["2026", "2027", "2028"]).default("2027"),
  courseSlug: z.string().trim().min(1),
  centerId: z.string().trim().min(1),
  medium: z.enum(["en", "hi"]).default("en"),
  message: z.string().trim().max(500).optional().default(""),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const CounselingRequestSchema = BaseEnquirySchema;
export const AdmissionEnquirySchema = BaseEnquirySchema;

export type CourseProgram = z.infer<typeof CourseProgramSchema>;
export type CenterLocation = z.infer<typeof CenterLocationSchema>;
export type TopperResult = z.infer<typeof TopperResultSchema>;
export type TestSeriesItem = z.infer<typeof TestSeriesItemSchema>;
export type CurrentAffairsBrief = z.infer<typeof CurrentAffairsBriefSchema>;
export type ExamResource = z.infer<typeof ExamResourceSchema>;
```

`src/lib/ksg/data/courses.ts`:
```ts
import { z } from "zod";
import { CourseProgramSchema, type CourseProgram } from "@/lib/ksg/schemas";

const RAW_COURSES: CourseProgram[] = [
  {
    slug: "gs-foundation",
    code: "GSF-2027",
    title: "General Studies Foundation & CSAT",
    titleHi: "सामान्य अध्ययन फाउंडेशन एवं सीसैट",
    category: "foundation",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 12,
    feeInr: 145000,
    mentorshipRatio: "1:25 Mentor Group",
    nextBatchDate: "15 Jan 2027",
    summary: "Comprehensive integrated Prelims, Mains, and CSAT coverage anchored by Dr. A.R. Khan and senior KSG faculty.",
    summaryHi: "डॉ. ए.आर. खान और वरिष्ठ संकाय के मार्गदर्शन में प्रारंभिक, मुख्य परीक्षा और सीसैट की संपूर्ण एकीकृत तैयारी।",
    highlights: ["900+ classroom & live hybrid hours", "Integrated AWSDP+ daily answer writing", "Bilingual printed & digital study booklets"],
    syllabusModules: [
      { id: "gs1", title: "GS Paper I — History, Art & Culture, Geography, Indian Society", body: "Structured NCERT-to-advanced coverage with weekly thematic mapping." },
      { id: "gs2", title: "GS Paper II — Polity, Constitution, Governance & IR", body: "Case-law analysis, parliamentary workflow modules, and Current Connect integration." },
      { id: "gs3", title: "GS Paper III & IV — Economy, Environment, Tech & Ethics", body: "Economic Survey workshops, case-study ethics drills, and CSAT quantitative reasoning." },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "Jaipur", "Bhopal", "Patna", "KSG Online (KOL)"],
  },
  {
    slug: "advance-foundation",
    code: "AFC-2028",
    title: "Advance Foundation Course (AFC)",
    titleHi: "एडवांस फाउंडेशन कोर्स (AFC)",
    category: "foundation",
    format: "offline",
    medium: "bilingual",
    durationMonths: 24,
    feeInr: 175000,
    mentorshipRatio: "1:20 Cohort Mentor",
    nextBatchDate: "02 Feb 2027",
    summary: "Two-year undergraduate and early-starter track building foundational conceptual clarity before full-intensity Mains drills.",
    summaryHi: "स्नातक छात्रों के लिए दो वर्षीय कार्यक्रम जो वैचारिक स्पष्टता और उत्तर लेखन कौशल का क्रमिक विकास करता है।",
    highlights: ["Year 1 NEEV NCERT + Newspaper decoding", "Year 2 Full GS + CSAT + Mains Test Series", "Weekend schedule compatible with college degrees"],
    syllabusModules: [
      { id: "afc1", title: "Phase 1 — Foundation NCERT & Analytical Reading", body: "6-month bridge on polity, economy, and geography fundamentals." },
      { id: "afc2", title: "Phase 2 — Core GS I-IV & Essay Framework", body: "Full UPSC syllabus coverage paired with fortnightly sectional evaluations." },
      { id: "afc3", title: "Phase 3 — Prelims & Mains Test Readiness", body: "Full-length simulated testing and interview orientation." },
    ],
    centers: ["Delhi ORN", "Jaipur", "Indore", "Bengaluru"],
  },
  {
    slug: "kol-online",
    code: "KOL-2027",
    title: "KSG Online Learning (KOL)",
    titleHi: "केएसजी ऑनलाइन लर्निंग (KOL)",
    category: "online",
    format: "online",
    medium: "bilingual",
    durationMonths: 12,
    feeInr: 98000,
    mentorshipRatio: "1:30 Digital Mentor",
    nextBatchDate: "20 Jan 2027",
    summary: "Live interactive Delhi classroom stream with recorded archive, digital AWSDP+ copy evaluation, and live doubt rooms.",
    summaryHi: "दिल्ली कक्षाओं का लाइव प्रसारण, रिकॉर्डेड आर्काइव और डिजिटल उत्तर-पुस्तिका मूल्यांकन।",
    highlights: ["Live two-way doubt resolution", "48-hour Mains copy evaluation turnaround", "24-month replay access in English & Hindi"],
    syllabusModules: [
      { id: "kol1", title: "Live Interactive GS & CSAT Lectures", body: "Synchronized with Old Rajendra Nagar academic calendar." },
      { id: "kol2", title: "Digital Current Connect & Nitya Parikshan", body: "Daily MCQs and Mains prompts via student portal." },
      { id: "kol3", title: "1-on-1 Online Mentor Reviews", body: "Bi-weekly strategy calls for working professionals and outstation aspirants." },
    ],
    centers: ["KSG Online (KOL)"],
  },
  {
    slug: "pmp-mentorship",
    code: "PMP-2027",
    title: "Personalized Mentorship Program (PMP)",
    titleHi: "पर्सनलाइज्ड मेंटरशिप प्रोग्राम (PMP)",
    category: "mentorship",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 8,
    feeInr: 68000,
    mentorshipRatio: "1:10 Dedicated Mentor",
    nextBatchDate: "10 Jan 2027",
    summary: "Diagnostic score-improvement track for repeaters and Mains-ready aspirants focusing on answer enrichment and test calibration.",
    summaryHi: "मुख्य परीक्षा और रैंक सुधार के इच्छुक अभ्यर्थियों के लिए व्यक्तिगत मेंटरशिप एवं साप्ताहिक लक्ष्य समीक्षा।",
    highlights: ["Weekly personalized study timetable", "Line-by-line Mains answer audits", "Optional & Essay structure coaching"],
    syllabusModules: [
      { id: "pmp1", title: "Diagnostic Assessment & Gap Map", body: "Past attempt audit across Prelims elimination accuracy and Mains marks." },
      { id: "pmp2", title: "Weekly Target Sprints & Value Addition", body: "Data points, committees, and constitutional articles mapped per paper." },
      { id: "pmp3", title: "Full-Length Mains & Prelims Calibration", body: "Simulated exam cycles with mentor debriefs." },
    ],
    centers: ["Delhi ORN", "Mukherjee Nagar", "KSG Online (KOL)"],
  },
  {
    slug: "neev-ncert",
    code: "NEEV-2027",
    title: "NEEV — NCERT Foundation Program",
    titleHi: "नींव — एनसीईआरटी फाउंडेशन",
    category: "ncert",
    format: "hybrid",
    medium: "bilingual",
    durationMonths: 4,
    feeInr: 24000,
    mentorshipRatio: "1:35 Batch Mentor",
    nextBatchDate: "25 Jan 2027",
    summary: "Intensive Class VI–XII NCERT synthesis building conceptual terminology and MCQ precision for first-time UPSC beginners.",
    summaryHi: "प्रथम बार तैयारी करने वाले छात्रों के लिए कक्षा 6 से 12 तक की एनसीईआरटी पुस्तकों का समग्र अध्ययन।",
    highlights: ["Complete Class VI-XII NCERT mastery", "Chapter-wise UPSC PYQ linkage", "Bilingual concept workbooks"],
    syllabusModules: [
      { id: "neev1", title: "History & Polity NCERT Core", body: "Chronological timelines and constitutional foundations." },
      { id: "neev2", title: "Geography & Economy Fundamentals", body: "Maps, climatology, and macro-economic indicators." },
      { id: "neev3", title: "Science & NCERT Practice Tests", body: "Weekly objective and short-answer checkpoints." },
    ],
    centers: ["Delhi ORN", "Bhopal", "Patna", "Kolkata", "KSG Online (KOL)"],
  },
];

export const COURSES_CATALOG: CourseProgram[] = z.array(CourseProgramSchema).parse(RAW_COURSES);
```

`src/lib/ksg/data/centers-results.ts`:
```ts
import { z } from "zod";
import {
  CenterLocationSchema,
  TopperResultSchema,
  type CenterLocation,
  type TopperResult,
} from "@/lib/ksg/schemas";

const RAW_CENTERS: CenterLocation[] = [
  {
    id: "delhi-orn",
    city: "New Delhi",
    region: "Delhi NCR",
    branchName: "Old Rajendra Nagar (Flagship)",
    address: "Bada Bazar Marg, Old Rajendra Nagar, New Delhi 110060",
    phone: "9654376543",
    timings: "Mon–Sat · 08:30 AM – 07:30 PM",
    programsOffered: ["GS Foundation", "AFC", "PMP", "AWSDP+"],
    isFlagship: true,
  },
  {
    id: "delhi-mukherjee",
    city: "New Delhi",
    region: "Delhi NCR",
    branchName: "Mukherjee Nagar",
    address: "Batra Cinema Road, Mukherjee Nagar, New Delhi 110009",
    phone: "9717380832",
    timings: "Mon–Sat · 09:00 AM – 07:00 PM",
    programsOffered: ["GS Foundation (English & Hindi)", "NEEV", "Test Series"],
    isFlagship: true,
  },
  {
    id: "jaipur",
    city: "Jaipur",
    region: "North & Central",
    branchName: "Tonk Road Campus",
    address: "Gopalpura Bypass, Tonk Road, Jaipur 302018",
    phone: "8290800441",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "AFC", "RAS + UPSC Integrated"],
    isFlagship: false,
  },
  {
    id: "bhopal",
    city: "Bhopal",
    region: "North & Central",
    branchName: "MP Nagar Zone II",
    address: "Plot 42, Zone II, Maharana Pratap Nagar, Bhopal 462011",
    phone: "7554007234",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "NEEV", "Test Series"],
    isFlagship: false,
  },
  {
    id: "indore",
    city: "Indore",
    region: "North & Central",
    branchName: "Bhawarkuan Academic Center",
    address: "AB Road, Bhawarkuan Square, Indore 452001",
    phone: "7314009123",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "AFC", "AWSDP+"],
    isFlagship: false,
  },
  {
    id: "patna",
    city: "Patna",
    region: "East & South",
    branchName: "Boring Road Center",
    address: "West Boring Canal Road, Patna 800001",
    phone: "6122557890",
    timings: "Mon–Sat · 08:30 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "NEEV", "Test Series"],
    isFlagship: false,
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "East & South",
    branchName: "Vijayanagar Campus",
    address: "Chord Road, Vijayanagar, Bengaluru 560040",
    phone: "8041234567",
    timings: "Mon–Sat · 09:00 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "AFC", "Weekend KOL Hub"],
    isFlagship: false,
  },
  {
    id: "kolkata",
    city: "Kolkata",
    region: "East & South",
    branchName: "Salt Lake Sector V",
    address: "EP Block, Sector V, Bidhannagar, Kolkata 700091",
    phone: "3340012345",
    timings: "Mon–Sat · 09:30 AM – 06:30 PM",
    programsOffered: ["GS Foundation", "NEEV", "Test Series"],
    isFlagship: false,
  },
];

const RAW_TOPPERS: TopperResult[] = [
  {
    id: "ishita-kishore",
    name: "Ishita Kishore",
    rank: 1,
    year: 2022,
    program: "KSG Mock Interview & Mentorship",
    optionalSubject: "Political Science & IR",
    attemptNote: "AIR 1 · UPSC CSE",
    quote: "Structured mock panel feedback at KSG helped sharpen policy balance and composure under cross-questioning.",
  },
  {
    id: "shrutisharma",
    name: "Shruti Sharma",
    rank: 1,
    year: 2021,
    program: "KSG Interview Guidance",
    optionalSubject: "History",
    attemptNote: "AIR 1 · UPSC CSE",
    quote: "Focused DAF interrogation with Dr. Khan's panel surfaced blind spots weeks before the UPSC board.",
  },
  {
    id: "garima-lohia",
    name: "Garima Lohia",
    rank: 2,
    year: 2022,
    program: "AWSDP+ & Personality Test",
    optionalSubject: "Commerce & Accountancy",
    attemptNote: "AIR 2 · UPSC CSE",
    quote: "Daily timed answer writing turned abstract notes into crisp 7-minute Mains responses.",
  },
  {
    id: "srushti-deshmukh",
    name: "Srushti Jayant Deshmukh",
    rank: 5,
    year: 2018,
    program: "GS Foundation & Mock Interview",
    optionalSubject: "Sociology",
    attemptNote: "AIR 5 · First Attempt",
    quote: "Consistent answer evaluation and mentor accountability kept my first-attempt schedule disciplined.",
  },
  {
    id: "tina-dabi",
    name: "Tina Dabi",
    rank: 1,
    year: 2015,
    program: "KSG Personality Test Program",
    optionalSubject: "Political Science & IR",
    attemptNote: "AIR 1 · First Attempt",
    quote: "KSG's analytical current-affairs framing elevated both my GS Mains structure and interview depth.",
  },
  {
    id: "athar-aamir",
    name: "Athar Aamir Khan",
    rank: 2,
    year: 2015,
    program: "GS Test Series & Mentorship",
    optionalSubject: "Philosophy",
    attemptNote: "AIR 2 · UPSC CSE",
    quote: "Dr. Khan's emphasis on clarity over jargon transformed how I approached Ethics and GS II.",
  },
];

export const CENTERS_CATALOG: CenterLocation[] = z.array(CenterLocationSchema).parse(RAW_CENTERS);
export const TOPPERS_CATALOG: TopperResult[] = z.array(TopperResultSchema).parse(RAW_TOPPERS);
```

`src/lib/ksg/data/exam-current.ts`:
```ts
import { z } from "zod";
import {
  CurrentAffairsBriefSchema,
  ExamResourceSchema,
  TestSeriesItemSchema,
  type CurrentAffairsBrief,
  type ExamResource,
  type TestSeriesItem,
} from "@/lib/ksg/schemas";

const RAW_TEST_SERIES: TestSeriesItem[] = [
  {
    id: "pts-2027",
    title: "KSG Prelims Test Series (PTS — 32 Tests)",
    stage: "Prelims PTS",
    medium: "bilingual",
    totalTests: 32,
    mode: "Offline + KOL Online",
    startDate: "18 Jan 2027",
    feeInr: 12500,
    evaluationSla: "Instant All-India Ranking & Detailed Explanations",
  },
  {
    id: "mts-2027",
    title: "Integrated Mains Test Series (MTS — 20 Tests)",
    stage: "Mains MTS",
    medium: "bilingual",
    totalTests: 20,
    mode: "Offline + Digital Upload",
    startDate: "25 Jan 2027",
    feeInr: 18000,
    evaluationSla: "48-Hour Faculty Evaluation + 1-on-1 Review",
  },
  {
    id: "awsdp-plus",
    title: "AWSDP+ Daily Answer Writing Sprint",
    stage: "AWSDP+ Daily",
    medium: "bilingual",
    totalTests: 120,
    mode: "Daily Hybrid",
    startDate: "Rolling Monday Intake",
    feeInr: 14500,
    evaluationSla: "Daily Mentor Rubric & Model Synopsis (EN/HI)",
  },
  {
    id: "opt-psir",
    title: "PSIR & Geography Optional Test Series",
    stage: "Optional",
    medium: "en",
    totalTests: 12,
    mode: "Offline + KOL Online",
    startDate: "05 Feb 2027",
    feeInr: 16000,
    evaluationSla: "72-Hour Subject Specialist Audit",
  },
];

const RAW_CURRENT_AFFAIRS: CurrentAffairsBrief[] = [
  {
    id: "ca-fiscal-federalism",
    title: "16th Finance Commission Terms & State Devolution Mechanics",
    titleHi: "16वें वित्त आयोग की शर्तें और राज्यों को कर हस्तांतरण",
    category: "Economy",
    publishedDate: "2026-12-05",
    summary: "Analysis of horizontal equity weights, green transition incentives, and fiscal deficit trajectories for GS Paper III.",
    summaryHi: "जीएस पेपर III के लिए क्षैतिज समानता मानदंड और राजकोषीय घाटे के लक्ष्यों का विश्लेषण।",
    gsPaper: "GS III",
  },
  {
    id: "ca-digital-public-infra",
    title: "Governance Standards for Sovereign Digital Public Infrastructure",
    titleHi: "डिजिटल सार्वजनिक अवसंरचना (DPI) के लिए शासन मानक",
    category: "Polity & Governance",
    publishedDate: "2026-12-04",
    summary: "Interoperability, consent architecture, and grievance redressal frameworks mapped to GS Paper II.",
    summaryHi: "जीएस पेपर II के लिए अंतर-संचालनीयता और डेटा सहमति ढांचे की समीक्षा।",
    gsPaper: "GS II",
  },
  {
    id: "ca-green-hydrogen",
    title: "National Green Hydrogen Mission Electrolyser Targets",
    titleHi: "राष्ट्रीय हरित हाइड्रोजन मिशन और इलेक्ट्रोलाइज़र लक्ष्य",
    category: "Environment & Sci-Tech",
    publishedDate: "2026-12-03",
    summary: "Industrial decarbonization pathways for steel and fertilizer sectors with Prelims statement traps.",
    summaryHi: "इस्पात एवं उर्वरक क्षेत्रों में डीकार्बोनाइजेशन और प्रारंभिक परीक्षा के प्रमुख बिंदु।",
    gsPaper: "GS III",
  },
  {
    id: "ca-indo-pacific-maritime",
    title: "Indo-Pacific Maritime Domain Awareness & Blue Economy Treaties",
    titleHi: "हिंद-प्रशांत समुद्री जागरूकता और नीली अर्थव्यवस्था समझौते",
    category: "International Relations",
    publishedDate: "2026-12-02",
    summary: "Strategic chokepoints, BBNJ treaty implications, and India's SAGAR diplomacy.",
    summaryHi: "रणनीतिक समुद्री मार्ग और भारत की सागर कूटनीति का जीएस II विश्लेषण।",
    gsPaper: "GS II",
  },
];

const RAW_EXAM_RESOURCES: ExamResource[] = [
  {
    id: "res-prelims-pyq",
    title: "UPSC Prelims 10-Year Subject-Wise PYQ Matrix",
    titleHi: "यूपीएससी प्रारंभिक परीक्षा 10-वर्षीय विषयवार प्रश्न बैंक",
    stage: "Prelims",
    format: "Bilingual PDF + Interactive Index",
    summary: "Topic-tagged previous year questions across Polity, Economy, Environment, and Modern History.",
  },
  {
    id: "res-mains-syllabus",
    title: "Micro-Decoded UPSC Mains Syllabus (GS I–IV & Essay)",
    titleHi: "यूपीएससी मुख्य परीक्षा सूक्ष्म पाठ्यक्रम (GS I–IV एवं निबंध)",
    stage: "Mains",
    format: "Editorial Reference Guide",
    summary: "Line-by-line breakdown of UPSC Mains keywords paired with standard reference books.",
  },
  {
    id: "res-ciwp",
    title: "Current Connect (CIWP) Monthly Compendium",
    titleHi: "करेंट कनेक्ट (CIWP) मासिक संकलन",
    stage: "Mains",
    format: "English & Hindi Digest",
    summary: "Curated PIB, PRS, and editorial syntheses ready for Mains value addition.",
  },
  {
    id: "res-daf-prep",
    title: "Personality Test & DAF Diagnostic Checklist",
    titleHi: "व्यक्तित्व परीक्षण और DAF तैयारी मार्गदर्शिका",
    stage: "Interview",
    format: "Board Simulation Framework",
    summary: "Structured checklist covering home state, academic background, service preference, and ethical dilemmas.",
  },
];

export const TEST_SERIES_CATALOG: TestSeriesItem[] = z.array(TestSeriesItemSchema).parse(RAW_TEST_SERIES);
export const CURRENT_AFFAIRS_CATALOG: CurrentAffairsBrief[] = z.array(CurrentAffairsBriefSchema).parse(RAW_CURRENT_AFFAIRS);
export const EXAM_RESOURCES_CATALOG: ExamResource[] = z.array(ExamResourceSchema).parse(RAW_EXAM_RESOURCES);
```

`src/lib/ksg/queries.ts`:
```ts
import { CENTERS_CATALOG, TOPPERS_CATALOG } from "@/lib/ksg/data/centers-results";
import { COURSES_CATALOG } from "@/lib/ksg/data/courses";
import {
  CURRENT_AFFAIRS_CATALOG,
  EXAM_RESOURCES_CATALOG,
  TEST_SERIES_CATALOG,
} from "@/lib/ksg/data/exam-current";
import type {
  CenterLocation,
  CourseProgram,
  CurrentAffairsBrief,
  ExamResource,
  TestSeriesItem,
  TopperResult,
} from "@/lib/ksg/schemas";

export function getAllCourses(): CourseProgram[] {
  return COURSES_CATALOG;
}

export function getCourseBySlug(slug: string): CourseProgram | null {
  return COURSES_CATALOG.find((c) => c.slug === slug) ?? null;
}

export function filterCourses(filters: {
  format?: "offline" | "online" | "hybrid" | "all";
  medium?: "en" | "hi" | "bilingual" | "all";
}): CourseProgram[] {
  return COURSES_CATALOG.filter((course) => {
    const formatMatch =
      !filters.format ||
      filters.format === "all" ||
      course.format === filters.format ||
      (filters.format !== "offline" && course.format === "hybrid");
    const mediumMatch =
      !filters.medium ||
      filters.medium === "all" ||
      course.medium === filters.medium ||
      course.medium === "bilingual";
    return formatMatch && mediumMatch;
  });
}

export function filterCenters(region?: string): CenterLocation[] {
  if (!region || region === "All") return CENTERS_CATALOG;
  return CENTERS_CATALOG.filter((c) => c.region === region);
}

export function getFeaturedToppers(): TopperResult[] {
  return TOPPERS_CATALOG;
}

export function getAllTestSeries(): TestSeriesItem[] {
  return TEST_SERIES_CATALOG;
}

export function getLatestCurrentAffairs(): CurrentAffairsBrief[] {
  return CURRENT_AFFAIRS_CATALOG;
}

export function getExamResources(): ExamResource[] {
  return EXAM_RESOURCES_CATALOG;
}
```

- [ ] **Step 4: Run check and commit**

Run: `npm run check`
Expected: PASS.
```bash
git add src/lib/ksg/
git commit -m "feat(domain): add Zod schemas, KSG catalog data, and query tests"
```

---

### Task 6 (Slice S4): Public Enquiry API Routes & Rate Limiter

**Files:**
- Create: `src/lib/ksg/rate-limit.ts`
- Create: `src/app/api/counseling/route.ts`
- Create: `src/app/api/admission/route.ts`
- Test: `src/app/api/counseling/route.test.ts`
- Test: `src/app/api/admission/route.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing route tests**

`src/app/api/counseling/route.test.ts`:
```ts
import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/counseling/route";
import { resetRateLimiter } from "@/lib/ksg/rate-limit";

function makeRequest(body: unknown, ip = "192.0.2.10", contentType = "application/json") {
  return new Request("http://localhost:3000/api/counseling", {
    method: "POST",
    headers: { "content-type": contentType, "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/counseling", () => {
  beforeEach(() => resetRateLimiter());

  it("returns 201 with referenceId for valid counseling payload", async () => {
    const res = await POST(
      makeRequest({
        name: "Rohan Mehta",
        phone: "9876543210",
        email: "rohan@example.com",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }),
    );
    expect(res.status).toBe(201);
    const json = (await res.json()) as { referenceId: string; status: string };
    expect(json.referenceId).toMatch(/^KSG-CNS-/);
    expect(json.status).toBe("received");
  });

  it("returns 400 on malformed JSON or invalid fields", async () => {
    const badJson = await POST(makeRequest("{not-json"));
    expect(badJson.status).toBe(400);

    const invalidFields = await POST(
      makeRequest({ name: "R", phone: "123", email: "nope", courseSlug: "gs-foundation", centerId: "delhi-orn" }),
    );
    expect(invalidFields.status).toBe(400);
  });

  it("returns 429 after exceeding per-IP rate limit", async () => {
    const payload = {
      name: "Rohan Mehta",
      phone: "9876543210",
      email: "rohan@example.com",
      courseSlug: "gs-foundation",
      centerId: "delhi-orn",
    };
    for (let i = 0; i < 10; i += 1) {
      const ok = await POST(makeRequest(payload, "198.51.100.7"));
      expect(ok.status).toBe(201);
    }
    const blocked = await POST(makeRequest(payload, "198.51.100.7"));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBeTruthy();
  });
});
```

`src/app/api/admission/route.test.ts`:
```ts
import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/admission/route";
import { resetRateLimiter } from "@/lib/ksg/rate-limit";

describe("POST /api/admission", () => {
  beforeEach(() => resetRateLimiter());

  it("returns 201 with KSG-ADM referenceId for valid enquiry", async () => {
    const req = new Request("http://localhost:3000/api/admission", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.5" },
      body: JSON.stringify({
        name: "Priya Nair",
        phone: "9811122233",
        email: "priya@example.com",
        targetYear: "2027",
        courseSlug: "kol-online",
        centerId: "kol-online",
        medium: "hi",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    const json = (await res.json()) as { referenceId: string };
    expect(json.referenceId).toMatch(/^KSG-ADM-/);
  });

  it("rejects honeypot-filled bots with 400", async () => {
    const req = new Request("http://localhost:3000/api/admission", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.6" },
      body: JSON.stringify({
        name: "Bot User",
        phone: "9811122233",
        email: "bot@example.com",
        courseSlug: "kol-online",
        centerId: "delhi-orn",
        website: "https://spam.example",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
```

- [ ] **Step 2: Run tests to verify RED**

Run: `npx vitest run src/app/api/counseling/route.test.ts src/app/api/admission/route.test.ts`
Expected: FAIL (`Cannot find module '@/app/api/counseling/route'`).

- [ ] **Step 3: (`implementer`) Implement `rate-limit.ts` and both route handlers**

`src/lib/ksg/rate-limit.ts`:
```ts
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const hits = new Map<string, number[]>();

export function checkRateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
  const recent = (hits.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)) };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true, retryAfterSec: 0 };
}

export function resetRateLimiter(): void {
  hits.clear();
}
```

`src/app/api/counseling/route.ts`:
```ts
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/ksg/rate-limit";
import { CounselingRequestSchema } from "@/lib/ksg/schemas";

const MAX_BYTES = 16_384;

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(`counseling:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before retrying." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16 KB limit." }, { status: 413 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON request body." }, { status: 400 });
  }

  const result = CounselingRequestSchema.safeParse(parsedJson);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted validation errors.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const referenceId = `KSG-CNS-${randomUUID().slice(0, 6).toUpperCase()}`;
  return NextResponse.json(
    {
      referenceId,
      status: "received",
      submittedAt: new Date().toISOString(),
      summary: `Counseling slot queued for ${result.data.courseSlug} (${result.data.medium.toUpperCase()}).`,
    },
    { status: 201 },
  );
}
```

`src/app/api/admission/route.ts`:
```ts
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/ksg/rate-limit";
import { AdmissionEnquirySchema } from "@/lib/ksg/schemas";

const MAX_BYTES = 16_384;

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(`admission:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before retrying." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BYTES) {
    return NextResponse.json({ error: "Payload exceeds 16 KB limit." }, { status: 413 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON request body." }, { status: 400 });
  }

  const result = AdmissionEnquirySchema.safeParse(parsedJson);
  if (!result.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted validation errors.",
        fieldErrors: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const referenceId = `KSG-ADM-${randomUUID().slice(0, 6).toUpperCase()}`;
  return NextResponse.json(
    {
      referenceId,
      status: "received",
      submittedAt: new Date().toISOString(),
      summary: `Admission enquiry registered for ${result.data.courseSlug} (Target ${result.data.targetYear}).`,
    },
    { status: 201 },
  );
}
```

- [ ] **Step 4: Run check and commit**

Run: `npm run check`
Expected: PASS.
```bash
git add src/lib/ksg/rate-limit.ts src/app/api/
git commit -m "feat(api): add rate-limited Zod-validated counseling and admission routes"
```

---

### Task 7 (Slice S5): Home (`/`), About (`/about`), and Results (`/results`) Pages

**Files:**
- Create: `src/components/ksg/HomeSections.tsx`
- Modify: `src/app/page.tsx`
- Create: `src/app/about/page.tsx`
- Create: `src/app/results/page.tsx`
- Test: `e2e/core-pages.spec.ts`

- [ ] **Step 1: (`test-writer`) Write failing Playwright spec `e2e/core-pages.spec.ts`**

```ts
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Core KSG pages", () => {
  for (const route of ["/", "/about", "/results"]) {
    test(`renders ${route} with single h1 and zero axe violations`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
```

- [ ] **Step 2: (`implementer`) Build `HomeSections.tsx`, `page.tsx`, `about/page.tsx`, `results/page.tsx`**

Match sections and content from `.stitch/designs/home.html`, `.stitch/designs/about.html`, and `.stitch/designs/results.html`, backed by `getAllCourses()`, `getFeaturedToppers()`, `filterCenters()`, `ButtonLink`, `StatGrid`, and `AccordionGroup`. Ensure every route exports explicit `Metadata`, semantic `<section>`/`<article>` landmarks, and clean `next/link` navigation.

- [ ] **Step 3: Run check and commit**

Run: `npm run check`
Expected: PASS.
```bash
git add src/components/ksg/HomeSections.tsx src/app/page.tsx src/app/about/page.tsx src/app/results/page.tsx e2e/core-pages.spec.ts
git commit -m "feat(pages): implement Home, About Dr. Khan, and Results pages"
```

---

### Task 8 (Slice S6): Courses (`/courses`), Course Detail (`/courses/[slug]`), and Test Series (`/test-series`)

**Files:**
- Create: `src/components/ksg/CoursesFilterClient.tsx`
- Create: `src/app/courses/page.tsx`
- Create: `src/app/courses/[slug]/page.tsx`
- Create: `src/app/test-series/page.tsx`
- Test: `src/lib/ksg/courses-routes.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing test `src/lib/ksg/courses-routes.test.ts`**

```ts
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CoursesPage from "@/app/courses/page";
import CourseDetailPage, { generateStaticParams } from "@/app/courses/[slug]/page";
import TestSeriesPage from "@/app/test-series/page";

describe("Courses and Test Series routes", () => {
  it("generates static params for all KSG courses and renders course detail", async () => {
    const params = await generateStaticParams();
    expect(params.some((p) => p.slug === "gs-foundation")).toBe(true);
    const detailEl = await CourseDetailPage({ params: Promise.resolve({ slug: "gs-foundation" }) });
    const html = renderToStaticMarkup(detailEl);
    expect(html).toContain("General Studies Foundation &amp; CSAT");
    expect(html).toContain("GSF-2027");
  });

  it("renders Courses catalog and Test Series AWSDP+ pages", () => {
    const coursesHtml = renderToStaticMarkup(createElement(CoursesPage));
    const testsHtml = renderToStaticMarkup(createElement(TestSeriesPage));
    expect(coursesHtml).toContain("Courses &amp; Programs");
    expect(testsHtml).toContain("AWSDP+");
  });
});
```

- [ ] **Step 2: Run test to verify RED**

Run: `npx vitest run src/lib/ksg/courses-routes.test.ts`
Expected: FAIL (`Cannot find module '@/app/courses/page'`).

- [ ] **Step 3: (`implementer`) Implement `CoursesFilterClient.tsx` and the 3 App Router pages**

Include interactive Format (`All`, `Offline`, `Online`, `Hybrid`) and Medium (`All`, `English`, `हिन्दी`) filters in `CoursesFilterClient.tsx`, full 5-program comparison table + `generateStaticParams` + `notFound()` handling in `src/app/courses/[slug]/page.tsx`, and stage `Tabs` (`Prelims PTS`, `Mains MTS`, `AWSDP+ Daily`, `Optional`) in `src/app/test-series/page.tsx`.

- [ ] **Step 4: Run check and commit**

Run: `npm run check`
Expected: PASS.
```bash
git add src/components/ksg/CoursesFilterClient.tsx src/app/courses/ src/app/test-series/ src/lib/ksg/courses-routes.test.ts
git commit -m "feat(pages): implement Courses, Course Detail, and Test Series pages"
```

---

### Task 9 (Slice S6b): Official `ksgindia.com` Logo, Favicon, Images & Header/Footer Navigation

**Files:**
- Create: `public/images/icons/favicon.png`, `public/images/site/logo.png`, `public/images/site/ksg-logo.jpg`, `public/images/site/dr-khan-in.jpg`, `public/images/site/media.png`, `public/images/2026/h-1.png`, `h-2.png`, `h-3.png`, `icon-1.jpg`, `icon-2.jpg`, `icon-3.jpg`, `public/images/courses/gsfc.jpeg`, `kol.jpeg`, `afc.jpeg`, `test-series.jpeg`, `awsdp.jpeg`, `pmp.jpeg`, `prayas_sq.jpg`
- Modify: `src/app/layout.tsx` (wire `metadata.icons` to `/images/icons/favicon.png`)
- Modify: `src/components/layout/SiteHeader.tsx` (render `/images/site/logo.png` via `next/image` + full official 6-section dropdown/submenu navigation + Students' Login external links)
- Modify: `src/components/layout/SiteFooter.tsx` (render `/images/site/logo.png` + full official footer columns, social links & WhatsApp `9654376543`)
- Modify: `src/components/ksg/HomeSections.tsx` (integrate official `h-1..3.png`, `icon-1..3.jpg`, `dr-khan-in.jpg` via `next/image`)
- Test: `src/components/layout/chrome.test.ts`

- [ ] **Step 1: (`test-writer`) Expand `src/components/layout/chrome.test.ts` to assert official logo, header submenus, and all official footer links**

Run: `npx vitest run src/components/layout/chrome.test.ts` -> confirm RED.

- [ ] **Step 2: (`implementer`) Download verified `ksgindia.com` images into `public/images/` and update `layout.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `HomeSections.tsx`**

- Use `curl -fsSL` from `https://www.ksgindia.com/images/...` into `public/images/...`.
- Ensure all `next/image` usages specify explicit `width`, `height`, and descriptive `alt` text (`KSG India logo`, `Dr. A.R. Khan`, etc.) with zero unoptimized external hotlinks.
- Run `npm run check` and commit:
```bash
git add public/images/ src/app/layout.tsx src/components/layout/ src/components/ksg/HomeSections.tsx
git commit -m "feat(brand): integrate official ksgindia.com logo, favicon, imagery, and full header/footer menus"
```

---

### Task 10 (Slice S6c): Course Imagery & AWSDP+ Catalog Entry

**Files:**
- Modify: `src/lib/ksg/schemas.ts` (add `imageSrc: z.string().min(1)` on `CourseProgramSchema`)
- Modify: `src/lib/ksg/data/courses.ts` (add `imageSrc` per course + `awsdp-plus` course program)
- Modify: `src/components/ksg/CoursesFilterClient.tsx` (render course `imageSrc` via `next/image`)
- Modify: `src/app/courses/[slug]/page.tsx` (render course hero `imageSrc` via `next/image`)
- Test: `src/lib/ksg/courses-routes.test.ts`

- [ ] **Step 1: (`test-writer`) Update `src/lib/ksg/courses-routes.test.ts` to cover `awsdp-plus` and `imageSrc` rendering** -> confirm RED.
- [ ] **Step 2: (`implementer`) Update schemas, courses data, filter client, and course detail page; run `npm run check` and commit:**
```bash
git add src/lib/ksg/schemas.ts src/lib/ksg/data/courses.ts src/components/ksg/CoursesFilterClient.tsx src/app/courses/ src/lib/ksg/courses-routes.test.ts
git commit -m "feat(courses): add official course imagery and AWSDP+ course detail route"
```

---

### Task 11 (Slice S7a): Centers (`/centers`) & Center Detail (`/centers/[id]`)

**Files:**
- Create: `src/components/ksg/CentersHubFilterClient.tsx` (region filter for Centers + category/stage/EN-HI filters for Hub/Current Affairs)
- Create: `src/app/centers/page.tsx`
- Create: `src/app/centers/[id]/page.tsx` (`dynamicParams = false`, `generateStaticParams` covering all 8 centers + `delhi-rajendra-nagar` alias)
- Test: `src/lib/ksg/centers-hub.test.ts`

- [ ] **Step 1: (`test-writer`) Write failing test `src/lib/ksg/centers-hub.test.ts`** covering `/centers`, `/centers/delhi-rajendra-nagar`, `/centers/bhopal`, `/centers/indore`, `/upsc-hub`, `/upsc-hub/syllabus`, `/current-affairs`, `/current-affairs/current-connect`. Confirm RED.
- [ ] **Step 2: (`implementer`) Implement `CentersHubFilterClient.tsx`, `/centers`, and `/centers/[id]`; run `npm run check` and commit:**
```bash
git add src/components/ksg/CentersHubFilterClient.tsx src/app/centers/
git commit -m "feat(pages): implement Centers directory and per-city campus detail pages"
```

---

### Task 12 (Slice S7b): UPSC Hub (`/upsc-hub`, `/upsc-hub/[topic]`) & Current Affairs (`/current-affairs`, `/current-affairs/current-connect`)

**Files:**
- Create: `src/app/upsc-hub/page.tsx`
- Create: `src/app/upsc-hub/[topic]/page.tsx` (`dynamicParams = false`, `generateStaticParams` for `notification`, `syllabus`, `prelims`, `mains`, `interviews`, `pyqs`, `book-list`)
- Create: `src/app/current-affairs/page.tsx`
- Create: `src/app/current-affairs/current-connect/page.tsx`

- [ ] **Step 1: (`implementer`) Implement all 4 route files using `getExamResources()`, `getLatestCurrentAffairs()`, `LanguageToggle`, `AccordionGroup`, and `CentersHubFilterClient`; verify `src/lib/ksg/centers-hub.test.ts` + `npm run check` pass and commit:**
```bash
git add src/app/upsc-hub/ src/app/current-affairs/ src/lib/ksg/centers-hub.test.ts
git commit -m "feat(pages): implement UPSC Hub topics, Current Affairs, and Current Connect"
```

---

### Task 13 (Slice S8a): About Subpages (`/about/dr-khan`, `/about/media-coverage`) & Blog (`/blog`, `/blog/[category]`)

**Files:**
- Create: `src/lib/ksg/data/editorial.ts` (Zod-validated Dr. Khan biography/media features + Blog articles across `ias-preparation`, `upsc-prelims`, `upsc-interview`, `dr-khan`)
- Create: `src/app/about/dr-khan/page.tsx` (uses `/images/site/dr-khan-in.jpg`)
- Create: `src/app/about/media-coverage/page.tsx` (uses `/images/site/media.png`)
- Create: `src/app/blog/page.tsx`
- Create: `src/app/blog/[category]/page.tsx` (`dynamicParams = false`, `generateStaticParams`)
- Test: `src/lib/ksg/editorial-routes.test.ts`

- [ ] **Step 1: (`test-writer`) Create `src/lib/ksg/editorial-routes.test.ts` and confirm RED.**
- [ ] **Step 2: (`implementer`) Implement `editorial.ts` and all 4 routes; run `npm run check` and commit:**
```bash
git add src/lib/ksg/data/editorial.ts src/app/about/dr-khan/ src/app/about/media-coverage/ src/app/blog/ src/lib/ksg/editorial-routes.test.ts
git commit -m "feat(pages): implement Dr. Khan, Media Coverage, and Blog category pages"
```

---

### Task 14 (Slice S8b): Admissions (`/admissions`, `/admissions/fee-structure`, `/admissions/pay-fees`) & Contact (`/contact`)

**Files:**
- Create: `src/app/admissions/page.tsx`
- Create: `src/app/admissions/fee-structure/page.tsx`
- Create: `src/app/admissions/pay-fees/page.tsx`
- Create: `src/app/contact/page.tsx`
- Test: `src/lib/ksg/admissions-contact.test.ts`

- [ ] **Step 1: (`test-writer`) Create `src/lib/ksg/admissions-contact.test.ts` and confirm RED.**
- [ ] **Step 2: (`implementer`) Implement all 4 routes using `<EnquiryForm>` (`/api/admission` and `/api/counseling`), complete 6-program fee matrix, NEFT/UPI & Razorpay portal guidance, and central helpline `9654376543`; run `npm run check` and commit:**
```bash
git add src/app/admissions/ src/app/contact/ src/lib/ksg/admissions-contact.test.ts
git commit -m "feat(pages): implement Admissions, Fee Structure, Pay Fees, and Contact pages"
```

---

### Task 15 (Slices S9a & S9b): Official Footer Institutional & Resource Pages

**Slice S9a Files:**
- Create: `src/lib/ksg/data/footer-pages.ts` (Zod-validated content for all 8 footer routes)
- Create: `src/components/ksg/EditorialPageView.tsx` (shared accessible Server Component renderer with optional `next/image`, key highlights, FAQ accordion, and counseling CTA)
- Create: `src/app/pt-shala/page.tsx`, `src/app/mains-2025/page.tsx`, `src/app/pyqs-with-dr-a-r-khan/page.tsx`

**Slice S9b Files:**
- Create: `src/app/career/page.tsx`, `src/app/prayas-ksg-mppsc/page.tsx` (uses `/images/courses/prayas_sq.jpg`), `src/app/reviews/page.tsx`, `src/app/cbop/page.tsx`, `src/app/terms/page.tsx`
- Test: `src/lib/ksg/footer-pages.test.ts`

- [ ] **Step 1: (`test-writer`) Create `src/lib/ksg/footer-pages.test.ts` asserting all 8 footer routes render single `<h1>` and non-empty domain sections; confirm RED.**
- [ ] **Step 2: (`implementer` S9a) Implement `footer-pages.ts`, `EditorialPageView.tsx`, `/pt-shala`, `/mains-2025`, `/pyqs-with-dr-a-r-khan`; run `npm run check` and commit.**
- [ ] **Step 3: (`implementer` S9b) Implement `/career`, `/prayas-ksg-mppsc`, `/reviews`, `/cbop`, `/terms`; run `npm run check` and commit.**

---

### Task 16 (Slice S10): Starter Route Cleanup & Full Playwright + Axe E2E Gate

**Files:**
- Delete: `src/app/setup/page.tsx`, `src/app/interview/page.tsx`, `src/app/feedback/page.tsx`
- Modify: `e2e/smoke.spec.ts`

- [ ] **Step 1: (`test-writer`) Update `e2e/smoke.spec.ts` to test every header menu & footer route, verify `/images/site/logo.png` + favicon + page images load (`naturalWidth > 0`), desktop (`1280x800`) + mobile (`390x844`) zero overflow, zero axe-core violations, and counseling/admission form validation & submission.**
- [ ] **Step 2: (`implementer`) Delete starter UI routes (`setup`, `interview`, `feedback`), run `npm run check && npm run build && npm run test:e2e`, and commit:**
```bash
git add -A src/app/ e2e/smoke.spec.ts
git commit -m "feat(cleanup): retire starter scaffold routes and verify full KSG route suite"
```

---

### Task 17: Final Multi-Agent Quality Gates & Documentation Sync

- [ ] **Step 1: Parallel `reviewer` + `security-auditor` on full branch diff (`25beeb3...HEAD`)**

Fix any **Blockers** via `implementer` (max 2 loops), re-running `npm run check` after fixes.

- [ ] **Step 2: Run `ui-verifier`, Vercel build verification, and `npm run eval`**

`ui-verifier` executes `npm run build` (confirming static pre-rendering for all header/footer routes & `[slug]`/`[id]`/`[topic]`/`[category]` paths + stateless `/api/counseling` & `/api/admission` functions with zero database or env vars required) + `npm run test:e2e`, captures desktop (`1280x800`) and mobile (`390x844`) screenshots under `test-results/`, and confirms zero axe violations and zero horizontal overflow. Run `npm run eval` and verify `4/4` golden cases pass.

- [ ] **Step 3: Run `docs-keeper` and commit**

Update `AGENTS.md` and `docs/specs/ksg-india-redesign.md` slice statuses from verified files on disk.
```bash
git add AGENTS.md docs/specs/ksg-india-redesign.md
git commit -m "docs: update AGENTS.md and spec slice table after KSG redesign"
```
