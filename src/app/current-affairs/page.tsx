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
  title: "UPSC Current Affairs — Current Connect & HIeFeeds",
  description:
    "Daily and monthly bilingual (English & Hindi) UPSC current affairs briefs through KSG Current Connect (CIWP) and HIeFeeds mapped to Prelims and Mains GS Papers I–IV.",
};

function getCurrentAffairsItems(): CurrentAffairsItem[] {
  const formatById = new Map(SEED_UPSC_HUB.map((item) => [item.id, item.format]));
  return getLatestCurrentAffairs().map((brief) => ({
    ...brief,
    format: formatById.get(brief.id) ?? "Current Connect & HIeFeeds",
  }));
}

const STUDY_RESOURCE_CTAS = [
  {
    eyebrow: "MONTHLY & WEEKLY COMPENDIUM",
    title: "Current Connect (CIWP) Archive",
    description:
      "Deep-dive issue briefs connecting constitutional, economic, and diplomatic developments to UPSC Mains answer prompts.",
    href: "/current-affairs/current-connect",
    ctaLabel: "Open Current Connect",
  },
  {
    eyebrow: "DAILY MCQ CONSOLIDATION",
    title: "Nitya Parikshan & Prelims",
    description:
      "Reinforce daily current affairs with UPSC-grade statement-based MCQs and elimination drills in English and हिन्दी.",
    href: "/courses/nitya-parikshan",
    ctaLabel: "Explore Nitya Parikshan",
  },
  {
    eyebrow: "SYLLABUS & BOOK LIST",
    title: "UPSC Exam Hub & PYQs",
    description:
      "Pair Current Connect and HIeFeeds briefs with KSG’s decoded GS I–IV syllabus, NCERT book list, and 10-year PYQ matrices.",
    href: "/upsc-hub",
    ctaLabel: "Visit UPSC Exam Hub",
  },
] as const;

export default function CurrentAffairsPage() {
  const briefs = getCurrentAffairsItems();

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Current Affairs" }]} />
            <SectionHeader
              as="h1"
              eyebrow="BILINGUAL UPSC CURRENT AFFAIRS · EN / हिन्दी"
              title="Current Affairs — Current Connect & HIeFeeds"
              subtitle="KSG India distills daily editorials, PIB releases, Supreme Court verdicts, and parliamentary reports into exam-ready Current Connect (CIWP) modules and HIeFeeds bilingual digests."
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/current-affairs/current-connect" variant="primary">
                Explore Current Connect (CIWP)
              </ButtonLink>
              <ButtonLink href="/upsc-hub" variant="secondary">
                UPSC Exam Hub &amp; Syllabus
              </ButtonLink>
              <ButtonLink href="/admissions" variant="secondary">
                Admissions &amp; Counseling
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            <article className="card" style={{ background: "var(--color-surface-low)" }}>
              <span className="badge badge-accent">Current Connect (CIWP)</span>
              <h2 style={{ fontSize: "1.35rem" }}>Current Issues &amp; Writing Practice</h2>
              <p className="muted-copy">
                Curated by KSG&rsquo;s academic desk to link evolving national and global issues
                directly to GS Papers I–IV, Essay themes, and AWSDP+ answer writing prompts.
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
                  <span>Structured Cause-Impact-Way Forward frameworks for Mains</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Prelims statement-trap highlights for schemes, indices, and treaties</span>
                </li>
              </ul>
              <div style={{ paddingTop: 6 }}>
                <Link href="/current-affairs/current-connect" className="btn btn-primary">
                  <span>Read Current Connect Edition</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </article>

            <article className="card" style={{ background: "var(--color-surface-low)" }}>
              <span className="badge badge-accent">HIeFeeds</span>
              <h2 style={{ fontSize: "1.35rem" }}>HIeFeeds Bilingual Daily Digest</h2>
              <p className="muted-copy">
                Parallel English and हिन्दी daily editorial briefs built for fast morning revision
                across Polity, Economy, Environment &amp; Sci-Tech, and International Relations.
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
                  <span>Instant English / हिन्दी toggle without losing technical precision</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon
                    size={15}
                    style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                  />
                  <span>Tagged by GS paper and UPSC Personality Test relevance</span>
                </li>
              </ul>
              <div style={{ paddingTop: 6 }}>
                <Link href="/current-affairs/current-connect" className="btn btn-secondary">
                  <span>Open HIeFeeds Bilingual Archive</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Interactive current affairs briefs">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="INTERACTIVE DAILY FEED"
            title="Filter Current Connect & HIeFeeds Briefs"
            subtitle="Toggle between English and हिन्दी and filter analyses by GS Paper category."
          />

          <CurrentAffairsFilterClient items={briefs} />
        </div>
      </section>

      <section className="section" aria-label="Study resource CTAs">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="STUDY RESOURCE ECOSYSTEM"
            title="Connect Current Affairs With Testing & Mentorship"
            subtitle="Move from passive reading to daily MCQ calibration and evaluated Mains answer writing."
          />

          <div className="grid-3">
            {STUDY_RESOURCE_CTAS.map((item) => (
              <article
                key={item.href}
                className="card card-interactive"
                style={{ justifyContent: "space-between", gap: 16 }}
              >
                <div className="stack-sm">
                  <span className="eyebrow">{item.eyebrow}</span>
                  <h3 style={{ fontSize: "1.2rem" }}>{item.title}</h3>
                  <p className="muted-copy">{item.description}</p>
                </div>

                <div>
                  <Link href={item.href} className="btn btn-secondary">
                    <span>{item.ctaLabel}</span>
                    <ArrowRightIcon size={16} />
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
