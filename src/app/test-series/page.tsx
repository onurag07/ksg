import type { Metadata } from "next";
import Link from "next/link";
import { AccordionGroup, type AccordionItemData } from "@/components/ui/AccordionGroup";
import { FeatureShowcaseTabs, type FeatureShowcaseTab } from "@/components/ui/FeatureShowcaseTabs";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader, StatGrid } from "@/components/ui/Primitives";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { getAllTestSeries } from "@/lib/ksg/queries";
import type { TestSeriesItem } from "@/lib/ksg/schemas";

export const metadata: Metadata = {
  title: "UPSC Test Series & AWSDP+ Daily Answer Writing",
  description:
    "Explore KSG India Prelims Test Series (PTS), Integrated Mains Test Series (MTS), AWSDP+ Daily Answer Writing Sprint with 48-hour evaluation, and Optional Test Series.",
};

const MEDIUM_LABELS: Record<TestSeriesItem["medium"], string> = {
  en: "English",
  hi: "हिन्दी (Hindi)",
  bilingual: "Bilingual (EN / हिन्दी)",
};

const TEST_HIGHLIGHTS = [
  {
    value: "32 Tests",
    label: "Prelims PTS",
    note: "Sectional, Current & Full-Length CSAT",
  },
  {
    value: "20 Tests",
    label: "Mains MTS",
    note: "48-Hour Faculty Evaluation + Review",
  },
  {
    value: "120 Prompts",
    label: "AWSDP+ Daily",
    note: "Rolling Monday Intake · EN / हिन्दी",
  },
  {
    value: "48 Hours",
    label: "Evaluation SLA",
    note: "Line-by-Line Rubric & Model Synopsis",
  },
];

const AWSDP_STEPS = [
  {
    step: "STEP 01 · 09:00 AM",
    title: "Daily UPSC-Calibrated Prompt (EN / हिन्दी)",
    body: "Receive GS I–IV and Current Connect questions mapped directly to UPSC Mains directives (Analyze, Critically Examine, Elucidate) in both English and Hindi.",
  },
  {
    step: "STEP 02 · TIMED SUBMISSION",
    title: "7-Minute Exam-Simulated Writing",
    body: "Write within strict word and time limits at your KSG campus desk or upload crisp PDF scans through the KSG Online Learning (KOL) student portal.",
  },
  {
    step: "STEP 03 · WITHIN 48 HOURS",
    title: "Faculty Rubric Audit & Enrichment",
    body: "Evaluators score your script across directive coverage, introduction/conclusion sharpness, constitutional articles, committees, and diagram clarity.",
  },
  {
    step: "STEP 04 · WEEKLY DEBRIEF",
    title: "Model Synopsis & Mentor Calibration",
    body: "Compare your evaluated copy against KSG's bilingual model synopsis and review recurring structural gaps in scheduled 1-on-1 mentor feedback slots.",
  },
];

const TEST_SERIES_FAQS: Array<AccordionItemData & { defaultOpen?: boolean }> = [
  {
    id: "faq-awsdp-eval",
    title: "How does the 48-hour evaluation SLA work for AWSDP+ and Mains MTS?",
    body: "Once you submit your handwritten answer sheet at a KSG campus or upload a scanned PDF on the KOL portal, our academic evaluation desk assigns it to a subject specialist. Annotated feedback, marks breakdown, and improvement directives are returned within 48 hours for Mains MTS and daily rubric cycles for AWSDP+.",
    defaultOpen: true,
  },
  {
    id: "faq-bilingual",
    title: "Are question papers, model answers, and evaluations available in Hindi medium?",
    body: "Yes. Prelims PTS, Integrated Mains MTS, and AWSDP+ Daily Answer Writing run in parallel English and हिन्दी (Hindi) streams with dedicated bilingual model synopses. PSIR & Geography Optional Test Series is currently conducted in English medium.",
  },
  {
    id: "faq-hybrid-switch",
    title: "Can I switch between offline test centers and KOL online submission?",
    body: "Yes. Students enrolled in Offline + KOL Online or Hybrid tracks can take tests in person at Delhi ORN, Mukherjee Nagar, Jaipur, Bhopal, Patna, Indore, Bengaluru, or Kolkata, or upload scripts digitally when traveling.",
  },
  {
    id: "faq-rolling-intake",
    title: "When can I join AWSDP+ Daily Answer Writing?",
    body: "AWSDP+ follows a rolling Monday intake schedule throughout the academic year, allowing aspirants to start immediately after Prelims or alongside General Studies Foundation without waiting for a quarterly batch.",
  },
];

