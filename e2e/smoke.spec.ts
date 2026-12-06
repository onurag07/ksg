import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/about",
  "/about/dr-khan",
  "/about/media-coverage",
  "/courses",
  "/courses/gs-foundation",
  "/test-series",
  "/centers",
  "/centers/delhi-rajendra-nagar",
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

const ROUTE_BATCHES: ReadonlyArray<readonly string[]> = [
  ALL_ROUTES.slice(0, 7),
  ALL_ROUTES.slice(7, 14),
  ALL_ROUTES.slice(14, 21),
  ALL_ROUTES.slice(21),
];

const AXE_ROUTES = [
  "/",
  "/courses",
  "/courses/gs-foundation",
  "/centers/delhi-rajendra-nagar",
  "/upsc-hub",
  "/current-affairs",
  "/admissions/fee-structure",
  "/contact",
  "/prayas-ksg-mppsc",
] as const;

const MOBILE_ROUTES = [
  "/",
  "/courses",
  "/centers/delhi-rajendra-nagar",
  "/admissions",
  "/contact",
  "/pt-shala",
] as const;

const JSON_LD_ROUTES = [
  "/",
  "/courses/gs-foundation",
  "/centers/delhi-rajendra-nagar",
  "/prayas-ksg-mppsc",
] as const;

test.describe("Desktop route inventory & layout smoke (1280x800)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  ROUTE_BATCHES.forEach((batch, index) => {
    test(`desktop batch ${index + 1} renders status 200, single h1, loaded logo, hidden mobile button, and no overflow`, async ({
      page,
    }) => {
      for (const route of batch) {
        const response = await page.goto(route);
        expect(response?.status(), `${route} HTTP status`).toBe(200);

        const h1 = page.locator("h1");
        await expect(h1, `${route} single h1`).toHaveCount(1);
        await expect(h1, `${route} visible h1`).toBeVisible();

        const logo = page.locator('header img[alt*="KSG India"]');
        await expect(logo, `${route} header logo visible`).toBeVisible();
        await expect
          .poll(
            () => logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
            { message: `${route} header logo naturalWidth > 0` },
          )
          .toBe(true);

        await expect(page.locator(".mobile-menu-btn"), `${route} mobile menu hidden`).toBeHidden();

        const hasOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(hasOverflow, `${route} horizontal overflow`).toBe(false);
      }
    });
  });

  test("image sizing guards on / and /courses", async ({ page }) => {
    await page.goto("/");
    const disciplineMedia = page.locator(".discipline-media");
    const mediaCount = await disciplineMedia.count();
    expect(mediaCount).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < mediaCount; i++) {
      const box = await disciplineMedia.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height, `discipline-media[${i}] height`).toBeLessThanOrEqual(320);
    }

    await page.goto("/courses");
    const courseThumbs = page.locator(".course-card-thumb");
    const thumbCount = await courseThumbs.count();
    expect(thumbCount).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < thumbCount; i++) {
      const box = await courseThumbs.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width, `course-card-thumb[${i}] width`).toBeLessThanOrEqual(160);
    }
  });
});

test.describe("Axe accessibility checks on key templates", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  for (const route of AXE_ROUTES) {
    test(`zero axe violations on ${route}`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test.describe("Mobile responsive navigation & overflow (390x844)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of MOBILE_ROUTES) {
    test(`mobile menu opens and zero overflow on ${route}`, async ({ page }) => {
      await page.goto(route);

      const initialOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(initialOverflow, `${route} mobile horizontal overflow`).toBe(false);

      const menuBtn = page.locator(".mobile-menu-btn");
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();

      const mobileNav = page.locator("#mobile-navigation");
      await expect(mobileNav).toBeVisible();
      const navLinks = mobileNav.locator(".mobile-nav-link");
      expect(await navLinks.count()).toBeGreaterThan(0);
      await expect(navLinks.first()).toBeVisible();
    });
  }
});

test.describe("SEO / GEO / AEO endpoints and structured data", () => {
  test("robots.txt, sitemap.xml, and llms.txt return expected content", async ({ page }) => {
    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("sitemap.xml");
    expect(robotsText).toContain("GPTBot");

    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/courses/gs-foundation");
    expect(sitemapText).toContain("/prayas-ksg-mppsc");

    const llmsRes = await page.request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain("# KSG India");
  });

  test("JSON-LD structured data is present on key routes", async ({ page }) => {
    for (const route of JSON_LD_ROUTES) {
      await page.goto(route);
      const count = await page.locator('script[type="application/ld+json"]').count();
      expect(count, `${route} JSON-LD script count`).toBeGreaterThanOrEqual(1);
    }
  });
});

test.describe("Interactive stateless enquiry forms", () => {
  test("/contact counseling enquiry submits and returns KSG-CNS reference", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Full Name *").fill("Aarav Sharma");
    await page.getByLabel("Mobile Number (10 digits) *").fill("9876543210");
    await page.getByLabel("Email Address *").fill("aspirant@example.com");
    await page.getByRole("button", { name: "Book Free Counseling" }).click();

    await expect(page.getByRole("status")).toContainText("KSG-CNS-");
  });

  test("/admissions enquiry submits and returns KSG-ADM reference", async ({ page }) => {
    await page.goto("/admissions");
    await page.getByLabel("Full Name *").fill("Meera Nair");
    await page.getByLabel("Mobile Number (10 digits) *").fill("9876543210");
    await page.getByLabel("Email Address *").fill("aspirant@example.com");
    await page.getByRole("button", { name: "Submit Admission Enquiry" }).click();

    await expect(page.getByRole("status")).toContainText("KSG-ADM-");
  });
});
