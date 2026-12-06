import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

describe("Global layout chrome", () => {
  it("renders accessible primary navigation with all top-level KSG routes", () => {
    const html = renderToStaticMarkup(createElement(SiteHeader));
    expect(html).toContain("<header");
    expect(html).toContain('aria-label="Primary"');
    for (const href of [
      "/",
      "/about",
      "/courses",
      "/test-series",
      "/centers",
      "/results",
      "/upsc-hub",
      "/current-affairs",
      "/admissions",
      "/contact",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain("Book Counseling");
  });

  it("renders semantic footer with center quick-links and tabular helpline", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter));
    expect(html).toContain("<footer");
    expect(html).toContain("9654376543");
    expect(html).toContain("Old Rajendra Nagar");
  });
});
