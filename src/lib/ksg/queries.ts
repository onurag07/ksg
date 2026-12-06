import { SEED_CENTERS } from "@/lib/data/seed/centers";
import { PORTAL_LINKS, SEED_PROGRAMS, SEED_TEST_SERIES } from "@/lib/data/seed/programs";
import { SEED_TOPPERS, filterToppers } from "@/lib/data/seed/results";
import { SEED_UPSC_HUB, filterHubResources } from "@/lib/data/seed/upsc-hub";
import { COURSES_CATALOG } from "@/lib/ksg/data/courses";
import type {
  CenterLocation,
  CourseProgram,
  CurrentAffairsBrief,
  ExamResource,
  TestSeriesItem,
  TopperResult,
} from "@/lib/ksg/schemas";

export { PORTAL_LINKS, SEED_PROGRAMS, filterHubResources, filterToppers };

export function getAllCourses(): CourseProgram[] {
  return COURSES_CATALOG;
}

export function getCourseBySlug(slug: string): CourseProgram | null {
  return COURSES_CATALOG.find((c) => c.slug === slug) ?? null;
}

export function filterCourses(filters: {
  format?: "offline" | "online" | "hybrid" | "all";
  medium?: "en" | "hi" | "bilingual" | "all";
}): CourseProgram[] {
  return COURSES_CATALOG.filter((course) => {
    const formatMatch =
      !filters.format ||
      filters.format === "all" ||
      course.format === filters.format ||
      ((filters.format === "offline" || filters.format === "online") &&
        course.format === "hybrid");
    const mediumMatch =
      !filters.medium ||
      filters.medium === "all" ||
      course.medium === filters.medium ||
      course.medium === "bilingual";
    return formatMatch && mediumMatch;
  });
}

export function filterCenters(region?: string): CenterLocation[] {
  if (!region || region === "All") return SEED_CENTERS;
  return SEED_CENTERS.filter((c) => c.region === region);
}

export function getFeaturedToppers(): TopperResult[] {
  return SEED_TOPPERS;
}

export function getAllTestSeries(): TestSeriesItem[] {
  return SEED_TEST_SERIES;
}

export function getLatestCurrentAffairs(): CurrentAffairsBrief[] {
  return SEED_UPSC_HUB.filter((item) => item.id.startsWith("hub-ca-")).map((item) => ({
    id: item.id,
    title: item.title,
    titleHi: item.titleHi,
    category: item.category,
    publishedDate: item.publishedDate,
    summary: item.summary,
    summaryHi: item.summaryHi,
    gsPaper: item.gsPaper,
  }));
}

export function getExamResources(): ExamResource[] {
  return SEED_UPSC_HUB.filter((item) => !item.id.startsWith("hub-ca-")).map((item) => ({
    id: item.id,
    title: item.title,
    titleHi: item.titleHi,
    stage: item.stage,
    format: item.format,
    summary: item.summary,
  }));
}
