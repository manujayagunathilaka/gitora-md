import { test, expect } from "@playwright/test";

test.describe("Production Server Smoke Tests (Port 3005)", () => {
  // Use baseURL if specified or test against production server port when configured
  test("production server routes / and /templates and /builder render cleanly", async ({ page, baseURL }) => {
    // If running in production smoke test mode against custom port:
    const targetUrl = process.env.TEST_BASE_URL || baseURL || "http://localhost:3000";

    await page.goto(`${targetUrl}/`);
    await expect(page.getByRole("heading", { name: /Craft Your Perfect GitHub Profile README/i })).toBeVisible();

    await page.goto(`${targetUrl}/templates`);
    await expect(page.getByRole("heading", { name: "README Templates Gallery" })).toBeVisible();

    await page.goto(`${targetUrl}/builder`);
    await expect(page.getByRole("heading", { name: "README Builder" })).toBeVisible();
  });
});
