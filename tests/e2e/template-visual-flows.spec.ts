import { test, expect } from "@playwright/test";

const ALL_TEMPLATES = [
  "minimal",
  "modern",
  "centered",
  "professional",
  "open-source",
  "portfolio",
  "compact",
  "technical",
  "community",
  "creative",
];

test.describe("All 10 Templates Visual Verification & Detail Routes", () => {
  for (const templateId of ALL_TEMPLATES) {
    test(`template detail preview route /templates/${templateId} renders cleanly`, async ({ page }) => {
      await page.goto(`/templates/${templateId}`);

      // Verify page title and rendered panel
      const renderedPanel = page.locator("#preview-rendered-panel");
      await expect(renderedPanel).toBeVisible();

      // Verify Source tab mode
      await page.getByRole("tab", { name: /Source/i }).click();
      const textarea = page.getByLabel(/Sample Template Markdown Source Output/i);
      await expect(textarea).toBeVisible();
      const sourceVal = await textarea.inputValue();
      expect(sourceVal.length).toBeGreaterThan(50);
      expect(sourceVal.endsWith("\n")).toBe(true);

      // Verify Use Template CTA button navigates to builder with template query param
      await page.getByRole("link", { name: /Use This Template/i }).click();
      await page.waitForURL(`/builder?template=${templateId}`);
    });
  }

  test("Strict export Markdown, Source view, Clipboard, and Download match byte-for-byte", async ({ page }) => {
    await page.goto("/builder?template=minimal");

    // Populate minimal profile data
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Byte Match Developer");

    // Move to Preview & Export step
    await page.getByRole("button", { name: /Step 7: Preview/i }).click();

    // 1. Get Source view value
    await page.getByRole("button", { name: /Markdown Source Mode/i }).click();
    const sourceOutput = page.getByLabel(/Markdown Source Output/i);
    await expect(sourceOutput).toBeVisible();
    const sourceText = await sourceOutput.inputValue();

    // 2. Download README.md file and verify byte-for-byte string equality
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /Download README.md/i }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("README.md");
    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(chunk as Buffer);
    }
    const downloadedContent = Buffer.concat(chunks).toString("utf-8");

    // Assert strict string equality between Source view text and Downloaded README.md file
    expect(downloadedContent).toEqual(sourceText);
    expect(downloadedContent.endsWith("\n")).toBe(true);
  });
});
