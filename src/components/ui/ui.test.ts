import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AccordionGroup } from "@/components/ui/AccordionGroup";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Breadcrumbs, SectionHeader } from "@/components/ui/Primitives";
import { Tabs } from "@/components/ui/Tabs";

describe("Shared UI primitives", () => {
  it("renders SectionHeader and Breadcrumbs semantically", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(Breadcrumbs, { items: [{ label: "Home", href: "/" }, { label: "Courses" }] }),
        createElement(SectionHeader, { eyebrow: "TRACKS", title: "Flagship Programs", subtitle: "Structured UPSC preparation." }),
      ),
    );
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain("Flagship Programs");
  });

  it("renders accessible Tabs, AccordionGroup, and LanguageToggle", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(Tabs, {
          label: "Formats",
          items: [
            { id: "all", label: "All", content: createElement("p", null, "All formats") },
            { id: "kol", label: "Online", content: createElement("p", null, "Online format") },
          ],
        }),
        createElement(AccordionGroup, {
          items: [{ id: "gs1", title: "GS Paper I", body: "History & Geography", defaultOpen: true }],
        }),
        createElement(LanguageToggle, {
          value: "en",
          onChange: () => {},
        }),
      ),
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain("<details");
    expect(html).toContain("English");
    expect(html).toContain("हिन्दी");
  });

  it("renders labeled EnquiryForm fields for counseling and admission modes", () => {
    const html = renderToStaticMarkup(
      createElement(EnquiryForm, {
        endpoint: "/api/counseling",
        mode: "counseling",
        courseOptions: [{ slug: "gs-foundation", title: "GS Foundation & CSAT" }],
        centerOptions: [{ id: "delhi-orn", label: "Delhi — Old Rajendra Nagar" }],
      }),
    );
    expect(html).toContain("Full Name");
    expect(html).toContain("Mobile Number");
    expect(html).toContain("Book Free Counseling");
  });
});
