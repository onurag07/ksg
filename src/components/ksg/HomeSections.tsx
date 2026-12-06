import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { StatsBento } from "@/components/ui/StatsBento";
import type {
  CenterLocation,
  CourseProgram,
  CurrentAffairsBrief,
  TopperResult,
} from "@/lib/ksg/schemas";

const VISUAL_PILLARS = [
  {
    src: "/images/2026/icon-1.jpg",
    alt: "KSG India Structured GS and CSAT Foundation icon",
    title: "Structured GS & CSAT",
    note: "Concept-first progression from NCERT NEEV to UPSC Prelims and Mains integration.",
  },
  {
    src: "/images/2026/icon-2.jpg",
    alt: "KSG India AWSDP+ Daily Answer Writing icon",
    title: "AWSDP+ Daily Answer Writing",
    note: "Daily timed writing drills with 48-hour line-by-line mentor evaluation.",
  },
  {
    src: "/images/2026/icon-3.jpg",
    alt: "KSG India Personalized Mentorship Programme icon",
    title: "1-on-1 PMP Mentorship",
    note: "Dedicated mentor check-ins, Prelims recalibration, and Interview board panels.",
  },
] as const;

const METHODOLOGY_PILLARS = [
  {
    code: "01",
    title: "What to Study & What Not to Study",
    body: "Curated syllabus boundaries under Dr. A.R. Khan eliminate redundant reading and focus effort on high-yield UPSC themes.",
  },
  {
    code: "02",
    title: "PT Shala & Nitya Parikshan",
    body: "Daily objective recall and current-affairs testing synchronize Prelims accuracy with long-term conceptual retention.",
  },
  {
    code: "03",
    title: "AWSDP+ Daily Answer Writing",
    body: "Structured 7-minute Mains writing drills with 48-hour mentor evaluation sharpen analytical depth and presentation.",
  },
  {
    code: "04",
    title: "Bilingual EN / हिन्दी Resources",
    body: "Parallel English and Hindi booklets, Current Connect (CIWP) digests, and doubt resolution ensure equitable preparation.",
  },
];

