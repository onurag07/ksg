import type { Metadata } from "next";
import { ResultsFilterClient } from "@/components/ksg/CentersHubFilterClient";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { StatsBento } from "@/components/ui/StatsBento";
import { SEED_TOPPERS } from "@/lib/data/seed/results";

export const metadata: Metadata = {
  title: "UPSC Civil Services Results & Toppers",
  description:
    "Consistent UPSC Civil Services Examination selections since 2008 at KSG India: AIR 1 Ishita Kishore, AIR 1 Shruti Sharma, AIR 2 Garima Lohia, AIR 5 Srushti Deshmukh, and more.",
};

export default function ResultsPage() {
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

          <StatsBento
            primaryStat={{
              badge: "KSG Results · 2008 – Present",
              value: "2,400+",
              title: "Total UPSC CSE Selections",
              description:
                "IAS, IPS, IFS, and Allied Services rankers mentored through General Studies Foundation, AWSDP+, and PMP.",
            }}
            secondaryStat={{
              eyebrow: "All India Rank 1",
              headline: "Multiple AIR 1",
              subtitle: "Ishita Kishore · Shruti Sharma · Tina Dabi (2015, 2021 & 2022)",
              caption: "3 Times Highest GS Score in 5 Years",
            }}
            tertiaryStats={[
              {
                value: "1:10",
                label: "PMP Mentorship Ratio",
                note: "Mains & Personality Test Panels",
              },
              {
                value: "8 City Campuses + KOL",
                label: "Offline & Live Hybrid",
                note: "Pan-India Classroom & Online Merit",
                accent: "★",
              },
            ]}
          />
        </div>
      </section>

      <section className="section section-alt" aria-label="Featured All India Rank holders">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="TOPPERS SHOWCASE"
            title="All India Rank Holders & Mentored Selections"
            subtitle="Inspect the optional subjects, KSG training tracks, and preparation reflections of our top UPSC Civil Services rankers."
          />

          <ResultsFilterClient toppers={SEED_TOPPERS} />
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
