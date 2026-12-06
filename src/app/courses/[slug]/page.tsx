import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { AccordionGroup } from "@/components/ui/AccordionGroup";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { getAllCourses, getCourseBySlug } from "@/lib/ksg/queries";
import type { CourseProgram } from "@/lib/ksg/schemas";
import { buildBreadcrumbSchema, buildCourseSchema } from "@/lib/seo/schema";

export const dynamicParams = false;

const FORMAT_LABELS: Record<CourseProgram["format"], string> = {
  offline: "Offline Classroom",
  online: "Live Online (KOL)",
  hybrid: "Hybrid (Offline + KOL)",
};

const MEDIUM_LABELS: Record<CourseProgram["medium"], string> = {
  en: "English",
  hi: "हिन्दी (Hindi)",
  bilingual: "Bilingual (EN / हिन्दी)",
};

const CATEGORY_LABELS: Record<CourseProgram["category"], string> = {
  foundation: "Foundation Track",
  mentorship: "Mentorship Track",
  online: "Live Online Track",
  ncert: "NCERT Bridge",
  optional: "Optional Track",
};

export async function generateStaticParams() {
  return getAllCourses().map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Program Not Found" };
  }
  const title = `${course.title} (${course.code})`;
  const canonicalPath = `/courses/${course.slug}`;
  return {
    title,
    description: course.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | KSG India`,
      description: course.summary,
      url: canonicalPath,
      type: "website",
      images: [course.imageSrc],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    notFound();
  }

  const allCourses = getAllCourses();
  const syllabusItems = course.syllabusModules.map((mod, idx) => ({
    id: mod.id,
    title: mod.title,
    body: mod.body,
    defaultOpen: idx === 0,
  }));

  return (
    <>
      <JsonLd
        data={[
          buildCourseSchema(course),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
            { name: course.title, path: `/courses/${course.slug}` },
          ]),
        ]}
      />
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Courses", href: "/courses" },
              { label: course.code },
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
              style={{ flex: "1.45 1 320px", minWidth: 0, justifyContent: "space-between" }}
            >
              <div className="stack-md">
                <div className="row-wrap" style={{ gap: 10 }}>
                  <span className="badge badge-accent">{course.code}</span>
                  <span className="badge">{CATEGORY_LABELS[course.category]}</span>
                  <span className="mono-meta">
                    {FORMAT_LABELS[course.format]} · {MEDIUM_LABELS[course.medium]}
                  </span>
                </div>

                <h1>{course.title}</h1>
                <p className="mono-meta" style={{ fontSize: "0.875rem" }}>
                  {course.titleHi}
                </p>

                <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "62ch" }}>
                  {course.summary}
                </p>
                <p className="muted-copy" style={{ fontSize: "0.9375rem", maxWidth: "62ch" }}>
                  {course.summaryHi}
                </p>
              </div>

              <div className="row-wrap" style={{ paddingTop: 8 }}>
                <ButtonLink href="/contact" variant="primary">
                  Book Free Counseling
                </ButtonLink>
                <ButtonLink href="/admissions" variant="secondary">
                  Apply for Admission
                </ButtonLink>
                <Link href="/test-series" className="btn btn-secondary">
                  <span>View Test Series</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </div>

            <aside
              aria-label="Program fee and batch summary"
              className="card"
              style={{
                flex: "1 1 290px",
                minWidth: 0,
                background: "var(--color-primary)",
                color: "var(--color-on-primary)",
                borderColor: "var(--color-primary)",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div className="stack-sm">
                <div className="row-wrap" style={{ alignItems: "center", gap: 16 }}>
                  <Image
                    src={course.imageSrc}
                    alt={`${course.title} (${course.code})`}
                    width={128}
                    height={128}
                    sizes="128px"
                    className="course-detail-thumb"
                    priority
                  />
                  <div className="stack-sm" style={{ flex: "1 1 160px", minWidth: 0, gap: 6 }}>
                    <span
                      className="mono-meta"
                      style={{
                        color: "var(--color-primary-inverse)",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      PROGRAM FEE &amp; BATCH SCHEDULE
                    </span>
                    <div
                      className="display-serif tabular-nums"
                      style={{
                        fontSize: "2.25rem",
                        fontWeight: 600,
                        color: "var(--color-on-primary)",
                      }}
                    >
                      ₹{course.feeInr.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>
                <p style={{ color: "var(--color-primary-inverse)", fontSize: "0.875rem" }}>
                  Includes bilingual EN / हिन्दी study booklets, mentor allocation, and module
                  assessments.
                </p>
              </div>

              <dl
                style={{
                  margin: 0,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "14px 16px",
                  borderTop: "1px solid rgba(182, 196, 255, 0.28)",
                  paddingTop: 16,
                }}
              >
                <div className="stack-sm" style={{ gap: 2 }}>
                  <dt className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                    NEXT BATCH
                  </dt>
                  <dd className="tabular-nums" style={{ margin: 0, fontWeight: 600 }}>
                    {course.nextBatchDate}
                  </dd>
                </div>
                <div className="stack-sm" style={{ gap: 2 }}>
                  <dt className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                    DURATION
                  </dt>
                  <dd className="tabular-nums" style={{ margin: 0, fontWeight: 600 }}>
                    {course.durationMonths} Months
                  </dd>
                </div>
                <div className="stack-sm" style={{ gap: 2 }}>
                  <dt className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                    MENTORSHIP RATIO
                  </dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{course.mentorshipRatio}</dd>
                </div>
                <div className="stack-sm" style={{ gap: 2 }}>
                  <dt className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                    MEDIUM
                  </dt>
                  <dd style={{ margin: 0, fontWeight: 600 }}>{MEDIUM_LABELS[course.medium]}</dd>
                </div>
              </dl>

              <div
                className="stack-sm"
                style={{
                  borderTop: "1px solid rgba(182, 196, 255, 0.28)",
                  paddingTop: 14,
                }}
              >
                <span className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                  AVAILABLE CENTERS &amp; MODES
                </span>
                <p style={{ fontSize: "0.875rem", color: "var(--color-on-primary)" }}>
                  {course.centers.join(" · ")}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Program highlights and campuses">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="PROGRAM DELIVERABLES"
            title="Key Academic Features & Campus Availability"
            subtitle="Every cohort runs on KSG India's structured calendar with priority doubt resolution and regular diagnostic testing."
          />

          <div className="grid-2">
            <article className="card">
              <span className="eyebrow">CORE HIGHLIGHTS</span>
              <h3 style={{ fontSize: "1.15rem" }}>Included in {course.code}</h3>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
              >
                {course.highlights.map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <CheckIcon
                      size={16}
                      style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="card" style={{ justifyContent: "space-between" }}>
              <div className="stack-sm">
                <span className="eyebrow">DELIVERY LOCATIONS</span>
                <h3 style={{ fontSize: "1.15rem" }}>Campuses &amp; KOL Streaming</h3>
                <p className="muted-copy">
                  Attend in person at our regional centers or join live interactive sessions through
                  KSG Online Learning (KOL).
                </p>
                <div className="row-wrap" style={{ gap: 8, paddingTop: 4 }}>
                  {course.centers.map((center) => (
                    <span key={center} className="badge">
                      {center}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: 8 }}>
                <Link
                  href="/centers"
                  style={{
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>Inspect All KSG Campuses &amp; Timings</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Syllabus modules">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="CURRICULUM ARCHITECTURE"
            title="Syllabus Modules & Academic Phases"
            subtitle="Expand each module to review the coverage plan, reference alignment, and testing cadence."
          />
          <AccordionGroup items={syllabusItems} />
        </div>
      </section>

      <section className="section section-alt" aria-label="Compare all KSG programs">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="ARCHITECTURAL COMPARISON"
            title={`Compare All ${allCourses.length} KSG UPSC Programs`}
            subtitle="Evaluate duration, mentorship ratio, delivery format, next batch date, and tuition fees side by side."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Program</th>
                  <th scope="col">Code</th>
                  <th scope="col">Format &amp; Medium</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Mentorship</th>
                  <th scope="col">Next Batch</th>
                  <th scope="col">Tuition Fee</th>
                </tr>
              </thead>
              <tbody>
                {allCourses.map((item) => {
                  const isCurrent = item.slug === course.slug;
                  return (
                    <tr
                      key={item.slug}
                      style={
                        isCurrent
                          ? { background: "var(--color-surface-low)", fontWeight: 600 }
                          : undefined
                      }
                    >
                      <td>
                        {isCurrent ? (
                          <div className="stack-sm" style={{ gap: 4 }}>
                            <span>{item.title}</span>
                            <span className="badge badge-accent">Current Program</span>
                          </div>
                        ) : (
                          <Link href={`/courses/${item.slug}`} style={{ fontWeight: 600 }}>
                            {item.title}
                          </Link>
                        )}
                      </td>
                      <td className="mono-meta">{item.code}</td>
                      <td>
                        {FORMAT_LABELS[item.format]} · {MEDIUM_LABELS[item.medium]}
                      </td>
                      <td className="tabular-nums">{item.durationMonths} Mo</td>
                      <td>{item.mentorshipRatio}</td>
                      <td className="tabular-nums">{item.nextBatchDate}</td>
                      <td className="tabular-nums">₹{item.feeInr.toLocaleString("en-IN")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
