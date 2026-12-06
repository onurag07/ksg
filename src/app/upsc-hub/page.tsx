import type { Metadata } from "next";
import Link from "next/link";
import { UpscHubFilterClient } from "@/components/ksg/CentersHubFilterClient";
import { FeatureShowcaseTabs, type FeatureShowcaseTab } from "@/components/ui/FeatureShowcaseTabs";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { BOOK_LIST, SEED_UPSC_HUB, SYLLABUS_MODULES } from "@/lib/data/seed/upsc-hub";
import { PORTAL_LINKS } from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "UPSC Exam Hub — Syllabus, Book List, PYQs & Study Guides",
  description:
    "Explore KSG India's UPSC Civil Services Exam Hub: complete GS I–IV & Prelims syllabus, curated NCERT and standard book list, 10-year PYQs, notification guide, and mock portal.",
};

const TOPIC_QUICK_LINKS = [
  {
    href: "/upsc-hub/syllabus",
    badge: "GS I–IV & CSAT",
    title: "UPSC CSE Syllabus",
    description:
      "Micro-decoded Prelims screening, Mains GS Papers I–IV, Essay, and Optional syllabus frameworks.",
  },
  {
    href: "/upsc-hub/book-list",
    badge: "NCERT & Core",
    title: "Recommended Book List",
    description:
      "Essential Class VI–XII NCERTs, standard reference texts, and Current Connect value-addition sources.",
  },
  {
    href: "/upsc-hub/prelims",
    badge: "Stage 1",
    title: "Prelims Strategy",
    description:
      "Statement-elimination accuracy, CSAT comprehension drills, PT-Shala, and Nitya Parikshan.",
  },
  {
    href: "/upsc-hub/mains",
    badge: "Stage 2",
    title: "Mains Answer Writing",
    description:
      "7-minute 10-marker structure, AWSDP+ daily practice, CBOP articulation, and Essay clinics.",
  },
  {
    href: "/upsc-hub/interviews",
    badge: "Stage 3 · 275 Marks",
    title: "Interview & DAF Board",
    description:
      "DAF diagnostic checklists, home-state and cadre issue prep, and KSG Mock Interview panels.",
  },
  {
    href: "/upsc-hub/notification",
    badge: "Exam Cycle",
    title: "UPSC Notification Guide",
    description:
      "Eligibility, age limits, attempt count, exam scheme marks distribution, and annual calendar.",
  },
  {
    href: "/upsc-hub/pyqs",
    badge: "10-Year Archive",
    title: "Previous Year Questions",
    description:
      "Topic-tagged Prelims & Mains PYQs paired with Dr. A.R. Khan's trend analysis workshops.",
  },
] as const;

