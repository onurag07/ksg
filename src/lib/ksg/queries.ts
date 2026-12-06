import { CENTERS_CATALOG, TOPPERS_CATALOG } from "@/lib/ksg/data/centers-results";
import { COURSES_CATALOG } from "@/lib/ksg/data/courses";
import {
  CURRENT_AFFAIRS_CATALOG,
  EXAM_RESOURCES_CATALOG,
  TEST_SERIES_CATALOG,
} from "@/lib/ksg/data/exam-current";
import type {
  CenterLocation,
  CourseProgram,
  CurrentAffairsBrief,
  ExamResource,
  TestSeriesItem,
  TopperResult,
} from "@/lib/ksg/schemas";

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
      (filters.format !== "offline" && course.format === "hybrid");
    const mediumMatch =
      !filters.medium ||
      filters.medium === "all" ||
      course.medium === filters.medium ||
      course.medium === "bilingual";
    return formatMatch && mediumMatch;
  });
}

export function filterCenters(region?: string): CenterLocation[] {
  if (!region || region === "All") return CENTERS_CATALOG;
  return CENTERS_CATALOG.filter((c) => c.region === region);
}

export function getFeaturedToppers(): TopperResult[] {
  return TOPPERS_CATALOG;
}

export function getAllTestSeries(): TestSeriesItem[] {
  return TEST_SERIES_CATALOG;
}

export function getLatestCurrentAffairs(): CurrentAffairsBrief[] {
  return CURRENT_AFFAIRS_CATALOG;
}

export function getExamResources(): ExamResource[] {
  return EXAM_RESOURCES_CATALOG;
}