const TEST_SERIES_SHOWCASE_TABS: FeatureShowcaseTab[] = [
  {
    id: "awsdp-daily",
    code: "AWSDP+",
    label: "AWSDP+ Daily Answer Writing",
    summary: "Daily 09:00 AM GS I–IV prompts with 48-hour mentor script audits.",
    title: "AWSDP+ Daily Answer Writing Sprint",
    badge: "Daily Sprint · 48-Hour SLA",
    body: "Build 7-minute writing reflexes and UPSC Mains directive precision with rolling Monday intakes across English and हिन्दी streams.",
    highlights: [
      "120 daily prompts mapped to GS I–IV and Current Connect directives",
      "Line-by-line faculty rubric on structure, constitutional cases, and diagrams",
      "Bilingual English and हिन्दी model synopses with weekly mentor debriefs",
      "Campus desk submission across 8 cities or PDF upload on KOL Online",
    ],
    ctaLabel: "Explore AWSDP+ Program",
    ctaHref: "/courses/awsdp-plus",
  },
  {
    id: "prelims-pts",
    code: "PTS 2026",
    label: "Prelims Test Series (PTS)",
    summary: "32 sectional, Current Connect, and full-length GS + CSAT tests.",
    title: "Prelims Test Series (PTS)",
    badge: "32 Prelims Tests · EN / हिन्दी",
    body: "Calibrate UPSC Prelims accuracy under negative-marking pressure through progressive NCERT, standard reference, and CSAT full-length simulations.",
    highlights: [
      "32 structured tests covering NCERT foundations, sectional GS, and CSAT",
      "Statement-elimination accuracy tracking and All-India rank analytics",
      "Current Connect integration for high-yield government schemes and PIB themes",
      "Detailed bilingual explanation booklets after every scheduled test window",
    ],
    ctaLabel: "Enroll in Prelims PTS",
    ctaHref: "/admissions",
  },
  {
    id: "mains-mts",
    code: "MTS 2026",
    label: "Mains Test Series (MTS)",
    summary: "20 simulated Mains GS I–IV and Essay tests with 48-hour evaluation.",
    title: "Integrated Mains Test Series (MTS)",
    badge: "20 Mains Tests · 48-Hour Review",
    body: "Master 3-hour paper completion across GS Papers I–IV and Essay with strict UPSC evaluation rubrics and personalized mentor calibration.",
    highlights: [
      "20 sectional and full-length simulated papers across GS I–IV and Essay",
      "Evaluated copies returned within 48 hours with actionable enrichment notes",
      "1-on-1 mentor review sessions to eliminate structural and time-pacing gaps",
      "Flexible Offline center testing or digital evaluation via KOL Online",
    ],
    ctaLabel: "View Mains 2025 Strategy",
    ctaHref: "/mains-2025",
  },
  {
    id: "pt-shala",
    code: "PT-SHALA",
    label: "PT Shala & Nitya Parikshan",
    summary: "Daily objective recall drills and continuous Prelims retention loops.",
    title: "PT Shala & Nitya Parikshan",
    badge: "Daily Objective Recall",
    body: "Eliminate pre-Prelims syllabus amnesia with KSG daily objective practice sessions linking static concepts directly to current developments.",
    highlights: [
      "Daily curated Prelims MCQs aligned with UPSC multi-statement patterns",
      "Nitya Parikshan continuous assessment for steady weekly score progression",
      "Topic-wise weak-area diagnostics synced with KSG GS Foundation modules",
      "Accessible on KOL Online alongside live faculty doubt-clearing briefings",
    ],
    ctaLabel: "Explore PT Shala",
    ctaHref: "/pt-shala",
  },
];

