import { describe, expect, it } from "vitest";
import {
  CounselingRequestSchema,
  AdmissionEnquirySchema,
} from "@/lib/ksg/schemas";
import {
  filterCenters,
  filterCourses,
  getAllCourses,
  getCourseBySlug,
  getFeaturedToppers,
  getLatestCurrentAffairs,
} from "@/lib/ksg/queries";

describe("KSG Zod schemas and catalog queries", () => {
  it("loads all flagship KSG programs including GS Foundation, AFC, KOL, PMP, NEEV", () => {
    const courses = getAllCourses();
    const slugs = courses.map((c) => c.slug);
    expect(slugs).toEqual(
      expect.arrayContaining(["gs-foundation", "advance-foundation", "kol-online", "pmp-mentorship", "neev-ncert"]),
    );
    expect(getCourseBySlug("gs-foundation")?.code).toBe("GSF-2027");
    expect(getCourseBySlug("nonexistent")).toBeNull();
  });

  it("filters courses by format and medium", () => {
    const online = filterCourses({ format: "online" });
    expect(online.length).toBeGreaterThanOrEqual(1);
    expect(online.every((c) => c.format === "online" || c.format === "hybrid")).toBe(true);

    const hindi = filterCourses({ medium: "hi" });
    expect(hindi.every((c) => c.medium === "hi" || c.medium === "bilingual")).toBe(true);
  });

  it("filters centers by region and returns toppers and current affairs", () => {
    expect(filterCenters("Delhi NCR").length).toBeGreaterThanOrEqual(2);
    expect(getFeaturedToppers().length).toBeGreaterThanOrEqual(4);
    expect(getLatestCurrentAffairs().length).toBeGreaterThanOrEqual(4);
  });

  it("validates counseling and admission payloads strictly", () => {
    expect(
      CounselingRequestSchema.safeParse({
        name: "Ananya Verma",
        phone: "9876543210",
        email: "ananya@example.com",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }).success,
    ).toBe(true);

    expect(
      AdmissionEnquirySchema.safeParse({
        name: "A",
        phone: "12345",
        email: "bad-email",
        targetYear: "2027",
        courseSlug: "gs-foundation",
        centerId: "delhi-orn",
        medium: "en",
      }).success,
    ).toBe(false);
  });
});
