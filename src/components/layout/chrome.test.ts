import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

describe("Global layout chrome", () => {
  it("renders official KSG logo, accessible primary navigation, and all header/submenu routes", () => {
    const html = renderToStaticMarkup(createElement(SiteHeader));
    expect(html).toContain("<header");
    expect(html).toMatch(/logo\.png/);
    expect(html).toContain('alt="KSG India"');
    expect(html).toContain('aria-label="Primary"');
    for (const href of [
      "/",
      "/about",
      "/about/dr-khan",
      "/about/media-coverage",
      "/centers",
      "/courses",
      "/test-series",
      "/admissions",
      "/admissions/fee-structure",
      "/admissions/pay-fees",
      "/upsc-hub",
      "/upsc-hub/syllabus",
      "/current-affairs",
      "/current-affairs/current-connect",
      "/blog",
      "/results",
      "/contact",
      "https://ksglive.com/",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("renders semantic footer with logo, helpline, and all official footer links", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter));
    expect(html).toContain("<footer");
    expect(html).toMatch(/logo\.png/);
    expect(html).toContain("9654376543");
    for (const href of [
      "/pt-shala",
      "/test-series",
      "/centers/delhi-rajendra-nagar",
      "/centers/bhopal",
      "/centers/indore",
      "/mains-2025",
      "/pyqs-with-dr-a-r-khan",
      "/career",
      "/prayas-ksg-mppsc",
      "/reviews",
      "/cbop",
      "/terms",
      "/contact",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });
});
