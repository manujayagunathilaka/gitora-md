import { test, expect } from "@playwright/test";

test.describe("Landing & Templates Pages Flow", () => {
  test("home page renders hero headline, workflow steps, and skip link", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Gitora.md/i);

    // Skip link target
    const skipLink = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skipLink).toBeAttached();

    // Single main landmark check
    const mainLandmarks = page.locator("main#main-content");
    await expect(mainLandmarks).toHaveCount(1);

    await expect(
      page.getByRole("heading", { name: /Craft Your Perfect GitHub Profile README/i, level: 1 })
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /How It Works/i })
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Build Your README/i }).first()
    ).toBeVisible();
  });

  test("templates route displays active registry cards and routes to builder with template parameter", async ({ page }) => {
    await page.goto("/templates");

    await expect(
      page.getByRole("heading", { name: /README Templates/i, level: 1 })
    ).toBeVisible();

    // Verify registry template card headings exist
    await expect(page.getByRole("heading", { name: "Minimal", level: 2 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Modern", level: 2 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Centered", level: 2 })).toBeVisible();

    // Click "Use Modern Template" CTA
    const modernCta = page.getByRole("link", { name: /Use Modern Template/i });
    await expect(modernCta).toBeVisible();
    await modernCta.click();

    // Verify URL parameter pre-selection
    await expect(page).toHaveURL(/\/builder\?template=modern/);
    await expect(page.getByRole("heading", { name: /README Builder/i })).toBeVisible();
  });
});
