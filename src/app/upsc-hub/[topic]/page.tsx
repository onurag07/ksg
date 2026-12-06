import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UpscHubFilterClient } from "@/components/ksg/CentersHubFilterClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import {
  BOOK_LIST,
  SEED_UPSC_HUB,
  SYLLABUS_MODULES,
  filterHubResources,
  type SeedUpscHubItem,
} from "@/lib/data/seed/upsc-hub";
import { PORTAL_LINKS } from "@/lib/ksg/queries";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const dynamicParams = false;

const TOPIC_SLUGS = [
  "syllabus",
  "book-list",
  "prelims",
  "mains",
  "interviews",
  "notification",
  "pyqs",
] as const;

type TopicSlug = (typeof TOPIC_SLUGS)[number];

interface TopicMetadataEntry {
  slug: TopicSlug;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  stageFilter?: SeedUpscHubItem["stage"];
  highlights: string[];
  recommendedCourseHref: string;
  recommendedCourseLabel: string;
}

const TOPIC_CONFIG: Record<TopicSlug, TopicMetadataEntry> = {
  syllabus: {
    slug: "syllabus",
    label: "UPSC Syllabus",
    eyebrow: "OFFICIAL EXAM ARCHITECTURE · PRELIMS & MAINS",
    title: "Complete UPSC Civil Services Syllabus",
    subtitle:
      "Structured breakdown of UPSC Prelims (GS I & CSAT), Mains General Studies Papers I–IV, Philosophical Essay, and Personality Test weightage.",
    description:
      "Line-by-line UPSC Civil Services syllabus for Prelims GS & CSAT, Mains GS Papers I–IV, and Essay with KSG India academic mapping.",
    highlights: [
      "Prelims GS Paper I (200 marks) + CSAT qualifying paper (200 marks, 33% threshold)",
      "Mains written examination (1750 marks across Essay, GS I–IV, and 2 Optional papers)",
      "Micro-topic linkage to NCERT foundations, Current Connect, and previous year questions",
    ],
    recommendedCourseHref: "/courses/gs-foundation",
    recommendedCourseLabel: "Explore GS Foundation (GSFC)",
  },
  "book-list": {
    slug: "book-list",
    label: "Book List",
    eyebrow: "MINIMALIST READING FRAMEWORK",
    title: "UPSC Recommended NCERT & Standard Book List",
    subtitle:
      "Focus on core Class VI–XII NCERTs and single-source standard texts per subject, paired with KSG Current Connect updates.",
    description:
      "KSG India's vetted UPSC Civil Services book list covering Polity, History, Geography, Economy, Ethics, and Interview preparation.",
    highlights: [
      "Core Class VI–XII NCERTs build conceptual vocabulary before advanced texts",
      "One primary reference text per GS subject avoids overlapping notes",
      "Current Connect (CIWP) & HIeFeeds replace scattered magazine reading",
    ],
    recommendedCourseHref: "/courses/neev-ncert",
    recommendedCourseLabel: "Join NEEV NCERT Foundation",
  },
  prelims: {
    slug: "prelims",
    label: "Prelims",
    eyebrow: "STAGE 1 · OBJECTIVE SCREENING",
    title: "UPSC Prelims Strategy, GS I & CSAT Guidance",
    subtitle:
      "Master conceptual static cores, 18-month current affairs, statement-elimination logic, and CSAT numeracy benchmarks.",
    description:
      "UPSC Prelims GS I and CSAT preparation guide featuring PT-Shala, Nitya Parikshan daily practice, and KSG Prelims Test Series.",
    stageFilter: "Prelims",
    highlights: [
      "Daily objective recall via Nitya Parikshan and PT-Shala high-yield sprints",
      "Statement-pair and assertion-reason elimination drills for recent UPSC trends",
      "Dedicated CSAT comprehension and Class X quantitative accuracy labs",
    ],
    recommendedCourseHref: "/courses/pt-shala",
    recommendedCourseLabel: "Explore PT-Shala Prelims Track",
  },
  mains: {
    slug: "mains",
    label: "Mains",
    eyebrow: "STAGE 2 · DESCRIPTIVE ARTICULATION",
    title: "UPSC Mains GS I–IV, Essay & Answer Writing",
    subtitle:
      "Convert reading into high-scoring 150-word and 250-word answers through AWSDP+ daily practice, CBOP clinics, and 48-hour mentor evaluation.",
    description:
      "UPSC Mains GS Papers I–IV, Essay, and AWSDP+ answer-writing preparation guide from KSG India.",
    stageFilter: "Mains",
    highlights: [
      "Directive-precise 7-minute (10-marker) and 11-minute (15-marker) structuring",
      "Data, constitutional articles, NITI Aayog, and committee citation banks",
      "48-hour copy evaluation and 1-on-1 Mains Test Series (MTS) debriefs",
    ],
    recommendedCourseHref: "/courses/awsdp-plus",
    recommendedCourseLabel: "Join AWSDP+ Answer Writing",
  },
  interviews: {
    slug: "interviews",
    label: "Interviews",
    eyebrow: "STAGE 3 · PERSONALITY TEST (275 MARKS)",
    title: "UPSC Personality Test & Mock Board Preparation",
    subtitle:
      "Prepare your Detailed Application Form (DAF), home-state issues, service preferences, and ethical situational responses with KSG interview panels.",
    description:
      "KSG India UPSC Personality Test preparation, DAF diagnostic checklist, and external mock interview portal access.",
    stageFilter: "Interview",
    highlights: [
      "Comprehensive DAF line-by-line questionnaire covering academics and work history",
      "HIeFeeds diplomatic and domestic policy dossiers for balanced board viewpoints",
      "Simulated interview panels with retired civil servants and Dr. A.R. Khan",
    ],
    recommendedCourseHref: "/interview",
    recommendedCourseLabel: "Try AI Interview Readiness Studio",
  },
  notification: {
    slug: "notification",
    label: "Notification",
    eyebrow: "UPSC CSE EXAM CALENDAR & ELIGIBILITY",
    title: "UPSC Civil Services Notification, Eligibility & Scheme",
    subtitle:
      "Key UPSC CSE eligibility rules, attempt limits, age relaxations, and stage-wise marks distribution to plan your 2026–2027 attempt.",
    description:
      "UPSC CSE notification overview: eligibility criteria, age and attempt limits, Prelims/Mains/Interview exam scheme, and timeline.",
    highlights: [
      "Bachelor's degree from a recognized university; final-year candidates eligible for Prelims",
      "General category age limit 21–32 years (6 attempts), with statutory OBC/SC/ST relaxations",
      "Total merit score: 2025 marks (1750 Mains written + 275 Personality Test)",
    ],
    recommendedCourseHref: "/admissions",
    recommendedCourseLabel: "View Admissions & Batch Calendar",
  },
  pyqs: {
    slug: "pyqs",
    label: "PYQs",
    eyebrow: "PREVIOUS YEAR QUESTIONS · 10-YEAR ARCHIVE",
    title: "UPSC Prelims & Mains PYQs Analysis",
    subtitle:
      "Decode examiner intent across 10+ years of Prelims and Mains Previous Year Questions with topic-tagged trend matrices and Dr. A.R. Khan's seminars.",
    description:
      "10-year UPSC Prelims and Mains Previous Year Question (PYQ) matrices and Dr. A.R. Khan's analytical breakdown.",
    highlights: [
      "Subject-wise Prelims weightage shift across Polity, Economy, Environment, and History",
      "Recurrent Mains GS themes mapped directly to micro-syllabus nodes",
      "Annotated bilingual workbooks in PYQs with Dr. A.R. Khan",
    ],
    recommendedCourseHref: "/courses/pyqs-with-dr-a-r-khan",
    recommendedCourseLabel: "PYQs with Dr. A.R. Khan",
  },
};

