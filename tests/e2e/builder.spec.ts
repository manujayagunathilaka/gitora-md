import { test, expect } from "@playwright/test";
import * as fs from "fs";

test.describe("Builder Page Flow — Core Operations", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/builder");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("name-only profile renders live preview and enables copy and download", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    const nameInput = page.getByLabel(/Full Name/i);
    await nameInput.fill("Taylor Developer");

    await page.getByRole("button", { name: /Step 7: Preview/i }).click();

    const copyBtn = page.getByRole("button", { name: /Copy/i });
    const downloadBtn = page.getByRole("button", { name: /Download/i });

    const previewContainer = page.locator(".markdown-body, .prose");
    await expect(previewContainer).toContainText("Taylor Developer");
    await expect(copyBtn).toBeEnabled();
    await expect(downloadBtn).toBeEnabled();
  });

  test("blank untouched project does not block preview or trigger errors", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Alex Engineer");

    await page.getByRole("button", { name: /Step 4: Projects/i }).click();
    await page.getByRole("button", { name: /Add Project/i }).click();

    await page.getByRole("button", { name: /Step 7: Preview/i }).click();

    const previewContainer = page.locator(".markdown-body, .prose");
    await expect(previewContainer).toContainText("Alex Engineer");
  });

  test("reset action restores defaults and focus", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Draft To Reset");
    await page.waitForTimeout(600);

    const resetTrigger = page.getByRole("button", { name: /Reset Builder Draft/i });
    await resetTrigger.click();

    await expect(page.getByRole("heading", { name: /Reset Builder Draft\?/i })).toBeVisible();
    await page.getByRole("button", { name: /Reset Draft/i }).click();

    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await expect(page.getByLabel(/Full Name/i)).toHaveValue("");
    await expect(resetTrigger).toBeFocused();
  });

  test("downloads valid UTF-8 README.md file preserving Unicode and single trailing newline", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Alex Morgan 👋 👨‍💻");

    await page.getByRole("button", { name: /Step 7: Preview/i }).click();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: /Download/i }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("README.md");

    const filePath = await download.path();
    expect(filePath).not.toBeNull();
    if (filePath) {
      const content = fs.readFileSync(filePath, "utf-8");
      expect(content).toContain("# Alex Morgan 👋 👨‍💻");
      expect(content.endsWith("\n")).toBe(true);
      expect(content.endsWith("\n\n")).toBe(false);
    }
  });
});

test.describe("Builder Page Flow — Phase 4D 7-Step Pipeline & Section Reordering", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/builder");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("Flow A: Complete 7-step builder pipeline navigation", async ({ page }) => {
    // Step 1: Select Template
    await expect(page.getByRole("button", { name: /Step 1: Template/i })).toHaveAttribute("aria-current", "step");
    await page.getByRole("button", { name: /^Modern /i }).click();

    // Step 2: Fill Profile
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Dev Seven Steps");

    // Step 3: Tech Stack
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();
    await page.getByPlaceholder(/Search skills/i).fill("typescript");
    await page.getByRole("button", { name: /Add TypeScript to Skills/i }).click();

    // Step 4: Projects
    await page.getByRole("button", { name: /Step 4: Projects/i }).click();
    await page.getByRole("button", { name: /Add Project/i }).click();
    await page.getByLabel(/Project Name/i).fill("Gitora.md App");

    // Step 5: Social
    await page.getByRole("button", { name: /Step 5: Social/i }).click();
    await page.getByRole("button", { name: /Add Social Link/i }).click();
    await page.getByLabel(/URL \*/i).fill("https://github.com/devseven");

    // Step 6: Layout & Section Reordering
    await page.getByRole("button", { name: /Step 6: Layout/i }).click();
    const moveDownAbout = page.getByRole("button", { name: /Move About Me section down/i });
    await moveDownAbout.click();

    // Step 7: Preview & Export
    await page.getByRole("button", { name: /Step 7: Preview/i }).click();
    const previewContainer = page.locator(".markdown-body, .prose");
    await expect(previewContainer).toContainText("Dev Seven Steps");
    await expect(previewContainer).toContainText("Gitora.md App");
  });

  test("Flow B: Data preservation across template switching", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Preserved User");

    // Switch to Professional template on Step 1
    await page.getByRole("button", { name: /Step 1: Template/i }).click();
    await page.getByRole("button", { name: /^Professional /i }).click();

    // Navigate to Step 7 and verify data preserved
    await page.getByRole("button", { name: /Step 7: Preview/i }).click();
    const previewContainer = page.locator(".markdown-body, .prose");
    await expect(previewContainer).toContainText("Preserved User");
  });

  test("Flow C: Partial item validation step error indicators", async ({ page }) => {
    await page.getByRole("button", { name: /Step 4: Projects/i }).click();
    await page.getByRole("button", { name: /Add Project/i }).click();

    // Fill description without project name
    await page.getByLabel(/Description/i).fill("Missing project name");

    // Verify Step 4 shows error badge
    await expect(page.getByRole("button", { name: /Step 4: Projects, 1 item needs attention/i })).toBeVisible();
  });

  test("Flow D: Local draft persistence across reload", async ({ page }) => {
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Persistent Draft User");
    await page.waitForTimeout(600); // Allow debounced auto-save

    await page.reload();

    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await expect(page.getByLabel(/Full Name/i)).toHaveValue("Persistent Draft User");
  });

  test("Flow E: Mobile 320px viewport navigation and layout usability", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });

    const stepSelect = page.getByLabel(/Select Builder Step/i);
    await expect(stepSelect).toBeVisible();

    await stepSelect.selectOption("profile");
    await page.getByLabel(/Full Name/i).fill("Mobile User");

    await stepSelect.selectOption("preview-export");
    const previewContainer = page.locator(".markdown-body, .prose");
    await expect(previewContainer).toContainText("Mobile User");
  });
});
