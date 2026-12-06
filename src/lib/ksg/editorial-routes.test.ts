import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DrKhanPage from "@/app/about/dr-khan/page";
import MediaCoveragePage from "@/app/about/media-coverage/page";
import BlogPage from "@/app/blog/page";
import BlogCategoryPage, {
  dynamicParams as blogDynamicParams,
  generateStaticParams as generateBlogStaticParams,
} from "@/app/blog/[category]/page";

describe("About subpages and Blog editorial routes", () => {
  it("renders DrKhanPage with Dr. A.R. Khan and official portrait image", async () => {
    const html = renderToStaticMarkup(await DrKhanPage());
    expect(html).toContain("Dr. A.R. Khan");
    expect(html).toContain("/images/site/dr-khan-in.jpg");
  });

  it("renders MediaCoveragePage with Media Coverage heading and media image", async () => {
    const html = renderToStaticMarkup(await MediaCoveragePage());
    expect(html).toContain("Media Coverage");
    expect(html).toContain("/images/site/media.png");
  });

  it("renders BlogPage with Blog heading and links for all 4 categories", async () => {
    const html = renderToStaticMarkup(await BlogPage());
    expect(html).toContain("Blog");
    for (const categoryPath of [
      "/blog/ias-preparation",
      "/blog/upsc-prelims",
      "/blog/upsc-interview",
      "/blog/dr-khan",
    ]) {
      expect(html).toContain(categoryPath);
    }
  });

  it("exports static blog category params and renders ias-preparation articles", async () => {
    expect(blogDynamicParams).toBe(false);
    const params = await generateBlogStaticParams();
    for (const category of [
      "ias-preparation",
      "upsc-prelims",
      "upsc-interview",
      "dr-khan",
    ]) {
      expect(params.some((p) => p.category === category)).toBe(true);
    }

    const categoryEl = await BlogCategoryPage({
      params: Promise.resolve({ category: "ias-preparation" }),
    });
    const html = renderToStaticMarkup(categoryEl);
    expect(html).toContain("IAS Preparation");
    expect(html).toMatch(/<article[^>]*>[\s\S]+?<\/article>/);
  });
});