const EXAM_SCHEME_ROWS = [
  {
    stage: "Prelims — GS Paper I",
    papers: "100 Objective MCQs (2 Hours)",
    marks: "200 Marks (Merit Cutoff for Mains)",
    notes: "1/3rd negative marking for incorrect responses",
  },
  {
    stage: "Prelims — CSAT (Paper II)",
    papers: "80 Objective MCQs (2 Hours)",
    marks: "200 Marks (Qualifying · 33% / 66 Marks)",
    notes: "Comprehension, logical reasoning & Class X numeracy",
  },
  {
    stage: "Mains — Language Papers A & B",
    papers: "Indian Language + English (3 Hours each)",
    marks: "300 + 300 Marks (Qualifying)",
    notes: "Minimum 25% required; not counted in final merit",
  },
  {
    stage: "Mains — Essay & GS Papers I–IV",
    papers: "5 Descriptive Papers (3 Hours each)",
    marks: "1250 Marks (5 × 250 Marks)",
    notes: "Essay, History/Geo, Polity/IR, Economy/Env, Ethics",
  },
  {
    stage: "Mains — Optional Papers I & II",
    papers: "2 Descriptive Papers (3 Hours each)",
    marks: "500 Marks (2 × 250 Marks)",
    notes: "PSIR, Sociology, Geography, History & UPSC list",
  },
  {
    stage: "Stage 3 — Personality Test",
    papers: "UPSC Board Interview",
    marks: "275 Marks",
    notes: "Evaluates mental alertness, integrity, and balance",
  },
] as const;

