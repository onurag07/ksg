import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { SEED_CENTERS } from "@/lib/data/seed/centers";
import { getAllCourses } from "@/lib/ksg/queries";
import {
  buildBranchSchema,
  buildBreadcrumbSchema,
  buildCourseSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo/schema";

const BASE_URL = "https://www.ksgindia.com";

const REQUIRED_PATHS = [
  "/",
  "/about",
  "/about/dr-khan",
  "/about/media-coverage",
  "/courses",
  "/courses/gs-foundation",
  "/courses/kol-online",
  "/test-series",
  "/centers",
  "/centers/delhi-rajendra-nagar",
  "/centers/bhopal",
  "/results",
  "/upsc-hub",
  "/upsc-hub/syllabus",
  "/current-affairs",
  "/current-affairs/current-connect",
  "/admissions",
  "/admissions/fee-structure",
  "/admissions/pay-fees",
  "/blog",
  "/blog/ias-preparation",
  "/contact",
  "/pt-shala",
  "/mains-2025",
  "/pyqs-with-dr-a-r-khan",
  "/career",
  "/prayas-ksg-mppsc",
  "/reviews",
  "/cbop",
  "/terms",
] as const;

const REQUIRED_AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
] as const;

describe("Slice S9c — SEO, GEO & AEO", () => {
  describe("robots.ts", () => {
    it("declares the canonical sitemap URL, root allow, /api/ disallow, and explicit AI/GEO bots", () => {
      const config = robots();
      expect(config.sitemap).toBe(`${BASE_URL}/sitemap.xml`);

      const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
      expect(rules.length).toBeGreaterThan(0);

      const toArray = (val?: string | string[]) =>
        val === undefined ? [] : Array.isArray(val) ? val : [val];

      const hasRootAllow = rules.some((r) => toArray(r.allow).includes("/"));
      const hasApiDisallow = rules.some((r) => toArray(r.disallow).includes("/api/"));
      expect(hasRootAllow).toBe(true);
      expect(hasApiDisallow).toBe(true);

      const declaredUserAgents = new Set(rules.flatMap((r) => toArray(r.userAgent)));
      for (const bot of REQUIRED_AI_BOTS) {
        expect(declaredUserAgents.has(bot)).toBe(true);
      }
    });
  });

  describe("sitemap.ts", () => {
    it("returns deduplicated canonical URLs with changeFrequency, priority, and all key routes", async () => {
      const entries = await sitemap();
      expect(Array.isArray(entries)).toBe(true);
      expect(entries.length).toBeGreaterThanOrEqual(REQUIRED_PATHS.length);

      const urls = entries.map((entry) => entry.url);
      expect(new Set(urls).size).toBe(urls.length);

      for (const entry of entries) {
        expect(entry.url.startsWith(BASE_URL)).toBe(true);
        expect(entry.changeFrequency).toBeDefined();
        expect(typeof entry.priority).toBe("number");
      }

      const urlSet = new Set(urls);
      for (const routePath of REQUIRED_PATHS) {
        if (routePath === "/") {
          expect(urlSet.has(BASE_URL) || urlSet.has(`${BASE_URL}/`)).toBe(true);
        } else {
          expect(urlSet.has(`${BASE_URL}${routePath}`)).toBe(true);
        }
      }
    });
  });

  describe("Schema.org JSON-LD builders", () => {
    it("builds Organization schema with EducationalOrganization, founder Dr. A.R. Khan, phone, and logo", () => {
      const org = buildOrganizationSchema();
      expect(org["@context"]).toBe("https://schema.org");
      expect(org["@type"]).toBe("EducationalOrganization");
      expect(org.founder?.name).toBe("Dr. A.R. Khan");
      expect(org.logo).toBeTruthy();
      expect(JSON.stringify(org)).toContain("9654376543");
    });

    it("builds WebSite schema pointing to https://www.ksgindia.com", () => {
      const site = buildWebsiteSchema();
      expect(site["@context"]).toBe("https://schema.org");
      expect(site["@type"]).toBe("WebSite");
      expect(site.url).toBe(BASE_URL);
    });

    it("builds Course schema with INR offer currency", () => {
      const course = getAllCourses()[0];
      const schema = buildCourseSchema(course);
      expect(schema["@context"]).toBe("https://schema.org");
      expect(schema["@type"]).toBe("Course");
      expect(schema.offers?.priceCurrency).toBe("INR");
    });

    it("builds Branch schema with EducationalOrganization or LocalBusiness, addressLocality, and telephone", () => {
      const center = SEED_CENTERS[0];
      const schema = buildBranchSchema(center);
      expect(schema["@context"]).toBe("https://schema.org");
      expect(["EducationalOrganization", "LocalBusiness"]).toContain(schema["@type"]);
      expect(schema.address?.addressLocality).toBeTruthy();
      expect(schema.telephone).toBeTruthy();
    });

    it("builds FAQPage schema for AEO extraction", () => {
      const schema = buildFaqSchema([
        {
          question: "What is the fee for GSFC at KSG India?",
          answer: "The GS Foundation Course (GSFC) offline fee is ₹1,57,000.",
        },
      ]);
      expect(schema["@context"]).toBe("https://schema.org");
      expect(schema["@type"]).toBe("FAQPage");
      expect(schema.mainEntity).toHaveLength(1);
      expect(schema.mainEntity[0]["@type"]).toBe("Question");
      expect(schema.mainEntity[0].acceptedAnswer["@type"]).toBe("Answer");
    });

    it("builds BreadcrumbList schema with ordered ListItem entries", () => {
      const schema = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Courses", path: "/courses" },
      ]);
      expect(schema["@context"]).toBe("https://schema.org");
      expect(schema["@type"]).toBe("BreadcrumbList");
      expect(schema.itemListElement).toHaveLength(2);
      expect(schema.itemListElement[0]["@type"]).toBe("ListItem");
      expect(schema.itemListElement[1]["@type"]).toBe("ListItem");
    });
  });

  describe("GEO public/llms.txt", () => {
    it("exists, starts with # KSG India, and includes flagship programs, centers, fee, and sitemap", () => {
      const llmsPath = path.join(process.cwd(), "public/llms.txt");
      const content = readFileSync(llmsPath, "utf8");

      expect(content.startsWith("# KSG India")).toBe(true);
      for (const token of [
        "GSFC",
        "KOL",
        "AWSDP+",
        "Prayas",
        "Old Rajendra Nagar",
        "Bhopal",
        "Indore",
        "1,57,000",
        "https://www.ksgindia.com/sitemap.xml",
      ]) {
        expect(content).toContain(token);
      }
    });
  });
});
