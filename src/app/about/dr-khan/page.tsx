import type { Metadata } from "next";
import Image from "next/image";
import { CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { DR_KHAN_PROFILE } from "@/lib/data/seed/editorial";

export const metadata: Metadata = {
  title: "Dr. A.R. Khan — Founder & Chief Mentor | KSG India",
  description:
    "Explore Dr. A.R. Khan's UPSC Civil Services mentorship philosophy since 2008, AWSDP+ answer-writing framework, mock interview guidance, and PYQs with Dr. A.R. Khan.",
};

export default function DrKhanPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About KSG", href: "/about" },
              { label: "Dr. A.R. Khan" },
            ]}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              alignItems: "stretch",
            }}
          >
            <div
              className="stack-md"
              style={{ flex: "1.35 1 320px", minWidth: 0, justifyContent: "space-between" }}
            >
              <SectionHeader
                as="h1"
                eyebrow={`FOUNDER & CHIEF MENTOR · EST. ${DR_KHAN_PROFILE.foundedYear}`}
                title="Dr. A.R. Khan — Academic Vision & Mentorship"
                subtitle={DR_KHAN_PROFILE.philosophySummary}
              />

              <div className="row-wrap" style={{ paddingTop: 4 }}>
                <ButtonLink href="/pyqs-with-dr-a-r-khan" variant="primary">
                  PYQs with Dr. A.R. Khan
                </ButtonLink>
                <ButtonLink href="/contact" variant="accent">
                  Book Counseling Session
                </ButtonLink>
                <ButtonLink href="/blog/dr-khan" variant="secondary">
                  Dr. A.R. Khan Insights
                </ButtonLink>
              </div>
            </div>

            <aside
              aria-label="Dr. A.R. Khan portrait and academic profile"
              className="card"
              style={{
                flex: "1 1 280px",
                minWidth: 0,
                background: "var(--color-surface-low)",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div style={{ width: "100%", maxWidth: 420, marginInline: "auto" }}>
                <Image
                  src={DR_KHAN_PROFILE.portraitSrc}
                  alt={DR_KHAN_PROFILE.portraitAlt}
                  width={500}
                  height={500}
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="responsive-img"
                  priority
                  unoptimized
                />
              </div>

              <div
                className="stack-sm"
                style={{
                  borderTop: "1px solid var(--color-outline-variant)",
                  paddingTop: 16,
                }}
              >
                <span className="badge badge-accent">Founder &amp; Chief Mentor</span>
                <h2 style={{ fontSize: "1.35rem" }}>{DR_KHAN_PROFILE.name}</h2>
                <p className="muted-copy">{DR_KHAN_PROFILE.headline}</p>
                <p className="mono-meta">
                  8 City Campuses · KSG Online Learning (KOL) · English &amp; हिन्दी
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Mentorship philosophy and quotes">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="MENTORSHIP PHILOSOPHY SINCE 2008"
            title="Clarity, Discipline & Answer-Writing Rigor"
            subtitle="Guiding words and classroom principles that anchor General Studies, AWSDP+, and UPSC Personality Test preparation at KSG."
          />

          <div className="grid-3">
            {DR_KHAN_PROFILE.quotes.map((item, idx) => (
              <article
                key={item.id}
                className="card"
                style={
                  idx === 0
                    ? {
                        background: "var(--color-primary)",
                        color: "var(--color-on-primary)",
                        borderColor: "var(--color-primary)",
                        justifyContent: "space-between",
                      }
                    : { justifyContent: "space-between" }
                }
              >
                <blockquote style={{ margin: 0 }}>
                  <p
                    className="display-serif"
                    style={{
                      fontSize: "1.125rem",
                      lineHeight: 1.45,
                      color: idx === 0 ? "var(--color-on-primary)" : "var(--color-ink)",
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </blockquote>
                <p
                  className="mono-meta"
                  style={idx === 0 ? { color: "var(--color-primary-inverse)" } : undefined}
                >
                  — {DR_KHAN_PROFILE.name} · {item.context}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Dr. A.R. Khan mentorship pillars">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FOUR MENTORSHIP PILLARS"
            title="General Studies, AWSDP+ Answer Writing & Interview Guidance"
            subtitle="Every stage of the UPSC Civil Services examination receives structured scrutiny under Dr. A.R. Khan's academic framework."
          />

          <div className="grid-2">
            {DR_KHAN_PROFILE.guidancePillars.map((pillar) => (
              <article key={pillar.id} className="card">
                <span className="badge badge-accent">{pillar.badge}</span>
                <h3 style={{ fontSize: "1.2rem" }}>{pillar.title}</h3>
                <p className="muted-copy">{pillar.description}</p>
                <ul
                  className="stack-sm"
                  style={{ listStyle: "none", margin: "4px 0 0", padding: 0, fontSize: "0.9rem" }}
                >
                  {pillar.keyFocus.map((point) => (
                    <li key={point} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <CheckIcon
                        size={15}
                        style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                      />
                      <span className="muted-copy">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="KSG milestones and General Studies records">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="INSTITUTIONAL MILESTONES"
            title="All India Highest General Studies Marks & KSG Evolution"
            subtitle="Key academic milestones from Khan Study Group's founding in 2008 to nationwide classroom and KOL cohorts."
          />

          <div className="grid-3">
            {DR_KHAN_PROFILE.gsHighestRecords.map((record) => (
              <article key={record.name} className="card">
                <span className="badge badge-accent">{record.cycle}</span>
                <div
                  className="display-serif tabular-nums"
                  style={{ fontSize: "1.75rem", fontWeight: 600, color: "var(--color-primary)" }}
                >
                  {record.rank}
                </div>
                <h3 style={{ fontSize: "1.1rem" }}>{record.name}</h3>
                <p className="muted-copy">{record.achievement}</p>
              </article>
            ))}
          </div>

          <div className="grid-2">
            {DR_KHAN_PROFILE.milestones.map((milestone) => (
              <article key={milestone.period} className="card">
                <span className="mono-meta" style={{ color: "var(--color-secondary)", fontWeight: 700 }}>
                  {milestone.period}
                </span>
                <h3 style={{ fontSize: "1.1rem" }}>{milestone.title}</h3>
                <p className="muted-copy">{milestone.detail}</p>
              </article>
            ))}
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
                  SIGNATURE PYQ &amp; MENTORSHIP GUIDANCE
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Join PYQs with Dr. A.R. Khan or Schedule Academic Counseling
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Decode 10 years of UPSC Prelims and Mains examiner trends or speak with a KSG
                  academic counselor about GSFC, AWSDP+, PMP, and Mock Interview batches.
                </p>
              </div>
              <div className="row-wrap">
                <ButtonLink href="/pyqs-with-dr-a-r-khan" variant="accent">
                  PYQs with Dr. A.R. Khan
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Contact KSG Counselors
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