export function HomeHeroSection() {
  return (
    <section className="section hero-editorial">
      <div className="container">
        <div className="hero-collage-grid">
          <div className="stack-lg" style={{ minWidth: 0, justifyContent: "space-between" }}>
            <div className="stack-md">
              <span className="badge badge-accent hero-stagger-1" style={{ gap: 8 }}>
                <span className="live-pulse-dot" aria-hidden="true" />
                <span>Admissions Open · UPSC Classroom &amp; KOL Online</span>
              </span>
              <h1 className="hero-title hero-stagger-2">
                IAS Coaching for UPSC Civil Services Preparation
              </h1>
              <p
                className="muted-copy hero-stagger-3"
                style={{ fontSize: "1.0625rem", maxWidth: "60ch" }}
              >
                Prepare for the UPSC Civil Services Examination with KSG India (Khan Study Group)
                through a structured, result-oriented learning framework under the mentorship of
                Dr. A.R. Khan.
              </p>
              <div className="row-wrap hero-stagger-4" style={{ paddingTop: 4 }}>
                <ButtonLink href="/courses" variant="primary">
                  Explore Courses
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Book Free Counseling
                </ButtonLink>
              </div>
            </div>

            <div
              className="hero-stagger-4"
              style={{
                borderTop: "1px solid var(--color-outline-variant)",
                paddingTop: 16,
              }}
            >
              <p className="mono-meta" style={{ marginBottom: 10 }}>
                DIRECT PREPARATION TRACKS
              </p>
              <div className="row-wrap" style={{ gap: 8 }}>
                <Link href="/courses/gs-foundation" className="track-pill">
                  GS Foundation &amp; CSAT
                </Link>
                <Link href="/courses/kol-online" className="track-pill">
                  KSG Online (KOL)
                </Link>
                <Link href="/courses/pmp-mentorship" className="track-pill">
                  PMP Mentorship
                </Link>
                <Link href="/test-series" className="track-pill">
                  AWSDP+ &amp; Test Series
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-collage-stage">
            <aside
              aria-label="Founder ethos and academy overview"
              className="card hero-collage-primary hero-stagger-2"
            >
              <div className="stack-md">
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Founder&rsquo;s Ethos · Est. 2008
                </span>

                <blockquote style={{ margin: 0 }}>
                  <p
                    className="display-serif"
                    style={{
                      fontSize: "1.375rem",
                      lineHeight: 1.35,
                      color: "var(--color-on-primary)",
                    }}
                  >
                    &ldquo;It pays to study with specialists... we are a hardworking team, those
                    who are willing to work hard should join us.&rdquo;
                  </p>
                </blockquote>
              </div>

              <div
                className="stack-sm"
                style={{
                  borderTop: "1px solid rgba(182, 196, 255, 0.28)",
                  paddingTop: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Image
                    src="/images/site/dr-khan-in.jpg"
                    alt="Dr. A.R. Khan, Founder and Chief Mentor of KSG India"
                    width={80}
                    height={80}
                    priority
                    className="hero-founder-avatar"
                  />
                  <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
                    <strong style={{ color: "var(--color-on-primary)", fontSize: "0.95rem" }}>
                      Dr. A.R. Khan
                    </strong>
                    <span style={{ color: "var(--color-primary-inverse)", fontSize: "0.875rem" }}>
                      Founder &amp; Chief Mentor · Lead Faculty for General Studies &amp; PMP
                    </span>
                  </div>
                </div>
                <div style={{ paddingTop: 6 }}>
                  <Link
                    href="/about"
                    style={{
                      color: "var(--color-on-primary)",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span>Read Dr. Khan&rsquo;s Academic Legacy</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="hero-collage-inset hero-stagger-4">
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <Image
                  src="/images/2026/h-1.png"
                  alt="KSG India UPSC Civil Services Legacy Crest"
                  width={180}
                  height={90}
                  className="hero-inset-crest"
                />
                <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
                  <span className="badge badge-accent">3x All India Highest GS Score</span>
                  <span className="mono-meta">UPSC CSE Academic Legacy</span>
                </div>
              </div>
              <Link
                href="/pt-shala"
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  whiteSpace: "nowrap",
                }}
              >
                <span>Free PT &amp; Mock Portal</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeStatsSection() {
  return (
    <section className="section section-alt" aria-labelledby="home-stats-heading">
      <div className="container stack-lg">
        <div className="stack-sm">
          <p className="eyebrow">TRACK RECORD SINCE 2008</p>
          <h2 id="home-stats-heading">Measurable Outcomes Across Every Stage of UPSC CSE</h2>
        </div>
        <StatsBento />
        <div className="grid-3">
          {VISUAL_PILLARS.map((item) => (
            <div
              key={item.src}
              className="card"
              style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
            >
              <div style={{ width: 56, flexShrink: 0 }}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={100}
                  height={120}
                  className="responsive-img"
                />
              </div>
              <div className="stack-sm" style={{ gap: 4, minWidth: 0 }}>
                <h3 style={{ fontSize: "1rem" }}>{item.title}</h3>
                <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProgramsSection({ courses }: { courses: CourseProgram[] }) {
  const featured = courses.slice(0, 4);
  const additionalCount = Math.max(0, courses.length - featured.length);

  return (
    <section className="section" aria-label="Foundation and Mentorship Programs">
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
            eyebrow="KSG IAS COURSES"
            title="Foundation & Mentorship Programs"
            subtitle="Structured GS Foundation & CSAT, two-year Advance Foundation (AFC), KSG Online Learning (KOL), Personalized Mentorship (PMP), and NEEV NCERT."
          />
          <ButtonLink href="/courses" variant="secondary">
            {additionalCount > 0 ? `View All ${courses.length} Programs` : "View All Programs"}
          </ButtonLink>
        </div>

        <MotionReveal>
          <div className="grid-2">
            {featured.map((course) => (
              <article
                key={course.slug}
                className="card card-interactive"
                style={{ justifyContent: "space-between" }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                    <span className="badge badge-accent">{course.code}</span>
                    <span className="mono-meta" style={{ textTransform: "uppercase" }}>
                      {course.format} · {course.medium === "bilingual" ? "EN / हिन्दी" : course.medium}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.2rem" }}>{course.title}</h3>
                  <p className="mono-meta">{course.titleHi}</p>
                  <p className="muted-copy">{course.summary}</p>
                </div>

                <div className="stack-sm">
                  <ul
                    className="stack-sm"
                    style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.875rem" }}
                  >
                    {course.highlights.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                      >
                        <CheckIcon
                          size={16}
                          style={{ color: "var(--color-primary)", marginTop: 3, flexShrink: 0 }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="row-wrap"
                    style={{
                      justifyContent: "space-between",
                      borderTop: "1px solid var(--color-outline-variant)",
                      paddingTop: 12,
                      marginTop: 4,
                    }}
                  >
                    <span className="mono-meta tabular-nums">
                      {course.durationMonths} Mo · Next Batch {course.nextBatchDate}
                    </span>
                    <Link
                      href={`/courses/${course.slug}`}
                      style={{
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span>Program Details</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>

        <div
          className="card"
          style={{
            background: "var(--color-surface-low)",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div className="stack-sm">
            <span className="eyebrow">EVALUATION &amp; DAILY PRACTICE</span>
            <strong style={{ fontSize: "1.05rem" }}>
              Prelims Test Series (PTS), Mains Test Series (MTS) &amp; AWSDP+ Daily Writing
            </strong>
            <span className="muted-copy">
              Combine your classroom or KOL track with 48-hour mentor evaluation and All-India
              ranking calibration.
            </span>
          </div>
          <ButtonLink href="/test-series" variant="secondary">
            Explore Test Series
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function HomeMethodologySection() {
  return (
    <section className="section section-alt" aria-labelledby="home-methodology-heading">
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
          <div className="stack-sm">
            <p className="eyebrow">ACADEMIC DISCIPLINE</p>
            <h2 id="home-methodology-heading">
              Prepared with Purpose. Guided by Specialists.
            </h2>
            <p className="muted-copy" style={{ maxWidth: "65ch" }}>
              All India 3 Times Highest General Studies Score in 5 Years — driven by conceptual
              scrutiny, answer-writing rhythm, and 1-on-1 mentor feedback.
            </p>
          </div>
          <ButtonLink href="/about" variant="secondary">
            About KSG &amp; Dr. Khan
          </ButtonLink>
        </div>

        <MotionReveal>
          <div className="grid-2">
            {METHODOLOGY_PILLARS.map((pillar) => (
              <article key={pillar.code} className="card">
                <span className="badge">{pillar.code}</span>
                <h3 style={{ fontSize: "1.1rem" }}>{pillar.title}</h3>
                <p className="muted-copy">{pillar.body}</p>
              </article>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal delayMs={80}>
          <div className="grid-2">
            <figure className="card discipline-card">
              <Image
                src="/images/2026/h-2.png"
                alt="KSG India UPSC Classroom Pedagogy and Mentorship Highlights"
                width={210}
                height={242}
                sizes="(max-width: 640px) 210px, 210px"
                className="discipline-media"
              />
              <div className="stack-sm">
                <span className="badge">PEDAGOGY</span>
                <h3 style={{ fontSize: "1.05rem" }}>Classroom Pedagogy &amp; Mentorship</h3>
                <figcaption className="muted-copy">
                  Integrated Prelims-cum-Mains classroom framework &amp; answer evaluation rhythm
                </figcaption>
              </div>
            </figure>
            <figure className="card discipline-card">
              <Image
                src="/images/2026/h-3.png"
                alt="KSG India UPSC CSE Toppers and Academic Excellence Highlights"
                width={210}
                height={242}
                sizes="(max-width: 640px) 210px, 210px"
                className="discipline-media"
              />
              <div className="stack-sm">
                <span className="badge badge-accent">RESULTS</span>
                <h3 style={{ fontSize: "1.05rem" }}>Top-10 All India Rank Holders</h3>
                <figcaption className="muted-copy">
                  Consistent top-10 All India Ranks mentored across Foundation, PMP &amp; Interview panels
                </figcaption>
              </div>
            </figure>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export function HomeToppersSection({ toppers }: { toppers: TopperResult[] }) {
  const spotlight = toppers.slice(0, 4);

  return (
    <section className="section" aria-labelledby="home-toppers-heading">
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
          <div className="stack-sm">
            <p className="eyebrow">UPSC CSE TOPPERS SPOTLIGHT</p>
            <h2 id="home-toppers-heading">Selections Across Flagship &amp; Mentorship Tracks</h2>
            <p className="muted-copy" style={{ maxWidth: "65ch" }}>
              Verified All India Rank holders mentored across KSG Foundation, AWSDP+, PMP, and
              Personality Test panels.
            </p>
          </div>
          <ButtonLink href="/results" variant="secondary">
            All Results &amp; Toppers
          </ButtonLink>
        </div>

        <MotionReveal>
          <div className="grid-2">
            {spotlight.map((topper) => (
              <article
                key={topper.id}
                className="card"
                style={{ justifyContent: "space-between" }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                    <span className="badge badge-accent tabular-nums">AIR {topper.rank}</span>
                    <span className="mono-meta tabular-nums">UPSC CSE {topper.year}</span>
                  </div>
                  <h3 style={{ fontSize: "1.15rem" }}>{topper.name}</h3>
                  <p className="mono-meta">
                    {topper.program} · Optional: {topper.optionalSubject}
                  </p>
                </div>
                <blockquote style={{ margin: 0 }}>
                  <p className="muted-copy">&ldquo;{topper.quote}&rdquo;</p>
                </blockquote>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export function HomeCurrentAffairsSection({ briefs }: { briefs: CurrentAffairsBrief[] }) {
  return (
    <section className="section section-alt" aria-labelledby="home-ca-heading">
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
          <div className="stack-sm">
            <p className="eyebrow">CURRENT CONNECT · CIWP</p>
            <h2 id="home-ca-heading">Latest Current Affairs &amp; GS Briefs</h2>
            <p className="muted-copy" style={{ maxWidth: "65ch" }}>
              Daily policy, economy, polity, and international relations syntheses mapped directly
              to UPSC GS Papers in English and हिन्दी.
            </p>
          </div>
          <ButtonLink href="/current-affairs" variant="secondary">
            Explore Current Affairs
          </ButtonLink>
        </div>

        <MotionReveal>
          <div className="grid-2">
            {briefs.slice(0, 4).map((brief) => (
              <article key={brief.id} className="card">
                <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                  <span className="badge">{brief.gsPaper}</span>
                  <span className="mono-meta tabular-nums">{brief.publishedDate}</span>
                </div>
                <h3 style={{ fontSize: "1.1rem" }}>{brief.title}</h3>
                <p className="mono-meta">{brief.titleHi}</p>
                <p className="muted-copy">{brief.summary}</p>
              </article>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export function HomeCounselingStrip({ centers }: { centers: CenterLocation[] }) {
  const cities = Array.from(new Set(centers.map((c) => c.city)));

  return (
    <section className="section" aria-labelledby="home-counseling-heading">
      <div className="container">
        <MotionReveal>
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
                  ACADEMIC COUNSELING &amp; CAMPUSES
                </span>
                <h2 id="home-counseling-heading" style={{ color: "var(--color-on-primary)" }}>
                  Map Your UPSC 2027–2028 Roadmap with a KSG Mentor
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Visit our campuses across {cities.join(", ")} or join KSG Online Learning (KOL).
                  Central Helpline:{" "}
                  <strong className="tabular-nums" style={{ color: "var(--color-on-primary)" }}>
                    9654376543
                  </strong>
                  .
                </p>
              </div>

              <div className="row-wrap" style={{ minWidth: 0, maxWidth: "100%" }}>
                <ButtonLink href="/contact" variant="accent">
                  Book Free Counseling
                </ButtonLink>
                <ButtonLink href="/admissions" variant="secondary">
                  Admissions &amp; Fees
                </ButtonLink>
                <ButtonLink href="/centers" variant="secondary">
                  View Campuses
                </ButtonLink>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
