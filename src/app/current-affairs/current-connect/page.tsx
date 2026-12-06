import type { Metadata } from "next";
import Link from "next/link";
import {
  CurrentAffairsFilterClient,
  type CurrentAffairsItem,
} from "@/components/ksg/CentersHubFilterClient";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { SEED_UPSC_HUB } from "@/lib/data/seed/upsc-hub";
import { getLatestCurrentAffairs } from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "Current Connect (CIWP) & HIeFeeds Bilingual UPSC Digest",
  description:
    "Dedicated UPSC current affairs workspace for KSG Current Connect (CIWP) magazine and HIeFeeds Hindi & English daily briefs across GS Papers I–IV.",
};

function getCurrentConnectItems(): CurrentAffairsItem[] {
  const formatById = new Map(SEED_UPSC_HUB.map((item) => [item.id, item.format]));
  return getLatestCurrentAffairs().map((brief) => ({
    ...brief,
    format: formatById.get(brief.id) ?? "Current Connect (CIWP)",
  }));
}

const EDITORIAL_WORKFLOW_ROWS = [
  {
    source: "PIB, Cabinet Briefings & Union Budget",
    gsMapping: "GS III · Prelims Economy & Schemes",
    currentConnectRole: "Policy mechanics, fiscal devolution tables, and scheme eligibility matrix",
    hiefeedsRole: "Bilingual 200-word morning summary (EN + हिन्दी)",
  },
  {
    source: "Supreme Court Judgments & Parliamentary Committees",
    gsMapping: "GS II · Polity, Governance & Social Justice",
    currentConnectRole: "Constitutional articles, precedent citations, and Mains critiques",
    hiefeedsRole: "Daily verdict takeaway cards with Hindi terminology",
  },
  {
    source: "MoEFCC, IPCC, ISRO & Clean Energy Missions",
    gsMapping: "GS III · Prelims Environment & Sci-Tech",
    currentConnectRole: "Target timelines, technological pathways, and Prelims elimination traps",
    hiefeedsRole: "Fact-checked bilingual glossary and mission highlights",
  },
  {
    source: "MEA Statements, Maritime Treaties & Summits",
    gsMapping: "GS II · International Relations & Interview",
    currentConnectRole: "Geopolitical alignment analysis and India strategic posture notes",
    hiefeedsRole: "Personality Test balanced viewpoint dossier",
  },
] as const;

export default function CurrentConnectPage() {
  const briefs = getCurrentConnectItems();

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Current Affairs", href: "/current-affairs" },
                { label: "Current Connect" },
              ]}
            />
            <SectionHeader
              as="h1"
              eyebrow="CURRENT CONNECT (CIWP) & HIEFEEDS · BILINGUAL ARCHIVE"
              title="Current Connect & HIeFeeds — Hindi + English UPSC Digest"
              subtitle="Combined UPSC current affairs magazine and daily bilingual briefing system engineered to connect news developments directly to Prelims MCQs, Mains GS answers, and Personality Test boards."
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/admissions" variant="primary">
                Admissions &amp; Program Enrollment
              </ButtonLink>
              <ButtonLink href="/current-affairs" variant="secondary">
                Back to Current Affairs
              </ButtonLink>
              <ButtonLink href="/courses/awsdp-plus" variant="secondary">
                AWSDP+ Answer Writing
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            <article className="card" style={{ background: "var(--color-surface-low)" }}>
              <span className="badge badge-accent">CIWP Magazine</span>
              <h2 style={{ fontSize: "1.3rem" }}>Current Connect — Issue-Based Analysis</h2>
              <p className="muted-copy">
                Current Connect (Current Issues &amp; Writing Practice) moves beyond headline
                compilations to provide structured GS Paper linkage, background context, and
                answer-writing directives.
              </p>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9rem" }}
              >
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Monthly print &amp; digital editions integrated with KOL &amp; GSFC</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Practice Mains questions &amp; Prelims statements at the end of every module</span>
                </li>
              </ul>
            </article>

            <article className="card" style={{ background: "var(--color-surface-low)" }}>
              <span className="badge badge-accent">Bilingual Daily Feed</span>
              <h2 style={{ fontSize: "1.3rem" }}>HIeFeeds — Hindi + English Daily Briefs</h2>
              <p className="muted-copy">
                HIeFeeds delivers concise, high-signal daily news analyses in both English and
                हिन्दी so aspirants in either medium maintain identical conceptual depth.
              </p>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9rem" }}
              >
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Zero-noise filtering focused strictly on UPSC syllabus relevance</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Synced with Nitya Parikshan daily MCQ tests and Interview dossiers</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Filter Current Connect and HIeFeeds briefs">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="BILINGUAL FILTERABLE DIGEST"
            title="Inspect Latest Current Connect & HIeFeeds Briefs"
            subtitle="Use the English / हिन्दी toggle and GS category buttons below to review current issue analyses."
          />

          <CurrentAffairsFilterClient items={briefs} />
        </div>
      </section>

      <section className="section" aria-label="Editorial GS mapping matrix">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="EDITORIAL TO EXAM MAPPING"
            title="How Current Connect & HIeFeeds Map Primary Sources"
            subtitle="Every brief pairs static syllabus foundations with actionable Prelims and Mains outputs."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Primary Source</th>
                  <th scope="col">UPSC GS Mapping</th>
                  <th scope="col">Current Connect (CIWP) Output</th>
                  <th scope="col">HIeFeeds Bilingual Brief</th>
                </tr>
              </thead>
              <tbody>
                {EDITORIAL_WORKFLOW_ROWS.map((row) => (
                  <tr key={row.source}>
                    <td>
                      <strong>{row.source}</strong>
                    </td>
                    <td>
                      <span className="badge">{row.gsMapping}</span>
                    </td>
                    <td className="muted-copy">{row.currentConnectRole}</td>
                    <td className="muted-copy">{row.hiefeedsRole}</td>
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
                  ENROLL IN KSG CLASSROOM OR KOL ONLINE
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Receive Full Current Connect &amp; Mentor Evaluation
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Current Connect compendiums and HIeFeeds digests are included across GS
                  Foundation (GSFC), KOL Online, PMP, and AWSDP+ cohorts.
                </p>
              </div>
              <div className="row-wrap">
                <Link href="/admissions" className="btn btn-accent">
                  <span>Explore Admissions</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href="/current-affairs" className="btn btn-secondary">
                  <span>All Current Affairs</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
