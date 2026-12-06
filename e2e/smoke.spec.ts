import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("core pages smoke and a11y", () => {
  for (const route of ["/setup", "/interview", "/feedback"]) {
    test(`renders ${route} with no critical a11y violations`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("interview page falls back cleanly when mic is denied", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "mediaDevices", {
        value: {
          getUserMedia: async () => {
            throw new DOMException("Permission denied", "NotAllowedError");
          },
        },
      });
    });
    await page.goto("/interview");
    await page.getByRole("button", { name: "Enable Microphone" }).click();
    await expect(page.getByRole("status")).toContainText("Microphone unavailable or denied");
    await expect(page.getByLabel("Text answer (always available)")).toBeVisible();
  });
});
