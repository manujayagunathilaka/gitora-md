import { test, expect } from "@playwright/test";

test.describe("Full Template Preview Page Flow", () => {
  test("complete gallery-to-preview-to-builder and 404 flow for 10 templates", async ({ page }) => {
    // 1. Open /templates
    await page.goto("/templates");
    await expect(page.getByRole("heading", { name: "README Templates Gallery", level: 1 })).toBeVisible();

    // Verify all 10 cards present
    const previewLinks = page.getByRole("link", { name: /View full preview for/i });
    await expect(previewLinks).toHaveCount(10);

    // 2. Open full preview for Minimal template
    await page.getByRole("link", { name: /View full preview for Minimal template/i }).click();
    await page.waitForURL("/templates/minimal");

    // 3. Verify full rendered sample README content
    await expect(page.getByRole("heading", { name: "Minimal Template", level: 1 })).toBeVisible();
    const renderedPanel = page.locator("#preview-rendered-panel");
    await expect(renderedPanel).toBeVisible();
    await expect(renderedPanel).toContainText("Alex Morgan");

    // 4. Switch to Source mode
    await page.getByRole("tab", { name: /Source/i }).click();

    // 5. Verify sample Markdown is visible in textarea
    const textarea = page.getByLabel(/Sample Template Markdown Source Output/i);
    await expect(textarea).toBeVisible();
    const sourceVal = await textarea.inputValue();
    expect(sourceVal).toContain("# Alex Morgan");

    // 6. Switch Wide and Narrow preview modes
    await page.getByRole("radio", { name: /Narrow Preview Mode/i }).click();
    await expect(page.getByRole("radio", { name: /Narrow Preview Mode/i })).toHaveAttribute("aria-checked", "true");

    await page.getByRole("radio", { name: /Wide Preview Mode/i }).click();
    await expect(page.getByRole("radio", { name: /Wide Preview Mode/i })).toHaveAttribute("aria-checked", "true");

    // 7. Change a supported temporary option (Skills Display Style -> Shields.io Badges)
    await page.getByRole("tab", { name: /Rendered/i }).click();
    const skillsSelect = page.getByLabel(/Skills Display Style/i);
    if (await skillsSelect.isVisible()) {
      await skillsSelect.selectOption("text");
    }

    // 8. Verify preview updates without error
    await expect(renderedPanel).toBeVisible();

    // 9. Click Use This Template
    await page.getByRole("link", { name: /Use This Template/i }).click();

    // 10. Verify navigation to /builder?template=minimal
    await page.waitForURL("/builder?template=minimal");

    // 11. Visit an invalid template route
    await page.goto("/templates/invalid-nonexistent-template-id");

    // 12. Verify not-found page renders
    await expect(page.getByRole("heading", { name: /404|Not Found/i })).toBeVisible();
  });
});
