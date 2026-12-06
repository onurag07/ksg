import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PtShalaPage from "@/app/pt-shala/page";
import Mains2025Page from "@/app/mains-2025/page";
import PyqsPage from "@/app/pyqs-with-dr-a-r-khan/page";
import CareerPage from "@/app/career/page";
import PrayasPage from "@/app/prayas-ksg-mppsc/page";
import ReviewsPage from "@/app/reviews/page";
import CbopPage from "@/app/cbop/page";
import TermsPage from "@/app/terms/page";

describe("Official footer pages (Slices S9a & S9b)", () => {
  it("renders PtShalaPage with PT Shala heading, Prelims practice/Nitya Parikshan details, and portal link", async () => {
    const html = renderToStaticMarkup(await PtShalaPage());
    expect(html).toContain("PT Shala");
    expect(html).toMatch(/prelims|nitya\s+parikshan/i);
    expect(html).toMatch(/ksglive\.com|ksgindia\.com\/mock/);
  });

  it("renders Mains2025Page with Mains 2025 heading and answer-writing / AWSDP+ details", async () => {
    const html = renderToStaticMarkup(await Mains2025Page());
    expect(html).toContain("Mains 2025");
    expect(html).toMatch(/answer[\s-]+writing|AWSDP\+?/i);
  });

  it("renders PyqsPage with PYQs with Dr. A.R. Khan heading and previous-year question strategy", async () => {
    const html = renderToStaticMarkup(await PyqsPage());
    expect(html).toContain("PYQs with Dr. A.R. Khan");
    expect(html).toMatch(/previous[\s-]+year|PYQ/i);
  });

  it("renders CareerPage with Career/Careers heading, faculty/mentor openings, and application contact", async () => {
    const html = renderToStaticMarkup(await CareerPage());
    expect(html).toMatch(/Careers?/);
    expect(html).toMatch(/faculty|mentor/i);
    expect(html).toMatch(/\/contact|9654376543/);
  });

  it("renders PrayasPage with Prayas KSG / PRAYAS heading and official course square image", async () => {
    const html = renderToStaticMarkup(await PrayasPage());
    expect(html).toMatch(/Prayas KSG|PRAYAS/);
    expect(html).toContain("/images/courses/prayas_sq.jpg");
  });

  it("renders ReviewsPage with Reviews heading and verified student/topper testimonials", async () => {
    const html = renderToStaticMarkup(await ReviewsPage());
    expect(html).toContain("Reviews");
    expect(html).toMatch(/topper|student|AIR\s*\d+/i);
  });

  it("renders CbopPage with CBOP heading and Current Based Optional / Optional Enrichment details", async () => {
    const html = renderToStaticMarkup(await CbopPage());
    expect(html).toContain("CBOP");
    expect(html).toMatch(/current\s+based\s+optional|optional\s+enrichment/i);
  });

  it("renders TermsPage with Terms heading and refund, privacy, and enrollment policy sections", async () => {
    const html = renderToStaticMarkup(await TermsPage());
    expect(html).toContain("Terms");
    expect(html).toMatch(/refund/i);
    expect(html).toMatch(/privacy/i);
    expect(html).toMatch(/enrollment/i);
  });
});