const UPSC_HUB_SHOWCASE_TABS: FeatureShowcaseTab[] = [
  {
    id: "prelims-gs-csat",
    code: "STAGE 01",
    label: "Prelims GS & CSAT",
    summary: "NCERT foundation, CSAT qualifying precision, and PT-Shala recall.",
    title: "Prelims GS & CSAT Preparation Strategy",
    badge: "400 Marks Screening · Negative Marking",
    body: "Clear UPSC Prelims comfortably with a disciplined balance of NCERT NEEV concepts, Current Connect integration, and CSAT passage/numeracy drills.",
    highlights: [
      "Micro-decoded Prelims GS Paper I themes across Polity, Economy, and Ecology",
      "CSAT qualifying drills for reading comprehension and logical reasoning",
      "Statement-elimination accuracy built through 32-test Prelims PTS cycles",
      "Daily PT Shala and Nitya Parikshan recall loops to prevent factual drift",
    ],
    ctaLabel: "Open Prelims Strategy",
    ctaHref: "/upsc-hub/prelims",
  },
  {
    id: "mains-gs-essay",
    code: "STAGE 02",
    label: "Mains GS I–IV & Essay",
    summary: "1750-mark written architecture across GS I–IV, Essay, and AWSDP+.",
    title: "Mains GS I–IV & Essay Framework",
    badge: "1750 Marks · Answer Articulation",
    body: "Convert conceptual clarity into top-quartile Mains scores with KSG 7-minute answer structuring, Ethics GS-IV case studios, and philosophical Essay clinics.",
    highlights: [
      "Paper-wise coverage for GS I–IV, Essay, and Current Based Optional (CBOP)",
      "Daily AWSDP+ writing prompts with 48-hour line-by-line faculty feedback",
      "Directive-specific introductions, flowcharts, and constitutional substantiation",
      "Bilingual English and हिन्दी model synopses vetted by senior mentors",
    ],
    ctaLabel: "Open Mains Guide",
    ctaHref: "/upsc-hub/mains",
  },
  {
    id: "personality-daf",
    code: "STAGE 03",
    label: "Personality Test & DAF Board",
    summary: "275-mark Interview preparation, DAF audits, and KSG Mock Boards.",
    title: "Personality Test & DAF Board Readiness",
    badge: "275 Marks · Mock Interview Panels",
    body: "Prepare every line of your Detailed Application Form (DAF) with Dr. A.R. Khan and retired civil servants to project calm administrative judgment.",
    highlights: [
      "Line-by-line DAF diagnostic covering academics, home state, and hobbies",
      "Simulated KSG Mock Boards with constructive video and panel feedback",
      "Balanced policy framing on federal, economic, and international issues",
      "Direct slot registration via the KSG Mock Test & Interview Portal",
    ],
    ctaLabel: "Open Interview & DAF Guide",
    ctaHref: "/upsc-hub/interviews",
  },
  {
    id: "pyq-analysis",
    code: "PYQ LAB",
    label: "10-Year PYQ Analysis with Dr. A.R. Khan",
    summary: "Decode 2015–2025 UPSC question patterns and high-yield syllabus boundaries.",
    title: "10-Year PYQ Analysis with Dr. A.R. Khan",
    badge: "2015–2025 Archive · Trend Workshops",
    body: "Learn what to study and what not to study by examining a full decade of UPSC Prelims and Mains papers through Dr. A.R. Khan’s analytical lens.",
    highlights: [
      "Topic-tagged 10-year Prelims and Mains PYQ archive across GS I–IV",
      "Weightage shifts across Environment, Science & Tech, and Indian Economy",
      "Directive-level breakdown showing how UPSC reuses core constitutional themes",
      "Bilingual study briefs aligned with KSG GS Foundation and PMP tracks",
    ],
    ctaLabel: "Explore 10-Year PYQs",
    ctaHref: "/upsc-hub/pyqs",
  },
];

