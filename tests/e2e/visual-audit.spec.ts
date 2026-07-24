import { test, expect } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

const OUTPUT_DIR = path.join(process.cwd(), "test-results", "visual-audit");

// Ensure screenshot output directories exist
const dirs = [
  path.join(OUTPUT_DIR, "development", "desktop"),
  path.join(OUTPUT_DIR, "development", "tablet"),
  path.join(OUTPUT_DIR, "development", "mobile"),
  path.join(OUTPUT_DIR, "development", "dark"),
  path.join(OUTPUT_DIR, "development", "errors"),
];
dirs.forEach((dir) => fs.mkdirSync(dir, { recursive: true }));

const TEST_PROFILE = {
  name: "Alex Morgan",
  headline: "Full-Stack Software Engineer",
  location: "Colombo, Sri Lanka",
  bio: "I build reliable web applications, developer tools, and open-source software with a focus on accessibility, performance, and maintainable architecture.",
  currentWork: "Building Gitora.md, a visual GitHub Profile README builder.",
  currentlyLearning: "Advanced AI, machine learning, cloud architecture, and distributed systems.",
  collaborationInterests: "Open-source developer tools, education platforms, and accessible web products.",
  askMeAbout: "TypeScript, Next.js, React, Node.js, GitHub Actions, and open-source workflows.",
  funFact: "I enjoy turning complex developer workflows into simple user experiences.",
  skills: ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "Docker"],
  tools: ["Git", "GitHub Actions", "VS Code", "Linux", "Figma", "Docker"],
  project1: {
    name: "Gitora.md",
    description: "A visual GitHub Profile README builder with professional templates, technology badges, live preview, and Markdown export.",
    repoUrl: "https://github.com/manujayagunathilaka/gitora-md",
  },
  project2: {
    name: "Developer Portfolio",
    description: "A responsive portfolio website for showcasing software projects and technical experience.",
    repoUrl: "https://github.com/manujayagunathilaka/portfolio-demo",
  },
  socials: [
    { platform: "github", label: "GitHub", url: "https://github.com/manujayagunathilaka" },
    { platform: "portfolio", label: "Portfolio", url: "https://manujaya-dev.vercel.app/" },
    { platform: "x", label: "X", url: "https://x.com/manujaya_g" },
    { platform: "email", label: "Email", url: "manujaya.tech@gmail.com" },
  ],
};

test.describe("Full Visual QA Audit — Landing Page & Templates Gallery", () => {
  test("Landing Page — 1440px Light & Dark", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "landing-light-1440.png"), fullPage: true });

    // Toggle Dark Mode if available
    const themeBtn = page.getByRole("button", { name: /Toggle theme|theme/i });
    if (await themeBtn.isVisible()) {
      await themeBtn.click();
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "dark", "landing-dark-1440.png"), fullPage: true });
    }
  });

  test("Landing Page — 390px Mobile Light & Dark", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "mobile", "landing-light-390.png"), fullPage: true });
  });

  test("Templates Gallery — 1024px Grid & 390px Mobile Stack", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.goto("/templates");
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "tablet", "templates-gallery-1024.png"), fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "mobile", "templates-gallery-390.png"), fullPage: true });
  });

  test("All 10 Template Detail Preview Pages", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });

    const templates = [
      "minimal", "modern", "centered", "professional", "open-source",
      "portfolio", "compact", "technical", "community", "creative"
    ];

    for (const t of templates) {
      await page.goto(`/templates/${t}`);
      await page.waitForSelector("#preview-rendered-panel");
      await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", `template-${t}-wide.png`), fullPage: false });
    }
  });

  test("Invalid Template Detail Route 404 Page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/templates/invalid-id");
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "errors", "404-invalid-template-1440.png") });
  });
});

