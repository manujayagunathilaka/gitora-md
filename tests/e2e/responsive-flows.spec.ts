import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { width: 320, height: 800, name: "320x800 Ultra Narrow" },
  { width: 375, height: 812, name: "375x812 Mobile Small" },
  { width: 390, height: 844, name: "390x844 Mobile Standard" },
  { width: 768, height: 1024, name: "768x1024 Tablet Portrait" },
  { width: 1024, height: 900, name: "1024x900 Tablet Landscape" },
  { width: 1440, height: 1000, name: "1440x1000 Desktop Wide" },
];

test.describe("Multi-Viewport & Responsive Layout QA", () => {
  for (const vp of VIEWPORTS) {
    test(`Builder layout at ${vp.name} maintains usability`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/builder");

      // Verify header title is visible
      await expect(page.getByRole("heading", { name: "README Builder", level: 1 })).toBeVisible();

      // Verify page title and step pipeline are interactive
      const stepNav = page.getByRole("navigation", { name: "Builder Step Pipeline" });
      await expect(stepNav).toBeVisible();
    });

    test(`Templates Gallery at ${vp.name} displays 10 template cards cleanly`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/templates");

      await expect(page.getByRole("heading", { name: "README Templates Gallery", level: 1 })).toBeVisible();

      const previewLinks = page.getByRole("link", { name: /View full preview for/i });
      await expect(previewLinks).toHaveCount(10);
    });
  }
});
