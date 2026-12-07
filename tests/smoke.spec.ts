import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.use({ reducedMotion: "reduce" });

async function open(page: Page, path = "/") {
  await page.goto(path);
  await page.locator('html[data-ready="true"]').waitFor();
}

test("home loads with the Build lens by default", async ({ page }) => {
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("functional software");
  await expect(page.getByRole("button", { name: "Build" })).toHaveAttribute("aria-pressed", "true");
});

test("cover shows the portrait with alt text and the cover CTAs work", async ({ page }) => {
  await open(page);
  await expect(page.getByRole("img", { name: /Rhey Christian Benzon/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "#work");
});

test("toggle switches to Verify and updates the URL", async ({ page }) => {
  await open(page);
  await page.getByRole("button", { name: "Verify" }).click();
  await expect(page.getByRole("button", { name: "Verify" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/lens=verify/);
});

test("?lens=verify and legacy #verify open the Verify lens", async ({ page }) => {
  for (const path of ["/?lens=verify", "/#verify"]) {
    await open(page, path);
    await expect(page.getByRole("button", { name: "Verify" })).toHaveAttribute("aria-pressed", "true");
  }
});

test("navigation links point at real sections", async ({ page }) => {
  await open(page);
  for (const id of ["about", "work", "skills", "experience", "contact"]) {
    await expect(page.locator(`nav a[href="#${id}"]`)).toBeVisible();
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
});

test("resume file exists and contact links are real", async ({ page, request }) => {
  await open(page);
  const res = await request.get("/Rhey_Christian_Benzon_CV.pdf");
  expect(res.ok()).toBeTruthy();
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  await expect(page.locator('a[href*="linkedin.com/in/"]').first()).toBeVisible();
});

test("no placeholder text or dead links ship", async ({ page }) => {
  await open(page, "/?lens=verify");
  const text = await page.locator("body").innerText();
  for (const bad of ["Add:", "fill in", "TODO", "PostGIS"]) expect(text).not.toContain(bad);
  expect(await page.locator('a[href="#"]').count()).toBe(0);
});

for (const lens of ["build", "verify"]) {
  test(`no axe violations in ${lens} lens`, async ({ page }) => {
    await open(page, `/?lens=${lens}`);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