export function generateStaticParams(): Array<{ topic: TopicSlug }> {
  return TOPIC_SLUGS.map((topic) => ({ topic }));
}

function getTopicEntry(topic: string): TopicMetadataEntry | null {
  if (topic in TOPIC_CONFIG) {
    return TOPIC_CONFIG[topic as TopicSlug];
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic } = await params;
  const entry = getTopicEntry(topic);
  if (!entry) {
    return { title: "UPSC Hub Topic Not Found" };
  }
  const title = `${entry.title} | UPSC Exam Hub`;
  const canonicalPath = `/upsc-hub/${topic}`;
  return {
    title,
    description: entry.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | KSG India`,
      description: entry.description,
      url: canonicalPath,
      type: "website",
    },
  };
}

export default async function UpscTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const entry = getTopicEntry(topic);
  if (!entry) {
    notFound();
  }

  const stageResources = entry.stageFilter
    ? filterHubResources({ stage: entry.stageFilter })
    : SEED_UPSC_HUB;

  const relevantBooks = entry.stageFilter
    ? BOOK_LIST.filter((book) => book.stage === entry.stageFilter)
    : BOOK_LIST;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "UPSC Exam Hub", path: "/upsc-hub" },
          { name: entry.title, path: `/upsc-hub/${topic}` },
        ])}
      />
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "UPSC Exam Hub", href: "/upsc-hub" },
                { label: entry.label },
              ]}
            />
            <SectionHeader
              as="h1"
              eyebrow={entry.eyebrow}
              title={entry.title}
              subtitle={entry.subtitle}
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href={entry.recommendedCourseHref} variant="primary">
                {entry.recommendedCourseLabel}
              </ButtonLink>
              <a
                href={PORTAL_LINKS.mockInterview}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <span>Open Mock Test Portal</span>
                <ArrowRightIcon size={16} />
              </a>
              <ButtonLink href="/upsc-hub" variant="secondary">
                All UPSC Hub Topics
              </ButtonLink>
            </div>
          </div>

          <nav aria-label="UPSC Hub topics" className="row-wrap" style={{ gap: 8 }}>
            {TOPIC_SLUGS.map((slug) => {
              const item = TOPIC_CONFIG[slug];
              const isCurrent = slug === entry.slug;
              return (
                <Link
                  key={slug}
                  href={`/upsc-hub/${slug}`}
                  className={isCurrent ? "btn btn-primary" : "btn btn-secondary"}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="card" style={{ background: "var(--color-surface-low)" }}>
            <span className="eyebrow">KEY PREPARATION TAKEAWAYS</span>
            <ul
              className="stack-sm"
              style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.95rem" }}
            >
              {entry.highlights.map((point) => (
                <li key={point} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <CheckIcon
                    size={16}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {(entry.slug === "syllabus" || entry.slug === "mains" || entry.slug === "prelims") && (
        <section className="section section-alt" aria-label="UPSC Syllabus modules">
          <div className="container stack-lg">
            <SectionHeader
              eyebrow="PAPER-WISE SYLLABUS"
              title="UPSC Syllabus Modules & Focus Areas"
              subtitle="Mapped directly to NCERT core textbooks, standard references, and KSG Current Connect supplements."
            />

            <div className="grid-2">
              {SYLLABUS_MODULES.filter((mod) => {
                if (entry.slug === "prelims") return mod.id === "syl-prelims";
                if (entry.slug === "mains") return mod.id !== "syl-prelims";
                return true;
              }).map((mod) => (
                <article key={mod.id} className="card">
                  <span className="badge badge-accent">{mod.paper}</span>
                  <h2 style={{ fontSize: "1.25rem" }}>{mod.title}</h2>
                  <p className="mono-meta">{mod.titleHi}</p>
                  <ul
                    className="stack-sm"
                    style={{ listStyle: "none", margin: "6px 0 0", padding: 0 }}
                  >
                    {mod.topics.map((topicItem) => (
                      <li
                        key={topicItem}
                        style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                      >
                        <CheckIcon
                          size={15}
                          style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                        />
                        <span className="muted-copy">{topicItem}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {(entry.slug === "book-list" ||
        entry.slug === "prelims" ||
        entry.slug === "mains" ||
        entry.slug === "interviews") && (
        <section className="section" aria-label="Recommended book list">
          <div className="container stack-lg">
            <SectionHeader
              eyebrow="RECOMMENDED READING"
              title={`${entry.label} Book List & Core Sources`}
              subtitle="Prioritized by Core NCERT, Standard Reference, and Current & Value-Add tiers."
            />

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Subject</th>
                    <th scope="col">Stage</th>
                    <th scope="col">Recommended Title</th>
                    <th scope="col">Author / Publisher</th>
                    <th scope="col">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {relevantBooks.map((book) => (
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
          </div>
        </section>
      )}

      {entry.slug === "notification" && (
        <section className="section section-alt" aria-label="UPSC CSE exam scheme">
          <div className="container stack-lg">
            <SectionHeader
              eyebrow="EXAM SCHEME & MARKS DISTRIBUTION"
              title="UPSC Civil Services Stage-Wise Paper Matrix"
              subtitle="Understand qualifying thresholds and merit-counting papers across Prelims, Mains, and the Personality Test."
            />

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Examination Stage</th>
                    <th scope="col">Format &amp; Duration</th>
                    <th scope="col">Marks Weightage</th>
                    <th scope="col">Evaluation Rule</th>
                  </tr>
                </thead>
                <tbody>
                  {EXAM_SCHEME_ROWS.map((row) => (
                    <tr key={row.stage}>
                      <td>
                        <strong>{row.stage}</strong>
                      </td>
                      <td>{row.papers}</td>
                      <td className="tabular-nums">
                        <span className="badge badge-accent">{row.marks}</span>
                      </td>
                      <td className="muted-copy">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {entry.slug === "pyqs" && (
        <section className="section section-alt" aria-label="PYQ trend benchmarks">
          <div className="container stack-lg">
            <SectionHeader
              eyebrow="10-YEAR PYQ INSIGHTS"
              title="How KSG Integrates PYQs Into Daily Preparation"
              subtitle="Previous year questions anchor every classroom lecture, PT-Shala quiz, and AWSDP+ answer prompt."
            />

            <div className="grid-3">
              <article className="card">
                <span className="badge badge-accent">Prelims PYQs</span>
                <h2 style={{ fontSize: "1.15rem" }}>Option-Elimination &amp; Concept Shift</h2>
                <p className="muted-copy">
                  Analyze multi-statement pairs, constitutional article nuances, and recurring
                  environmental species and conventions from the last 10 UPSC Prelims papers.
                </p>
              </article>
              <article className="card">
                <span className="badge badge-accent">Mains PYQs</span>
                <h2 style={{ fontSize: "1.15rem" }}>Directive &amp; Inter-Paper Mapping</h2>
                <p className="muted-copy">
                  Track how UPSC connects GS II federalism, GS III fiscal policy, and GS IV ethical
                  case frameworks across successive examination cycles.
                </p>
              </article>
              <article className="card">
                <span className="badge badge-accent">Signature Seminar</span>
                <h2 style={{ fontSize: "1.15rem" }}>PYQs with Dr. A.R. Khan</h2>
                <p className="muted-copy">
                  Structured 3-month analytical program decoding examiner intent with annotated
                  bilingual PYQ workbooks in English and हिन्दी.
                </p>
              </article>
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt" aria-label="Interactive study resources for this topic">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FILTER CURATED GUIDES"
            title={`${entry.label} Study Resources & Briefs`}
            subtitle="Switch language between English and हिन्दी or refine by exam stage and cycle year."
          />

          <UpscHubFilterClient items={stageResources} />
        </div>
      </section>
    </>
  );
}
