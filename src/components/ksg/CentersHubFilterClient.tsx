"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { LanguageToggle, type StudyLanguage } from "@/components/ui/LanguageToggle";
import type { SeedCenter } from "@/lib/data/seed/centers";
import type { SeedUpscHubItem } from "@/lib/data/seed/upsc-hub";
import type { CurrentAffairsBrief, TopperResult } from "@/lib/ksg/schemas";

const REGION_TABS = ["All", "Delhi NCR", "North & Central", "East & South"] as const;
type RegionTab = (typeof REGION_TABS)[number];

const MEDIUM_FILTERS = ["All", "English", "Hindi"] as const;
type MediumFilter = (typeof MEDIUM_FILTERS)[number];

function matchesMedium(centerMedium: string, filter: MediumFilter): boolean {
  if (filter === "All") return true;
  return centerMedium.toLowerCase().includes(filter.toLowerCase());
}

export function CentersDirectoryClient({ centers }: { centers: SeedCenter[] }) {
  const baseId = useId();
  const [region, setRegion] = useState<RegionTab>("All");
  const [medium, setMedium] = useState<MediumFilter>("All");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredCenters = centers.filter((center) => {
    const regionMatch = region === "All" || center.region === region;
    const mediumMatch = matchesMedium(center.medium, medium);
    return regionMatch && mediumMatch;
  });

  function onRegionKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % REGION_TABS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + REGION_TABS.length) % REGION_TABS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = REGION_TABS.length - 1;
    }
    if (nextIndex === null) return;
    e.preventDefault();
    const nextRegion = REGION_TABS[nextIndex];
    if (nextRegion) {
      setRegion(nextRegion);
      tabRefs.current[nextRegion]?.focus();
    }
  }

  function resetFilters() {
    setRegion("All");
    setMedium("All");
  }

  return (
    <div className="stack-lg">
      <div className="card" style={{ background: "var(--color-surface)", gap: 20 }}>
        <div className="stack-sm">
          <span className="eyebrow">CAMPUS DIRECTORY</span>
          <h2 style={{ fontSize: "1.35rem" }}>Filter Centers by Region &amp; Study Medium</h2>
        </div>

        <div className="stack-sm">
          <span className="form-label" id={`${baseId}-region-label`}>
            Region
          </span>
          <div
            role="tablist"
            aria-labelledby={`${baseId}-region-label`}
            className="tablist"
          >
            {REGION_TABS.map((tab, index) => {
              const selected = region === tab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  className="tab-btn"
                  onClick={() => setRegion(tab)}
                  onKeyDown={(e) => onRegionKeyDown(e, index)}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="stack-sm">
          <span className="form-label" id={`${baseId}-medium-label`}>
            Instruction Medium
          </span>
          <div
            role="group"
            aria-labelledby={`${baseId}-medium-label`}
            className="row-wrap"
            style={{ gap: 8 }}
          >
            {MEDIUM_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                aria-pressed={medium === opt}
                className={medium === opt ? "btn btn-primary" : "btn btn-secondary"}
                onClick={() => setMedium(opt)}
              >
                {opt === "Hindi" ? "हिन्दी (Hindi)" : opt}
              </button>
            ))}
          </div>
        </div>

        <div
          className="row-wrap"
          style={{
            justifyContent: "space-between",
            borderTop: "1px solid var(--color-outline-variant)",
            paddingTop: 14,
          }}
        >
          <p className="mono-meta tabular-nums" aria-live="polite">
            Showing {filteredCenters.length} of {centers.length} KSG learning centers
          </p>
          {(region !== "All" || medium !== "All") && (
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {filteredCenters.length === 0 ? (
        <div className="card" style={{ alignItems: "flex-start" }}>
          <h3>No centers match the selected region and medium</h3>
          <p className="muted-copy">
            Reset filters to view all {centers.length} KSG India campuses across Delhi NCR, North
            &amp; Central, and East &amp; South regions.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Show All Campuses
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredCenters.map((center) => (
            <article
              key={center.id}
              className="card card-interactive"
              style={{ justifyContent: "space-between", gap: 18 }}
            >
              <div className="stack-sm">
                <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                  <span className="badge">{center.region}</span>
                  {center.isFlagship && <span className="badge badge-accent">Flagship Campus</span>}
                </div>

                <h3 style={{ fontSize: "1.3rem", paddingTop: 4 }}>
                  {center.city} · {center.branchName}
                </h3>
                <p className="muted-copy">{center.address}</p>

                <div
                  className="grid-2"
                  style={{
                    gap: 12,
                    padding: 14,
                    marginTop: 6,
                    borderRadius: "var(--radius)",
                    background: "var(--color-surface-low)",
                  }}
                >
                  <div className="stack-sm" style={{ gap: 2 }}>
                    <span className="mono-meta">PRIMARY PHONE</span>
                    <strong className="tabular-nums" style={{ fontSize: "0.95rem", color: "var(--color-primary)" }}>
                      {center.phone}
                    </strong>
                    {center.altPhone && (
                      <span className="mono-meta tabular-nums">Alt: {center.altPhone}</span>
                    )}
                    {center.landline && (
                      <span className="mono-meta tabular-nums">Landline: {center.landline}</span>
                    )}
                    {center.whatsapp && (
                      <span className="mono-meta tabular-nums">WhatsApp: {center.whatsapp}</span>
                    )}
                  </div>

                  <div className="stack-sm" style={{ gap: 2 }}>
                    <span className="mono-meta">UPCOMING BATCH</span>
                    <strong className="tabular-nums" style={{ fontSize: "0.95rem" }}>
                      {center.upcomingBatchDate}
                    </strong>
                    <span className="mono-meta">{center.medium}</span>
                  </div>
                </div>

                <div className="stack-sm" style={{ paddingTop: 4 }}>
                  <p style={{ fontSize: "0.875rem" }}>
                    <strong>Counseling Hours:</strong> {center.counselingHours}
                  </p>
                  <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
                    <strong>Fee &amp; Installment Notes:</strong> {center.feeNotes}
                  </p>
                </div>

                <div className="row-wrap" style={{ gap: 6, paddingTop: 4 }}>
                  {center.programsOffered.map((program) => (
                    <span key={program} className="badge">
                      {program}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="row-wrap"
                style={{
                  justifyContent: "space-between",
                  borderTop: "1px solid var(--color-outline-variant)",
                  paddingTop: 14,
                }}
              >
                <Link href={`/centers/${center.id}`} className="btn btn-primary">
                  <span>View Campus Details</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Book Counseling
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ResultsFilterClient({ toppers }: { toppers: TopperResult[] }) {
  const baseId = useId();
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");
  const [selectedOptional, setSelectedOptional] = useState<string>("all");

  const years = Array.from(new Set(toppers.map((t) => t.year))).sort((a, b) => b - a);
  const programs = Array.from(new Set(toppers.map((t) => t.program))).sort();
  const optionals = Array.from(new Set(toppers.map((t) => t.optionalSubject))).sort();

  const filteredToppers = toppers.filter((topper) => {
    const yearMatch = selectedYear === "all" || topper.year === Number(selectedYear);
    const programMatch = selectedProgram === "all" || topper.program === selectedProgram;
    const optionalMatch =
      selectedOptional === "all" || topper.optionalSubject === selectedOptional;
    return yearMatch && programMatch && optionalMatch;
  });

  const hasActiveFilters =
    selectedYear !== "all" || selectedProgram !== "all" || selectedOptional !== "all";

  function clearFilters() {
    setSelectedYear("all");
    setSelectedProgram("all");
    setSelectedOptional("all");
  }

  return (
    <div className="stack-lg">
      <div className="card" style={{ background: "var(--color-surface)", gap: 20 }}>
        <div
          className="row-wrap"
          style={{ justifyContent: "space-between", alignItems: "flex-end" }}
        >
          <div className="stack-sm">
            <span className="eyebrow">FILTER TOPPER SELECTIONS</span>
            <h2 style={{ fontSize: "1.35rem" }}>Inspect Selections by Year, Track &amp; Optional</h2>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear Filters
          </button>
        </div>

        <div className="grid-3" style={{ gap: 16 }}>
          <div className="form-field">
            <label htmlFor={`${baseId}-year`} className="form-label">
              UPSC CSE Year
            </label>
            <select
              id={`${baseId}-year`}
              className="form-input"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="all">All Years ({years.length})</option>
              {years.map((year) => (
                <option key={year} value={String(year)}>
                  CSE {year}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor={`${baseId}-program`} className="form-label">
              KSG Training Program
            </label>
            <select
              id={`${baseId}-program`}
              className="form-input"
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
            >
              <option value="all">All Programs ({programs.length})</option>
              {programs.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor={`${baseId}-optional`} className="form-label">
              Optional Subject
            </label>
            <select
              id={`${baseId}-optional`}
              className="form-input"
              value={selectedOptional}
              onChange={(e) => setSelectedOptional(e.target.value)}
            >
              <option value="all">All Optional Subjects ({optionals.length})</option>
              {optionals.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          className="row-wrap"
          style={{
            justifyContent: "space-between",
            borderTop: "1px solid var(--color-outline-variant)",
            paddingTop: 14,
          }}
        >
          <p className="mono-meta tabular-nums" aria-live="polite">
            Showing {filteredToppers.length} of {toppers.length} mentored rankers
          </p>
        </div>
      </div>

      {filteredToppers.length === 0 ? (
        <div className="card" style={{ alignItems: "flex-start" }}>
          <h3>No topper records match this filter combination</h3>
          <p className="muted-copy">
            Clear your selected year, program, or optional subject to inspect all {toppers.length}{" "}
            KSG All India Rank holders.
          </p>
          <button type="button" className="btn btn-primary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredToppers.map((topper) => {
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
                      <span className="badge badge-accent tabular-nums">AIR {topper.rank}</span>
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
      )}
    </div>
  );
}

const HUB_STAGES = ["All", "Prelims", "Mains", "Interview"] as const;
type HubStageFilter = (typeof HUB_STAGES)[number];

const STAGE_TO_TOPIC: Record<SeedUpscHubItem["stage"], string> = {
  Prelims: "prelims",
  Mains: "mains",
  Interview: "interviews",
};

export function UpscHubFilterClient({ items }: { items: SeedUpscHubItem[] }) {
  const baseId = useId();
  const [stage, setStage] = useState<HubStageFilter>("All");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [language, setLanguage] = useState<StudyLanguage>("en");

  const years = Array.from(new Set(items.map((item) => item.year))).sort((a, b) => b - a);

  const filteredItems = items.filter((item) => {
    const stageMatch = stage === "All" || item.stage === stage;
    const yearMatch = selectedYear === "all" || item.year === Number(selectedYear);
    return stageMatch && yearMatch;
  });

  const hasActiveFilters = stage !== "All" || selectedYear !== "all";

  function clearFilters() {
    setStage("All");
    setSelectedYear("all");
  }

  return (
    <div className="stack-lg">
      <div className="card" style={{ background: "var(--color-surface)", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div className="stack-sm">
            <span className="eyebrow">FILTER EXAM RESOURCES</span>
            <h2 style={{ fontSize: "1.35rem" }}>Stage-Wise UPSC Study Hub &amp; Briefs</h2>
          </div>

          <div className="stack-sm" style={{ alignItems: "flex-start" }}>
            <span className="mono-meta">RESOURCE LANGUAGE</span>
            <LanguageToggle value={language} onChange={setLanguage} />
          </div>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          <div className="stack-sm">
            <span className="form-label" id={`${baseId}-stage-label`}>
              Exam Stage
            </span>
            <div
              role="group"
              aria-labelledby={`${baseId}-stage-label`}
              className="row-wrap"
              style={{ gap: 8 }}
            >
              {HUB_STAGES.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={stage === opt}
                  className={stage === opt ? "btn btn-primary" : "btn btn-secondary"}
                  onClick={() => setStage(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor={`${baseId}-hub-year`} className="form-label">
              Publication / Cycle Year
            </label>
            <select
              id={`${baseId}-hub-year`}
              className="form-input"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="all">All Years ({years.length})</option>
              {years.map((year) => (
                <option key={year} value={String(year)}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          className="row-wrap"
          style={{
            justifyContent: "space-between",
            borderTop: "1px solid var(--color-outline-variant)",
            paddingTop: 14,
          }}
        >
          <p className="mono-meta tabular-nums" aria-live="polite">
            Showing {filteredItems.length} of {items.length} UPSC Hub resources ·{" "}
            {language === "hi" ? "हिन्दी (Hindi)" : "English"}
          </p>
          {hasActiveFilters && (
            <button type="button" className="btn btn-secondary" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="card" style={{ alignItems: "flex-start" }}>
          <h3>No UPSC Hub resources match your filters</h3>
          <p className="muted-copy">
            Clear the stage or year filters to view all {items.length} study guides and editorial
            briefs.
          </p>
          <button type="button" className="btn btn-primary" onClick={clearFilters}>
            Show All Resources
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredItems.map((item) => {
            const primaryTitle = language === "hi" ? item.titleHi : item.title;
            const secondaryTitle = language === "hi" ? item.title : item.titleHi;
            const summaryText = language === "hi" ? item.summaryHi : item.summary;

            return (
              <article
                key={item.id}
                className="card card-interactive"
                style={{ justifyContent: "space-between", gap: 16 }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <span className="badge badge-accent">{item.stage}</span>
                      <span className="badge">{item.gsPaper}</span>
                    </div>
                    <span className="mono-meta tabular-nums">
                      {item.year} · {item.publishedDate}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.2rem", paddingTop: 4 }}>{primaryTitle}</h3>
                  <p className="mono-meta">{secondaryTitle}</p>
                  <p className="muted-copy">{summaryText}</p>
                </div>

                <div
                  className="row-wrap"
                  style={{
                    justifyContent: "space-between",
                    borderTop: "1px solid var(--color-outline-variant)",
                    paddingTop: 14,
                  }}
                >
                  <span className="mono-meta">
                    {item.format} · {item.category}
                  </span>
                  <Link href={`/upsc-hub/${STAGE_TO_TOPIC[item.stage]}`} className="btn btn-secondary">
                    <span>Explore {item.stage} Guide</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

const CA_CATEGORIES = [
  "All",
  "Polity & Governance",
  "Economy",
  "Environment & Sci-Tech",
  "International Relations",
] as const;
type CurrentAffairsCategoryFilter = (typeof CA_CATEGORIES)[number];

export interface CurrentAffairsItem extends CurrentAffairsBrief {
  format?: string;
}

export function CurrentAffairsFilterClient({ items }: { items: CurrentAffairsItem[] }) {
  const baseId = useId();
  const [language, setLanguage] = useState<StudyLanguage>("en");
  const [category, setCategory] = useState<CurrentAffairsCategoryFilter>("All");

  const filteredItems = items.filter(
    (item) => category === "All" || item.category === category,
  );

  return (
    <div className="stack-lg">
      <div className="card" style={{ background: "var(--color-surface)", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div className="stack-sm">
            <span className="eyebrow">CURRENT CONNECT &amp; HIEFEEDS</span>
            <h2 style={{ fontSize: "1.35rem" }}>Bilingual UPSC Current Affairs Briefs</h2>
          </div>

          <div className="stack-sm" style={{ alignItems: "flex-start" }}>
            <span className="mono-meta">READING LANGUAGE</span>
            <LanguageToggle value={language} onChange={setLanguage} />
          </div>
        </div>

        <div className="stack-sm">
          <span className="form-label" id={`${baseId}-ca-category-label`}>
            GS Paper Category
          </span>
          <div
            role="group"
            aria-labelledby={`${baseId}-ca-category-label`}
            className="row-wrap"
            style={{ gap: 8 }}
          >
            {CA_CATEGORIES.map((opt) => (
              <button
                key={opt}
                type="button"
                aria-pressed={category === opt}
                className={category === opt ? "btn btn-primary" : "btn btn-secondary"}
                onClick={() => setCategory(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div
          className="row-wrap"
          style={{
            justifyContent: "space-between",
            borderTop: "1px solid var(--color-outline-variant)",
            paddingTop: 14,
          }}
        >
          <p className="mono-meta tabular-nums" aria-live="polite">
            Showing {filteredItems.length} of {items.length} Current Connect &amp; HIeFeeds briefs ·{" "}
            {language === "hi" ? "हिन्दी (Hindi)" : "English"}
          </p>
          {category !== "All" && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setCategory("All")}
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="card" style={{ alignItems: "flex-start" }}>
          <h3>No briefs in this category</h3>
          <p className="muted-copy">
            Reset the category filter to read all {items.length} Current Connect &amp; HIeFeeds
            analyses.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setCategory("All")}
          >
            Show All Briefs
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredItems.map((item) => {
            const primaryTitle = language === "hi" ? item.titleHi : item.title;
            const secondaryTitle = language === "hi" ? item.title : item.titleHi;
            const summaryText = language === "hi" ? item.summaryHi : item.summary;

            return (
              <article key={item.id} className="card" style={{ justifyContent: "space-between", gap: 16 }}>
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <span className="badge badge-accent">{item.category}</span>
                      <span className="badge">{item.gsPaper}</span>
                    </div>
                    <span className="mono-meta tabular-nums">{item.publishedDate}</span>
                  </div>

                  <h3 style={{ fontSize: "1.2rem", paddingTop: 4 }}>{primaryTitle}</h3>
                  <p className="mono-meta">{secondaryTitle}</p>
                  <p className="muted-copy">{summaryText}</p>
                </div>

                <div
                  className="row-wrap"
                  style={{
                    justifyContent: "space-between",
                    borderTop: "1px solid var(--color-outline-variant)",
                    paddingTop: 12,
                  }}
                >
                  <span className="mono-meta">{item.format ?? "Current Connect & HIeFeeds"}</span>
                  <Link href="/current-affairs/current-connect" className="mono-meta">
                    CIWP &amp; HIeFeeds Archive →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
