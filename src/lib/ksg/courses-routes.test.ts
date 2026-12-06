import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CoursesPage from "@/app/courses/page";
import CourseDetailPage, { dynamicParams, generateStaticParams } from "@/app/courses/[slug]/page";
import TestSeriesPage from "@/app/test-series/page";

describe("Courses and Test Series routes", () => {
  it("generates static params for all KSG courses and renders course detail", async () => {
    expect(dynamicParams).toBe(false);
    const params = await generateStaticParams();
    expect(params.some((p) => p.slug === "gs-foundation")).toBe(true);
    expect(params.some((p) => p.slug === "awsdp-plus")).toBe(true);

    const detailEl = await CourseDetailPage({ params: Promise.resolve({ slug: "gs-foundation" }) });
    const html = renderToStaticMarkup(detailEl);
    expect(html).toContain("General Studies Foundation &amp; CSAT");
    expect(html).toContain("GSF-2027");

    const awsdpDetailEl = await CourseDetailPage({ params: Promise.resolve({ slug: "awsdp-plus" }) });
    const awsdpHtml = renderToStaticMarkup(awsdpDetailEl);
    expect(awsdpHtml).toContain("AWSDP+");
    expect(awsdpHtml).toContain("awsdp.jpeg");
  });

  it("renders Courses catalog with official course images and Test Series AWSDP+ pages", () => {
    const coursesHtml = renderToStaticMarkup(createElement(CoursesPage));
    const testsHtml = renderToStaticMarkup(createElement(TestSeriesPage));
    expect(coursesHtml).toContain("Courses &amp; Programs");
    expect(coursesHtml).toContain("gsfc.jpeg");
    expect(coursesHtml).toContain("kol.jpeg");
    expect(coursesHtml).toContain("afc.jpeg");
    expect(coursesHtml).toContain("awsdp.jpeg");
    expect(testsHtml).toContain("AWSDP+");
  });
});
