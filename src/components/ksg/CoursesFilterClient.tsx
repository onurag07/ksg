"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { LanguageToggle, type StudyLanguage } from "@/components/ui/LanguageToggle";
import type { CourseProgram } from "@/lib/ksg/schemas";

type FormatFilter = "all" | "offline" | "online" | "hybrid";
type MediumFilter = "all" | "en" | "hi" | "bilingual";

const FORMAT_OPTIONS: Array<{ value: FormatFilter; label: string }> = [
  { value: "all", label: "All Formats" },
  { value: "offline", label: "Offline" },
  { value: "online", label: "Online (KOL)" },
  { value: "hybrid", label: "Hybrid" },
];

const MEDIUM_OPTIONS: Array<{ value: MediumFilter; label: string }> = [
  { value: "all", label: "All Mediums" },
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी (Hindi)" },
  { value: "bilingual", label: "Bilingual (EN / HI)" },
];

const FORMAT_LABELS: Record<CourseProgram["format"], string> = {
  offline: "Offline Classroom",
  online: "Live Online (KOL)",
  hybrid: "Hybrid (Offline + KOL)",
};

const MEDIUM_LABELS: Record<CourseProgram["medium"], string> = {
  en: "English",
  hi: "हिन्दी",
  bilingual: "EN / हिन्दी",
};

export function CoursesFilterClient({ courses }: { courses: CourseProgram[] }) {
  const [format, setFormat] = useState<FormatFilter>("all");
  const [medium, setMedium] = useState<MediumFilter>("all");
  const [language, setLanguage] = useState<StudyLanguage>("en");

  const filteredCourses = courses.filter((course) => {
    const formatMatch =
      format === "all" ||
      course.format === format ||
      (format !== "offline" && course.format === "hybrid");
    const mediumMatch =
      medium === "all" ||
      course.medium === medium ||
      course.medium === "bilingual";
    return formatMatch && mediumMatch;
  });

  function resetFilters() {
    setFormat("all");
    setMedium("all");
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
            <span className="eyebrow">FILTER PROGRAMS</span>
            <h2 style={{ fontSize: "1.35rem" }}>Find Your UPSC Preparation Track</h2>
          </div>

          <div className="stack-sm" style={{ alignItems: "flex-start" }}>
            <span className="mono-meta">PREVIEW LANGUAGE</span>
            <LanguageToggle value={language} onChange={setLanguage} />
          </div>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          <div className="stack-sm">
            <span className="form-label" id="format-filter-label">
              Delivery Format
            </span>
            <div
              role="group"
              aria-labelledby="format-filter-label"
              className="row-wrap"
              style={{ gap: 8 }}
            >
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={format === opt.value}
                  className={format === opt.value ? "btn btn-primary" : "btn btn-secondary"}
                  onClick={() => setFormat(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="stack-sm">
            <span className="form-label" id="medium-filter-label">
              Instruction Medium
            </span>
            <div
              role="group"
              aria-labelledby="medium-filter-label"
              className="row-wrap"
              style={{ gap: 8 }}
            >
              {MEDIUM_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={medium === opt.value}
                  className={medium === opt.value ? "btn btn-primary" : "btn btn-secondary"}
                  onClick={() => setMedium(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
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
            Showing {filteredCourses.length} of {courses.length} KSG programs · Previewing{" "}
            {language === "hi" ? "हिन्दी (Hindi)" : "English"} descriptions
          </p>
          {(format !== "all" || medium !== "all") && (
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="card" style={{ alignItems: "flex-start" }}>
          <h3>No programs match the selected filters</h3>
          <p className="muted-copy">
            Try resetting the delivery format or medium filter to view all {courses.length} KSG UPSC tracks.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Show All Programs
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredCourses.map((course) => {
            const primaryTitle = language === "hi" ? course.titleHi : course.title;
            const secondaryTitle = language === "hi" ? course.title : course.titleHi;
            const summaryText = language === "hi" ? course.summaryHi : course.summary;

            return (
              <article
                key={course.slug}
                className="card card-interactive"
                style={{ justifyContent: "space-between", gap: 18 }}
              >
                <div className="stack-sm">
                  <div className="course-card-top">
                    <Image
                      src={course.imageSrc}
                      alt={`${primaryTitle} (${course.code})`}
                      width={112}
                      height={112}
                      className="course-card-thumb"
                      sizes="(max-width: 640px) 96px, 112px"
                    />
                    <div className="stack-sm" style={{ minWidth: 0, flex: 1, gap: 6 }}>
                      <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                        <span className="badge badge-accent">{course.code}</span>
                        <span className="mono-meta">
                          {FORMAT_LABELS[course.format]} · {MEDIUM_LABELS[course.medium]}
                        </span>
                      </div>
                      <h3 style={{ fontSize: "1.25rem" }}>{primaryTitle}</h3>
                      <p className="mono-meta">{secondaryTitle}</p>
                    </div>
                  </div>
                  <p className="muted-copy">{summaryText}</p>
                </div>

                <div className="stack-md">
                  <div
                    className="grid-2"
                    style={{
                      gap: 12,
                      padding: 14,
                      borderRadius: "var(--radius)",
                      background: "var(--color-surface-low)",
                    }}
                  >
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">TUITION FEE</span>
                      <strong className="tabular-nums" style={{ fontSize: "1.05rem", color: "var(--color-primary)" }}>
                        ₹{course.feeInr.toLocaleString("en-IN")}
                      </strong>
                    </div>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">DURATION &amp; NEXT BATCH</span>
                      <strong className="tabular-nums" style={{ fontSize: "0.9375rem" }}>
                        {course.durationMonths} Mo · {course.nextBatchDate}
                      </strong>
                    </div>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">MENTORSHIP RATIO</span>
                      <strong style={{ fontSize: "0.875rem" }}>{course.mentorshipRatio}</strong>
                    </div>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">CENTERS</span>
                      <strong style={{ fontSize: "0.875rem" }}>
                        {course.centers.length} {course.centers.length === 1 ? "Mode" : "Locations"}
                      </strong>
                    </div>
                  </div>

                  <ul
                    className="stack-sm"
                    style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.875rem" }}
                  >
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                      >
                        <CheckIcon
                          size={16}
                          style={{ color: "var(--color-primary)", marginTop: 3, flexShrink: 0 }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="row-wrap"
                    style={{
                      justifyContent: "space-between",
                      borderTop: "1px solid var(--color-outline-variant)",
                      paddingTop: 14,
                    }}
                  >
                    <Link href={`/courses/${course.slug}`} className="btn btn-primary">
                      <span>Program &amp; Syllabus</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                    <Link href="/contact" className="btn btn-secondary">
                      Book Counseling
                    </Link>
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
