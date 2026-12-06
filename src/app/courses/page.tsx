import type { Metadata } from "next";
import Link from "next/link";
import { CoursesFilterClient } from "@/components/ksg/CoursesFilterClient";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { getAllCourses } from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "UPSC Courses & Programs — GS Foundation, AFC, KOL & PMP",
  description:
    "Explore KSG India UPSC Civil Services coaching programs: General Studies Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), Personalized Mentorship (PMP), and NEEV NCERT.",
};

export default function CoursesPage() {
  const courses = getAllCourses();

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Courses" }]} />
            <p className="eyebrow">KSG INDIA ACADEMIC CATALOG · 2027–2028</p>
            <h1>Courses &amp; Programs</h1>
            <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "66ch" }}>
              Structured Civil Services coaching anchored by Dr. A.R. Khan across classroom, live
              hybrid, and online tracks. Filter by delivery format and medium, or switch between
              English and हिन्दी program previews.
            </p>
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/test-series" variant="primary">
                Explore Test Series &amp; AWSDP+
              </ButtonLink>
              <ButtonLink href="/admissions" variant="secondary">
                Admissions &amp; Fee Structure
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Filterable UPSC courses catalog">
        <div className="container">
          <CoursesFilterClient courses={courses} />
        </div>
      </section>

      <section className="section" aria-label="Test Series and Mentorship cross-links">
        <div className="container">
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
                gap: 24,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.5 1 300px", minWidth: 0 }}>
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  PRELIMS, MAINS &amp; DAILY ANSWER WRITING
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Pair Your Foundation Track with KSG Test Series &amp; AWSDP+
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "62ch" }}>
                  Inspect Prelims PTS (32 tests), Integrated Mains MTS (20 tests), and our
                  signature AWSDP+ daily answer writing sprint with 48-hour mentor evaluation.
                </p>
              </div>

              <div className="row-wrap">
                <Link href="/test-series" className="btn btn-accent">
                  <span>View Test Series &amp; AWSDP+</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Speak with an Academic Counselor
                </Link>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <SectionHeader
              eyebrow="ACADEMIC GUIDANCE"
              title="Need Help Choosing Between GSF, AFC, KOL, and PMP?"
              subtitle="Book a 1-on-1 counseling session to match your attempt timeline, optional subject, and preferred campus or online track."
            />
          </div>
        </div>
      </section>
    </>
  );
}