test.describe("Full Visual QA Audit — Complete 7-Step Builder Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/builder");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("Step 1 through Step 7 Complete Population & Screenshots", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });

    // Step 1: Template Selection
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-1-template.png") });

    // Step 2: Fill Profile
    await page.getByRole("button", { name: /Step 2: Profile/i }).click();
    await page.getByLabel(/Full Name/i).fill(TEST_PROFILE.name);
    await page.getByLabel(/Headline/i).fill(TEST_PROFILE.headline);
    await page.getByLabel(/Location/i).fill(TEST_PROFILE.location);

    const bioInput = page.getByLabel(/Short Bio/i);
    if (await bioInput.isVisible()) await bioInput.fill(TEST_PROFILE.bio);

    const workInput = page.getByLabel(/Current Work/i);
    if (await workInput.isVisible()) await workInput.fill(TEST_PROFILE.currentWork);

    const learnInput = page.getByLabel(/Currently Learning/i);
    if (await learnInput.isVisible()) await learnInput.fill(TEST_PROFILE.currentlyLearning);

    const collabInput = page.getByLabel(/Collaboration Interests/i);
    if (await collabInput.isVisible()) await collabInput.fill(TEST_PROFILE.collaborationInterests);

    const askInput = page.getByLabel(/Ask Me About/i);
    if (await askInput.isVisible()) await askInput.fill(TEST_PROFILE.askMeAbout);

    const funInput = page.getByLabel(/Fun Fact/i);
    if (await funInput.isVisible()) await funInput.fill(TEST_PROFILE.funFact);

    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-2-profile-filled.png"), fullPage: true });

    // Step 3: Tech Stack
    await page.getByRole("button", { name: /Step 3: Tech Stack/i }).click();
    const searchInput = page.getByPlaceholder(/Search skills/i);

    for (const skill of ["typescript", "react", "next.js", "node.js", "postgresql", "docker"]) {
      await searchInput.fill(skill);
      const addBtn = page.getByRole("button", { name: new RegExp(`Add ${skill}`, "i") }).first();
      if (await addBtn.isVisible()) {
        await addBtn.click();
      }
    }

    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-3-techstack-filled.png"), fullPage: true });

    // Step 4: Projects
    await page.getByRole("button", { name: /Step 4: Projects/i }).click();
    await page.getByRole("button", { name: /Add Project/i }).click();

    const projName = page.getByLabel(/Project Name/i).first();
    await projName.fill(TEST_PROFILE.project1.name);

    const projDesc = page.getByLabel(/Description/i).first();
    await projDesc.fill(TEST_PROFILE.project1.description);

    const projRepo = page.getByLabel(/Repository URL/i).first();
    await projRepo.fill(TEST_PROFILE.project1.repoUrl);

    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-4-projects-filled.png"), fullPage: true });

    // Step 5: Social
    await page.getByRole("button", { name: /Step 5: Social/i }).click();
    const ghInput = page.getByLabel(/GitHub Username/i);
    if (await ghInput.isVisible()) await ghInput.fill("manujayagunathilaka");

    await page.getByRole("button", { name: /Add Social Link/i }).click();
    const urlInput = page.getByLabel(/URL \*/i).first();
    await urlInput.fill(TEST_PROFILE.socials[1].url);

    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-5-social-filled.png"), fullPage: true });

    // Step 6: Layout
    await page.getByRole("button", { name: /Step 6: Layout/i }).click();
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-6-layout.png"), fullPage: true });

    // Step 7: Preview & Export (Rendered & Source)
    await page.getByRole("button", { name: /Step 7: Preview/i }).click();
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-7-preview-valid.png"), fullPage: true });

    await page.getByRole("button", { name: /Markdown Source Mode/i }).click();
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "desktop", "builder-step-7-source.png"), fullPage: true });
  });

  test("Step 4 Partial Validation Error State", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.getByRole("button", { name: /Step 4: Projects/i }).click();
    await page.getByRole("button", { name: /Add Project/i }).click();
    await page.getByLabel(/Description/i).fill("Missing project name trigger error");

    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "errors", "builder-step-4-project-error.png"), fullPage: true });
  });

  test("Mobile 320px Viewport Step Navigation & Layout", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    const stepSelect = page.getByLabel(/Select Builder Step/i);
    await expect(stepSelect).toBeVisible();
    await page.screenshot({ path: path.join(OUTPUT_DIR, "development", "mobile", "builder-mobile-320.png"), fullPage: true });
  });
});
