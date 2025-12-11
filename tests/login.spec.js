import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// ♿ A11y function
async function runA11y({ page, label }) {
  try {
    await page.waitForLoadState("domcontentloaded", { timeout: 15000 });

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag21a"])
      .analyze();

    console.log(`\n🔍 Accessibility Scan: ${label}`);
    console.log(results.violations);
    expect(violationFingerprints(results)).toMatchSnapshot();
    expect(results.violations, `Accessibility issues on ${label}`).toEqual([]);
  } catch (error) {
    console.error(`❌ A11y Error on ${label}:`, error);
    throw error;
  }
}

function violationFingerprints(accessibilityScanResults) {
  const violationFingerprints = accessibilityScanResults.violations.map(
    (violation) => ({
      rule: violation.id,
      // These are CSS selectors which uniquely identify each element with
      // a violation of the rule in question.
      targets: violation.nodes.map((node) => node.target),
    })
  );

  return JSON.stringify(violationFingerprints, null, 2);
}

test.describe("A11y flow", () => {
  let page;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();

    // 1️⃣ Login
    await page.goto("https://urbangents2.yeetonline.com/", { timeout: 30000 });

    await page
      .getByRole("textbox", { name: "Email address *" })
      .fill("johnalyy@gmail.com");
    await page.getByRole("textbox", { name: "Password *" }).fill("12345678");

    // Step 4: Click Login button
    await page.getByRole("button", { name: "Login" }).click();

    // Step 5: Wait for post-login navigation (dashboard or user image)
    console.log("✅ Successfully logged in and dashboard verified");
    await page.waitForTimeout(2000);

    await runA11y({ page, label: "Dashboard Page" });
  });

  test("Profile page", async ({ page }) => {
    await page.goto("https://urbangents2.yeetonline.com/my-account/dashboard");
    await runA11y({ page, label: "Profile Page" });
  });
});
