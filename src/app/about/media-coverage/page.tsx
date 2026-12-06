import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { MEDIA_HIGHLIGHTS } from "@/lib/data/seed/editorial";

export const metadata: Metadata = {
  title: "Media Coverage & UPSC Ranker Spotlights | KSG India",
  description:
    "Explore Khan Study Group (KSG India) national media coverage, UPSC Civil Services ranker interviews, bilingual academic highlights, and public seminars.",
};

export default function MediaCoveragePage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About KSG", href: "/about" },
              { label: "Media Coverage" },
            ]}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              alignItems: "center",
            }}
          >
            <div className="stack-md" style={{ flex: "1.25 1 320px", minWidth: 0 }}>
              <SectionHeader
                as="h1"
                eyebrow="PRESS, RANKER DIALOGUES & NATIONAL COVERAGE"
                title="Media Coverage & Public Recognition"
                subtitle="National education features, UPSC CSE topper dialogues, and editorial coverage of KSG India's General Studies pedagogy, AWSDP+ answer writing, and bilingual academic ecosystem."
              />

              <div className="row-wrap" style={{ paddingTop: 4 }}>
                <ButtonLink href="/results" variant="primary">
                  View UPSC Topper Results
                </ButtonLink>
                <ButtonLink href="/reviews" variant="secondary">
                  Read Student Reviews
                </ButtonLink>
                <ButtonLink href="/about/dr-khan" variant="secondary">
                  Meet Dr. A.R. Khan
                </ButtonLink>
              </div>
            </div>

            <div
              className="card"
              style={{
                flex: "1 1 300px",
                minWidth: 0,
                background: "var(--color-surface-low)",
                gap: 14,
              }}
            >
              <Image
                src="/images/site/media.png"
                alt="KSG India Media Coverage, national press features, and UPSC topper dialogues"
                width={640}
                height={360}
                sizes="(max-width: 768px) 100vw, 540px"
                className="responsive-img"
                priority
                unoptimized
              />
              <div className="stack-sm" style={{ gap: 4 }}>
                <span className="badge badge-accent">National Academic Spotlight</span>
                <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
                  Recognized across print, broadcast, and academic forums for All India highest
                  General Studies marks and bilingual UPSC mentorship.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="KSG India media highlights">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FEATURED COVERAGE & DIALOGUES"
            title="Press Features, Ranker Interviews & Editorial Briefs"
            subtitle="Selected highlights documenting KSG's classroom outcomes, PT Shala innovations, and Personality Test panels."
          />

          <div className="grid-3">
            {MEDIA_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="card"
                style={{ justifyContent: "space-between" }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <span className="badge badge-accent">{item.format}</span>
                    <span className="mono-meta tabular-nums">{item.year}</span>
                  </div>
                  <p className="mono-meta" style={{ fontWeight: 600 }}>
                    {item.outlet}
                  </p>
                  <h2 style={{ fontSize: "1.15rem", lineHeight: 1.3 }}>{item.title}</h2>
                  <p className="muted-copy">{item.summary}</p>
                </div>

                <div
                  style={{
                    borderTop: "1px solid var(--color-outline-variant)",
                    paddingTop: 12,
                  }}
                >
                  <p className="mono-meta" style={{ color: "var(--color-primary)", fontWeight: 600 }}>
                    Highlight: {item.highlightPoint}
                  </p>
                </div>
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
                  VERIFIED SELECTIONS &amp; STUDENT FEEDBACK
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Explore KSG Ranker Results &amp; Student Reviews
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Review year-wise UPSC Civil Services selections, General Studies scorecards, and
                  first-hand student perspectives across all 8 KSG campuses.
                </p>
              </div>
              <div className="row-wrap">
                <ButtonLink href="/results" variant="accent">
                  Topper Results
                </ButtonLink>
                <ButtonLink href="/reviews" variant="secondary">
                  Student Reviews
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