function TestSeriesMatrixTable({ items }: { items: TestSeriesItem[] }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Test Series Program</th>
            <th scope="col">Stage</th>
            <th scope="col">Tests</th>
            <th scope="col">Mode &amp; Medium</th>
            <th scope="col">Start Date</th>
            <th scope="col">Fee</th>
            <th scope="col">Evaluation SLA</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <strong>{item.title}</strong>
              </td>
              <td>
                <span className={item.id === "awsdp-plus" ? "badge badge-accent" : "badge"}>
                  {item.stage}
                </span>
              </td>
              <td className="tabular-nums">{item.totalTests}</td>
              <td>
                <div className="stack-sm" style={{ gap: 2 }}>
                  <span>{item.mode}</span>
                  <span className="mono-meta">{MEDIUM_LABELS[item.medium]}</span>
                </div>
              </td>
              <td className="tabular-nums">{item.startDate}</td>
              <td className="tabular-nums">
                <strong>₹{item.feeInr.toLocaleString("en-IN")}</strong>
              </td>
              <td>{item.evaluationSla}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TestSeriesStagePanel({ item }: { item: TestSeriesItem }) {
  return (
    <div className="card" style={{ gap: 20 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div className="stack-sm">
          <div className="row-wrap" style={{ gap: 8 }}>
            <span className={item.id === "awsdp-plus" ? "badge badge-accent" : "badge"}>
              {item.stage}
            </span>
            <span className="mono-meta">{MEDIUM_LABELS[item.medium]}</span>
          </div>
          <h3 style={{ fontSize: "1.35rem" }}>{item.title}</h3>
        </div>

        <div className="stack-sm" style={{ alignItems: "flex-start" }}>
          <span className="mono-meta">PROGRAM FEE</span>
          <strong className="display-serif tabular-nums" style={{ fontSize: "1.75rem", color: "var(--color-primary)" }}>
            ₹{item.feeInr.toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      <div className="grid-4">
        <div className="card" style={{ background: "var(--color-surface-low)", padding: 16 }}>
          <span className="mono-meta">TOTAL TESTS</span>
          <strong className="tabular-nums" style={{ fontSize: "1.1rem" }}>
            {item.totalTests} Tests / Prompts
          </strong>
        </div>
        <div className="card" style={{ background: "var(--color-surface-low)", padding: 16 }}>
          <span className="mono-meta">DELIVERY MODE</span>
          <strong style={{ fontSize: "1.05rem" }}>{item.mode}</strong>
        </div>
        <div className="card" style={{ background: "var(--color-surface-low)", padding: 16 }}>
          <span className="mono-meta">COMMENCEMENT</span>
          <strong className="tabular-nums" style={{ fontSize: "1.05rem" }}>
            {item.startDate}
          </strong>
        </div>
        <div className="card" style={{ background: "var(--color-surface-low)", padding: 16 }}>
          <span className="mono-meta">EVALUATION SLA</span>
          <strong style={{ fontSize: "0.95rem" }}>{item.evaluationSla}</strong>
        </div>
      </div>

      <div className="row-wrap" style={{ justifyContent: "space-between" }}>
        <p className="muted-copy">
          Includes detailed performance analytics, UPSC trend alignment, and access across KSG
          centers or KOL Online.
        </p>
        <div className="row-wrap">
          <Link href="/contact" className="btn btn-primary">
            <span>Request Detailed Schedule</span>
            <ArrowRightIcon size={16} />
          </Link>
          <Link href="/admissions" className="btn btn-secondary">
            Enroll Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function TestSeriesPage() {
  const testSeries = getAllTestSeries();

  const tabItems: TabItem[] = [
    {
      id: "all-series",
      label: "All Test Series",
      content: <TestSeriesMatrixTable items={testSeries} />,
    },
    ...testSeries.map((item) => ({
      id: item.id,
      label: item.stage,
      content: <TestSeriesStagePanel item={item} />,
    })),
  ];

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Test Series & AWSDP+" }]} />
            <p className="eyebrow">EVALUATION &amp; DAILY PRACTICE · PRELIMS, MAINS &amp; OPTIONAL</p>
            <h1 className="hero-title">Test Series &amp; AWSDP+</h1>
            <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "66ch" }}>
              Convert syllabus coverage into UPSC Civil Services marks with KSG Prelims Test Series
              (PTS), Integrated Mains Test Series (MTS), AWSDP+ daily answer writing, and specialist
              Optional evaluations.
            </p>
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/contact" variant="primary">
                Enroll or Request Schedule
              </ButtonLink>
              <ButtonLink href="/courses" variant="secondary">
                Explore Foundation Courses
              </ButtonLink>
            </div>
          </div>

          <StatGrid stats={TEST_HIGHLIGHTS} />
        </div>
      </section>

      <section className="section section-alt" aria-label="KSG Test Series interactive spotlight">
        <div className="container stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">PROGRAM SPOTLIGHT · EVALUATION TRACKS</p>
            <h2 id="test-series-showcase-heading">
              Choose the Testing Architecture for Your UPSC Stage
            </h2>
            <p className="muted-copy" style={{ maxWidth: "65ch" }}>
              Switch across AWSDP+ Daily Answer Writing, Prelims PTS, Mains MTS, and PT Shala to
              inspect evaluation SLAs, deliverables, and enrollment paths.
            </p>
          </div>

          <FeatureShowcaseTabs
            headingId="test-series-showcase-heading"
            tabs={TEST_SERIES_SHOWCASE_TABS}
          />
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="Test Series schedule and fee matrix"
      >
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="SCHEDULE & FEE MATRIX"
            title="Inspect Every KSG Test Series Track"
            subtitle="Switch between the full comparison table and individual stage breakdowns for Prelims PTS, Mains MTS, AWSDP+ Daily, and Optional."
          />

          <Tabs label="KSG Test Series tracks" items={tabItems} />
        </div>
      </section>

      <section className="section section-alt" aria-label="AWSDP+ 48-hour evaluation workflow">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="AWSDP+ DEEP-DIVE"
            title="48-Hour Answer Writing & Evaluation Architecture"
            subtitle="KSG's Answer Writing Skill Development Programme (AWSDP+) builds speed, structural clarity, and UPSC Mains value addition through daily feedback loops."
          />

          <div className="grid-2">
            {AWSDP_STEPS.map((item) => (
              <article key={item.step} className="card">
                <span className="eyebrow">{item.step}</span>
                <h3 style={{ fontSize: "1.15rem" }}>{item.title}</h3>
                <p className="muted-copy">{item.body}</p>
              </article>
            ))}
          </div>

          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              padding: 28,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.4 1 300px", minWidth: 0 }}>
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  FOUR-PILLAR EVALUATION RUBRIC
                </span>
                <h3 style={{ color: "var(--color-on-primary)", fontSize: "1.35rem" }}>
                  What Every AWSDP+ &amp; MTS Evaluator Audits on Your Script
                </h3>
                <ul
                  className="stack-sm"
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    color: "var(--color-primary-inverse)",
                    fontSize: "0.9375rem",
                  }}
                >
                  <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckIcon size={16} />
                    <span>Directive fidelity &amp; contextual introduction within 30 words</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckIcon size={16} />
                    <span>Multi-dimensional subheadings, flowcharts &amp; spatial balance</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <CheckIcon size={16} />
                    <span>Substantiation via Supreme Court cases, committee reports &amp; PIB data</span>
                  </li>
                </ul>
              </div>

              <div className="stack-sm" style={{ flex: "0 1 auto" }}>
                <ButtonLink href="/contact" variant="accent">
                  Join Next Monday AWSDP+
                </ButtonLink>
                <ButtonLink href="/courses/pmp-mentorship" variant="secondary">
                  Pair with PMP Mentorship
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="Test Series frequently asked questions"
      >
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Test Series, Evaluation & Bilingual Support FAQs"
            subtitle="Answers on hybrid switching, Hindi medium synopses, and rolling AWSDP+ admissions."
          />
          <AccordionGroup items={TEST_SERIES_FAQS} />
        </div>
      </section>
    </>
  );
}
