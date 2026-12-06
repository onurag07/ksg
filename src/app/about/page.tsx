import type { Metadata } from "next";
import Link from "next/link";
import { AccordionGroup, type AccordionItemData } from "@/components/ui/AccordionGroup";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { StatsBento } from "@/components/ui/StatsBento";
import { filterCenters } from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "About Dr. A.R. Khan & KSG India",
  description:
    "Discover Khan Study Group (KSG India), founded by Dr. A.R. Khan in 2008: UPSC Civil Services mentorship philosophy, All India highest GS marks, academic pillars, and 8-city campuses.",
};

const KSG_PILLARS: Array<AccordionItemData & { defaultOpen?: boolean }> = [
  {
    id: "pillar-methodology",
    title: "Innovative Learning Methodology — Knowing What Not to Study",
    body: "Here at KSG, we clarify both what to study and what not to study. Under Dr. A.R. Khan's academic supervision, faculty scrutinize primary reports, NCERT foundations, and UPSC trends to cut wasted reading hours.",
    defaultOpen: true,
  },
  {
    id: "pillar-faculty",
    title: "Experienced & Dedicated Specialist Faculty",
    body: "Every General Studies paper, CSAT module, and Optional subject is led by subject specialists who conduct priority query resolution after lectures and in scheduled mentor hours.",
  },
  {
    id: "pillar-syllabus",
    title: "Comprehensive Syllabus Coverage & PT Shala",
    body: "Classroom and KOL Online instruction covers Prelims, Mains, Essay, and Ethics in a unified calendar, reinforced by PT Shala and Nitya Parikshan daily objective checkpoints.",
  },
  {
    id: "pillar-writing",
    title: "Integrated Answer-Writing Strategy (AWSDP+)",
    body: "Regular Prelims testing runs alongside AWSDP+ daily Mains answer writing and special skill-writing clinics so aspirants convert conceptual knowledge into structured 7-minute answers.",
  },
  {
    id: "pillar-mentorship",
    title: "Focused Mentorship (PMP) & Bilingual EN / हिन्दी Support",
    body: "Personalized Mentorship Program (PMP) cohorts maintain tight 1:10 to 1:25 mentor ratios with parallel English and हिन्दी study booklets across offline campuses and KSG Online Learning.",
  },
];

const KEY_FEATURES = [
  "Student is our first academic priority across classroom and online tracks.",
  "Subject and strategy queries are resolved regularly on a priority basis.",
  "Regular tests for Prelims preparation are paired with daily answer-writing practice.",
  "Special guidance for skill writing and analytical structuring in UPSC Mains.",
  "Structured bilingual materials in English and हिन्दी curated by the KSG academic team.",
];

