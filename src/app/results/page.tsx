import type { Metadata } from "next";
import { Breadcrumbs, ButtonLink, SectionHeader, StatGrid } from "@/components/ui/Primitives";
import { getFeaturedToppers } from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "UPSC Civil Services Results & Toppers",
  description:
    "Consistent UPSC Civil Services Examination selections since 2008 at KSG India: AIR 1 Ishita Kishore, AIR 1 Shruti Sharma, AIR 2 Garima Lohia, AIR 5 Srushti Deshmukh, and more.",
};

const RESULTS_STATS = [
  {
    value: "2,400+",
    label: "Total Selections",
    note: "IAS, IPS, IFS & Allied Services",
  },
  {
    value: "Multiple AIR 1",
    label: "All India Rank 1",
    note: "2015, 2021 & 2022 UPSC CSE",
  },
  {
    value: "3 Times",
    label: "Highest GS Score",
    note: "All-India Top GS Marks in 5 Years",
  },
  {
    value: "1:10",
    label: "PMP Mentorship Ratio",
    note: "Mains & Personality Test Panels",
  },
];

export default function ResultsPage() {
  const toppers = getFeaturedToppers();

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Results" }]} />
            <p className="eyebrow">KSG INDIA RESULTS · 2008 – PRESENT</p>
            <h1>Consistent UPSC Civil Services Selections Since 2008</h1>
            <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "64ch" }}>
              From General Studies Foundation and AWSDP+ daily answer writing to Personalized
              Mentorship (PMP) and Mock Interview boards, KSG India aspirants have repeatedly led
              All-India Civil Services merit lists.
            </p>
          </div>

          <StatGrid stats={RESULTS_STATS} />
        </div>
      </section>

      <section className="section section-alt" aria-label="Featured All India Rank holders">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="TOPPERS SHOWCASE"
            title="All India Rank Holders & Mentored Selections"
            subtitle="Inspect the optional subjects, KSG training tracks, and preparation reflections of our top UPSC Civil Services rankers."
          />

          <div className="grid-2">
            {toppers.map((topper) => {
              const isTopRank = topper.rank === 1;
              return (
                <article
                  key={topper.id}
                  className="card"
                  style={{
                    borderColor: isTopRank
                      ? "var(--color-primary)"
                      : "var(--color-outline-variant)",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "20px",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      className="stack-sm"
                      style={{
                        flex: "1 1 170px",
                        minWidth: 0,
                      }}
                    >
                      <div className="row-wrap" style={{ gap: 8 }}>
                        <span className="badge badge-accent tabular-nums">
                          AIR {topper.rank}
                        </span>
                        <span className="badge tabular-nums">CSE {topper.year}</span>
                      </div>
                      <h3 style={{ fontSize: "1.25rem", paddingTop: 4 }}>{topper.name}</h3>
                      <span className="mono-meta">{topper.attemptNote}</span>
                    </div>

                    <div
                      className="stack-sm"
                      style={{
                        flex: "1.4 1 220px",
                        minWidth: 0,
                      }}
                    >
                      <blockquote
                        style={{
                          margin: 0,
                          paddingLeft: 14,
                          borderLeft: "2px solid var(--color-primary)",
                        }}
                      >
                        <p style={{ fontSize: "0.95rem", color: "var(--color-ink)" }}>
                          &ldquo;{topper.quote}&rdquo;
                        </p>
                      </blockquote>
                    </div>
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid var(--color-outline-variant)",
                      paddingTop: 14,
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      gap: 10,
                    }}
                  >
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">KSG PROGRAM</span>
                      <strong style={{ fontSize: "0.875rem" }}>{topper.program}</strong>
                    </div>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">OPTIONAL SUBJECT</span>
                      <strong style={{ fontSize: "0.875rem" }}>{topper.optionalSubject}</strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Mentorship pull quote and next steps">
        <div className="container">
          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              padding: 32,
              gap: 24,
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
              <div className="stack-md" style={{ flex: "1.4 1 300px", minWidth: 0 }}>
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  DR. A.R. KHAN · MENTOR&rsquo;S NOTE ON TOP RANKS
                </span>
                <blockquote style={{ margin: 0 }}>
                  <p
                    className="display-serif"
                    style={{
                      fontSize: "1.5rem",
                      lineHeight: 1.35,
                      color: "var(--color-on-primary)",
                    }}
                  >
                    &ldquo;Consistent selections are never accidental. They emerge when conceptual
                    precision in General Studies meets disciplined daily answer writing and honest
                    feedback on every test.&rdquo;
                  </p>
                </blockquote>
                <p style={{ color: "var(--color-primary-inverse)", fontSize: "0.9rem" }}>
                  — Dr. A.R. Khan, Founder &amp; Chief Mentor, KSG India
                </p>
              </div>

              <div className="stack-sm" style={{ flex: "0 1 auto" }}>
                <ButtonLink href="/contact" variant="accent">
                  Book Free Counseling
                </ButtonLink>
                <ButtonLink href="/courses/pmp-mentorship" variant="secondary">
                  Explore PMP Mentorship
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