export default function UpscHubPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "UPSC Exam Hub" }]} />
            <SectionHeader
              as="h1"
              eyebrow="UPSC CIVIL SERVICES RESOURCE CENTER"
              title="UPSC Exam Hub"
              subtitle="Unified academic reference for UPSC Civil Services Prelims, Mains, and Personality Test: decoded syllabus, essential book list, 10-year PYQs, and bilingual study briefs."
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <a
                href={PORTAL_LINKS.mockInterview}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <span>Open KSG Mock Test Portal</span>
                <ArrowRightIcon size={16} />
              </a>
              <ButtonLink href="/upsc-hub/syllabus" variant="primary">
                Explore Complete Syllabus
              </ButtonLink>
              <ButtonLink href="/upsc-hub/book-list" variant="secondary">
                NCERT &amp; Book List
              </ButtonLink>
            </div>
          </div>

          <div className="stack-md">
            <span className="eyebrow">TOPIC QUICK-LINKS</span>
            <div className="grid-3">
              {TOPIC_QUICK_LINKS.map((topic) => (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className="card card-interactive"
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    justifyContent: "space-between",
                    gap: 14,
                  }}
                >
                  <div className="stack-sm">
                    <span className="badge badge-accent">{topic.badge}</span>
                    <h2 style={{ fontSize: "1.2rem", color: "var(--color-ink)" }}>
                      {topic.title}
                    </h2>
                    <p className="muted-copy">{topic.description}</p>
                  </div>
                  <div
                    className="row-wrap"
                    style={{
                      justifyContent: "space-between",
                      borderTop: "1px solid var(--color-outline-variant)",
                      paddingTop: 12,
                      color: "var(--color-primary)",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                    }}
                  >
                    <span>Open Topic Guide</span>
                    <ArrowRightIcon size={16} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="UPSC stage strategy showcase">
        <div className="container stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">EXAM STAGE SPOTLIGHT · PRELIMS TO PERSONALITY TEST</p>
            <h2 id="upsc-hub-showcase-heading">
              Navigate Every Stage of the UPSC Civil Services Cycle
            </h2>
            <p className="muted-copy" style={{ maxWidth: "65ch" }}>
              Select a stage below to inspect KSG India&rsquo;s structured preparation roadmap,
              deliverables, and dedicated study guides.
            </p>
          </div>

          <FeatureShowcaseTabs
            headingId="upsc-hub-showcase-heading"
            tabs={UPSC_HUB_SHOWCASE_TABS}
          />
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="Filter UPSC Exam Hub resources"
      >
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="STAGE-WISE REPOSITORY"
            title="Filter Bilingual UPSC Study Guides & Briefs"
            subtitle="Switch between English and हिन्दी titles or filter by Prelims, Mains, Interview, and publication year."
          />

          <UpscHubFilterClient items={SEED_UPSC_HUB} />
        </div>
      </section>

      <section className="section section-alt" aria-label="UPSC Syllabus summary">
        <div className="container stack-lg">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <SectionHeader
              eyebrow="SYLLABUS OVERVIEW"
              title="Prelims & Mains GS I–IV Syllabus Architecture"
              subtitle="Five core modules mapping UPSC screening, General Studies Mains papers, Ethics, and Essay requirements."
            />
            <ButtonLink href="/upsc-hub/syllabus" variant="primary">
              Full Syllabus Breakdown
            </ButtonLink>
          </div>

          <div className="grid-2">
            {SYLLABUS_MODULES.map((mod) => (
              <article key={mod.id} className="card" style={{ justifyContent: "space-between" }}>
                <div className="stack-sm">
                  <span className="badge">{mod.paper}</span>
                  <h3 style={{ fontSize: "1.2rem" }}>{mod.title}</h3>
                  <p className="mono-meta">{mod.titleHi}</p>
                  <ul
                    className="stack-sm"
                    style={{
                      listStyle: "none",
                      margin: "8px 0 0",
                      padding: 0,
                      fontSize: "0.9rem",
                    }}
                  >
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                      >
                        <CheckIcon
                          size={15}
                          style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                        />
                        <span className="muted-copy">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="Recommended UPSC book list preview"
      >
        <div className="container stack-lg">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <SectionHeader
              eyebrow="CURATED READING LIST"
              title="KSG Recommended NCERT & Standard Books Preview"
              subtitle="Vetted by Dr. A.R. Khan’s academic cell to eliminate redundant reading and focus on high-yield texts."
            />
            <ButtonLink href="/upsc-hub/book-list" variant="primary">
              View Full Book List
            </ButtonLink>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Subject</th>
                  <th scope="col">Exam Stage</th>
                  <th scope="col">Recommended Book / Source</th>
                  <th scope="col">Author / Publisher</th>
                  <th scope="col">Priority Tier</th>
                </tr>
              </thead>
              <tbody>
                {BOOK_LIST.map((book) => (
                  <tr key={book.id}>
                    <td>
                      <strong>{book.subject}</strong>
                    </td>
                    <td>
                      <span className="badge">{book.stage}</span>
                    </td>
                    <td>{book.bookTitle}</td>
                    <td className="muted-copy">{book.authorOrPublisher}</td>
                    <td>
                      <span className="badge badge-accent">{book.priority}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              padding: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.4 1 280px", minWidth: 0 }}>
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  MOCK TESTING &amp; PERSONALITY TEST PORTAL
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Practice on the KSG Online Mock Portal
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Access KSG&rsquo;s dedicated mock test &amp; interview registration portal alongside
                  our Prelims Test Series (PTS), Mains Test Series (MTS), and Current Connect briefs.
                </p>
              </div>
              <div className="row-wrap">
                <a
                  href={PORTAL_LINKS.mockInterview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  <span>Visit ksgindia.com/mock</span>
                  <ArrowRightIcon size={16} />
                </a>
                <Link href="/test-series" className="btn btn-secondary">
                  <span>Explore Test Series</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