export default function AboutPage() {
  const centers = filterCenters();

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              alignItems: "stretch",
            }}
          >
            <div className="stack-md" style={{ flex: "1.35 1 320px", minWidth: 0 }}>
              <p className="eyebrow">ABOUT KHAN STUDY GROUP · EST. 2008</p>
              <h1>Mentorship Led by Dr. A.R. Khan</h1>
              <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "62ch" }}>
                Khan Study Group (KSG IAS) is built on a singular conviction: serious UPSC Civil
                Services preparation demands conceptual clarity, analytical rigor, and dedicated
                mentorship.
              </p>

              <div
                className="card"
                style={{
                  background: "var(--color-primary)",
                  color: "var(--color-on-primary)",
                  borderColor: "var(--color-primary)",
                }}
              >
                <blockquote style={{ margin: 0 }}>
                  <p
                    className="display-serif"
                    style={{
                      fontSize: "1.25rem",
                      lineHeight: 1.4,
                      color: "var(--color-on-primary)",
                    }}
                  >
                    &ldquo;It pays to study with specialists... we are a hardworking team, those who
                    are willing to work hard should join us...&rdquo;
                  </p>
                </blockquote>
                <p
                  className="mono-meta"
                  style={{ color: "var(--color-primary-inverse)" }}
                >
                  — Dr. A.R. Khan, Founder &amp; Director, KSG India
                </p>
              </div>
            </div>

            <aside
              aria-label="Dr. A.R. Khan academic profile"
              className="card"
              style={{
                flex: "1 1 280px",
                minWidth: 0,
                background: "var(--color-surface-low)",
                justifyContent: "space-between",
              }}
            >
              <div className="stack-md">
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <svg
                    width="56"
                    height="56"
                    viewBox="0 0 56 56"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect width="56" height="56" rx="6" fill="#00236f" />
                    <path
                      d="M16 39V17h4.5v9.2L29.2 17h5.6l-9.3 9.9L35.4 39h-5.8l-7.2-8.4-1.9 2V39H16Z"
                      fill="#ffffff"
                    />
                    <circle cx="42" cy="17" r="4" fill="#d97707" />
                  </svg>
                  <div className="stack-sm" style={{ gap: 2 }}>
                    <span className="badge badge-accent">Founder &amp; Chief Mentor</span>
                    <h2 style={{ fontSize: "1.35rem" }}>Dr. A.R. Khan</h2>
                  </div>
                </div>

                <p className="muted-copy">
                  Lead Mentor for General Studies, PT Shala, Nitya Parikshan, and the Personalized
                  Mentorship Programme (PMP) across KSG India&rsquo;s 8 city campuses and KOL.
                </p>
              </div>

              <div
                className="stack-sm"
                style={{
                  borderTop: "1px solid var(--color-outline-variant)",
                  paddingTop: 16,
                }}
              >
                <span className="eyebrow">POWER OF CLASSROOM COURSES</span>
                <strong style={{ fontSize: "1.05rem" }}>
                  All India 3 Times Highest GS Score in 5 Years
                </strong>
                <p className="muted-copy">
                  Srushti Jayant Deshmukh (Rank 5, UPSC CSE 2018-19), Tina Dabi (Rank 1, UPSC CSE
                  2015-16), and Rachit Raj (Rank 3, UPSC CSE 2013-14) achieved the highest General
                  Studies marks nationwide.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Academy outcomes and track record">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="ACADEMY OUTCOMES · EST. 2008"
            title="Consistent UPSC Civil Services Outcomes Since 2008"
            subtitle="Anchored by Dr. A.R. Khan's General Studies mentorship across offline classrooms and KSG Online Learning."
          />
          <StatsBento
            primaryStat={{
              badge: "KSG Academic Legacy · Est. 2008",
              value: "2,400+",
              title: "UPSC Civil Services Selections",
              description:
                "Aspirants guided from NCERT foundations through Mains AWSDP+ evaluation and Personality Test boards.",
            }}
            secondaryStat={{
              eyebrow: "All-India Top GS Marks",
              headline: "Multiple AIR 1",
              subtitle: "Ishita Kishore · Shruti Sharma · Tina Dabi",
              caption: "3x All India Highest GS Score in 5 Years",
            }}
            tertiaryStats={[
              {
                value: "18 Years",
                label: "Mentorship Since 2008",
                note: "Direct academic supervision by Dr. A.R. Khan",
              },
              {
                value: "8 City Campuses + KOL",
                label: "Offline & Live Hybrid",
                note: "Unified bilingual EN / हिन्दी standards",
                accent: "★",
              },
            ]}
          />
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="Academic philosophy and key features"
      >
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="TEACHING PHILOSOPHY"
            title="Academic Discipline & Classroom Methodology"
            subtitle="Designed to remove guesswork and align every study hour with UPSC Civil Services Prelims, Mains, and Personality Test demands."
          />

          <div className="grid-2">
            <article className="card">
              <span className="eyebrow">METHODOLOGY</span>
              <h3 style={{ fontSize: "1.2rem" }}>Focused Scrutiny Over Exhaustive Volume</h3>
              <p className="muted-copy">
                Here, at KSG, we tell you WHAT TO STUDY and WHAT NOT TO STUDY. This decreases
                wastage of valuable preparation time. Under the expertise and guidance of Dr. A.R.
                Khan, our academic team performs the scrutinizing work to deliver structured study
                material and reading frameworks for General Studies across India.
              </p>
              <div className="row-wrap" style={{ paddingTop: 8 }}>
                <ButtonLink href="/courses" variant="primary">
                  Explore KSG Courses
                </ButtonLink>
                <ButtonLink href="/results" variant="secondary">
                  View Topper Results
                </ButtonLink>
              </div>
            </article>

            <article className="card">
              <span className="eyebrow">KEY FEATURES</span>
              <h3 style={{ fontSize: "1.2rem" }}>Student-First Academic Standards</h3>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
              >
                {KEY_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                  >
                    <CheckIcon
                      size={16}
                      style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                    />
                    <span className="muted-copy">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="KSG academic pillars">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FIVE ACADEMIC PILLARS"
            title="How KSG Structures Your Civil Services Preparation"
            subtitle="Expand each pillar to inspect how classroom teaching, PT Shala, AWSDP+, and PMP work together."
          />
          <AccordionGroup items={KSG_PILLARS} />
        </div>
      </section>

      <section
        className="section"
        style={{ background: "var(--color-surface)" }}
        aria-label="KSG multi-city campuses"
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
              eyebrow="BRANCHES & BATCHES"
              title="Multi-City KSG Campuses Across India"
              subtitle="Consistent curriculum, faculty mentorship, and test evaluation standards across Delhi NCR, North & Central, East & South India, and KSG Online Learning."
            />
            <ButtonLink href="/centers" variant="primary">
              Explore All {centers.length} Campuses
            </ButtonLink>
          </div>

          <div className="grid-4">
            {centers.map((center) => (
              <article
                key={center.id}
                className="card"
                style={{ justifyContent: "space-between" }}
              >
                <div className="stack-sm">
                  <span className={center.isFlagship ? "badge badge-accent" : "badge"}>
                    {center.isFlagship ? "Flagship" : center.region}
                  </span>
                  <h3 style={{ fontSize: "1.05rem" }}>
                    {center.city} — {center.branchName}
                  </h3>
                  <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
                    {center.programsOffered.join(" · ")}
                  </p>
                </div>
                <div
                  style={{
                    borderTop: "1px solid var(--color-outline-variant)",
                    paddingTop: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span className="mono-meta tabular-nums">{center.phone}</span>
                  <Link
                    href="/centers"
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <span>Details</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
