import { test, expect } from "@playwright/test";

test.describe("Multi-Provider Technology Icon System QA & Failure Behavior", () => {
  test("Code Pills default mode loads zero remote image assets", async ({ page }) => {
    const remoteRequests: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("skillicons.dev") || url.includes("img.shields.io") || url.includes(".svg")) {
        remoteRequests.push(url);
      }
    });

    await page.goto("/builder");
    // Click Step 3: Tech Stack
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();

    // Verify presentation choices are present
    await expect(page.getByText("TECHNOLOGY PRESENTATION PROVIDER", { exact: false })).toBeVisible();
    await expect(page.getByRole("button", { name: /Code Pills/i })).toBeVisible();

    // Verify zero remote image requests were dispatched
    expect(remoteRequests.length).toBe(0);
  });

  test("Skill Icons Grid selection renders composite grid & disclosure box", async ({ page }) => {
    await page.goto("/builder?template=centered");
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();

    // Select Skill Icons Grid (supported on Centered template)
    const skillIconsBtn = page.getByRole("button", { name: /Skill Icons Grid/i });
    await expect(skillIconsBtn).toBeEnabled();
    await skillIconsBtn.click();

    // Verify Disclosure & Reliability notice box appears
    await expect(page.getByText("External Asset Disclosure & Reliability Notice")).toBeVisible();
    await expect(page.getByText("Provider Hostname: skillicons.dev")).toBeVisible();

    // Switch to Code Pills via disclosure button
    await page.getByRole("button", { name: /Switch to Code Pills \(Network-Free\)/i }).click();
    await expect(page.getByText("External Asset Disclosure & Reliability Notice")).not.toBeVisible();
  });

  test("Shields.io Badges selection renders flat badges & disclosure notice", async ({ page }) => {
    await page.goto("/builder?template=centered");
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();

    // Select Shields.io Badges (supported on Centered template)
    const shieldsBtn = page.getByRole("button", { name: /Shields.io Badges/i });
    await expect(shieldsBtn).toBeEnabled();
    await shieldsBtn.click();

    // Verify Disclosure notice box appears
    await expect(page.getByText("Provider Hostname: img.shields.io")).toBeVisible();
  });

  test("Blocked remote asset requests maintain usable layout and valid source output", async ({ page }) => {
    // Abort third-party icon host requests to simulate offline / network block
    await page.route("**/*.{svg,png}", (route) => route.abort());
    await page.route("https://skillicons.dev/**", (route) => route.abort());
    await page.route("https://img.shields.io/**", (route) => route.abort());

    await page.goto("/builder?template=centered");

    // Populate profile name so template generates Markdown
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill("Alex Morgan");

    // Select Shields.io Badges
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();
    const shieldsBtn = page.getByRole("button", { name: /Shields.io Badges/i });
    await expect(shieldsBtn).toBeEnabled();
    await shieldsBtn.click();

    // Move to Preview & Export step
    await page.getByRole("button", { name: /Step 7: Preview/i }).click();

    // Verify app UI does not crash and Download button remains visible
    await expect(page.getByRole("button", { name: /Download README.md/i })).toBeVisible();

    // Switch to Source mode and verify valid Markdown output
    await page.getByRole("button", { name: /Markdown Source Mode/i }).click();
    const sourceOutput = page.getByLabel(/Preview Markdown Source Output/i);
    await expect(sourceOutput).toBeVisible();
    const sourceText = await sourceOutput.inputValue();
    expect(sourceText.length).toBeGreaterThan(10);
    expect(sourceText).toContain("Alex Morgan");
  });
});
