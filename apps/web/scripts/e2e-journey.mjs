// End-to-end smoke driver for the CreatorTrust Shield demo.
// Drives the full journey (Register -> Fingerprint -> Monitor -> Review ->
// Report -> Complete) twice on desktop and once on mobile, captures
// screenshots, and fails if any console/page error occurs.
//
// Usage (with both dev server running on :3000):
//   node scripts/e2e-journey.mjs [outputDir]
//
// Requires the `playwright` dev dependency and Chromium:
//   npx playwright install chromium

import { chromium } from "playwright";
import fs from "node:fs";

const OUT = process.argv[2] || "e2e-screens";
const BASE = process.env.E2E_BASE_URL || "http://localhost:3000/";
fs.mkdirSync(OUT, { recursive: true });

const consoleErrors = [];
const pageErrors = [];

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
}

async function clickText(page, text, opts = {}) {
  const el = page.getByRole("button", { name: text, exact: false }).first();
  await el.waitFor({ state: "visible", timeout: 15000 });
  if (opts.waitEnabled) {
    await page.waitForFunction(
      (t) => {
        const b = [...document.querySelectorAll("button")].find((x) =>
          x.textContent.includes(t),
        );
        return b && !b.disabled;
      },
      text,
      { timeout: 15000 },
    );
  }
  await el.click();
}

async function runJourney(page, label, width) {
  console.log(`\n=== Journey: ${label} (${width}px) ===`);
  await page.setViewportSize({ width, height: 900 });
  await page.goto(BASE, { waitUntil: "networkidle" });

  await page.getByText("Editorial Cyber Observatory").first().waitFor({ timeout: 15000 });
  if (width >= 1000) await shot(page, `${label}-01-overview`);
  await clickText(page, "Start Demo");

  await page.getByText("Register your original content").waitFor({ timeout: 15000 });
  await clickText(page, "Fill Demo Data");
  await page.waitForTimeout(300);
  await shot(page, `${label}-02-register`);
  await clickText(page, "Register and Protect Content");

  await page.getByText("Generating trusted fingerprints").waitFor({ timeout: 15000 });
  await page.waitForTimeout(5200);
  await shot(page, `${label}-03-fingerprint`);
  await clickText(page, "Start Platform Monitoring", { waitEnabled: true });

  await page.getByText("Scanning public platforms").waitFor({ timeout: 15000 });
  await page.waitForTimeout(2500);
  await shot(page, `${label}-04-monitoring-radar`);
  await page.getByText("Suspicious content detected").waitFor({ timeout: 15000 });
  await page.waitForTimeout(900);
  await shot(page, `${label}-05-findings`);
  await clickText(page, "Open Critical Finding");

  await page.getByText("Threat review").waitFor({ timeout: 15000 });
  await page.waitForTimeout(800);
  await shot(page, `${label}-06-review`);
  await clickText(page, "Report as Incident");

  await page.getByText("Report the incident").waitFor({ timeout: 15000 });
  await page.waitForTimeout(400);
  await shot(page, `${label}-07-report-form`);
  await clickText(page, "Submit Incident Report");

  await page.getByText("Incident Report Created").waitFor({ timeout: 15000 });
  await page.waitForTimeout(400);
  await shot(page, `${label}-08-complete`);
  console.log(`  ${label} OK`);
}

const browser = await chromium.launch();
const page = await browser.newPage();
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
page.on("pageerror", (e) => pageErrors.push(e.message));

await runJourney(page, "desktop-run1", 1440);
await runJourney(page, "desktop-run2", 1440);
await runJourney(page, "mobile", 390);

await browser.close();

console.log(`\nConsole errors: ${consoleErrors.length}`);
consoleErrors.forEach((e) => console.log("  CONSOLE:", e));
console.log(`Page errors: ${pageErrors.length}`);
pageErrors.forEach((e) => console.log("  PAGEERR:", e));

if (consoleErrors.length || pageErrors.length) {
  process.exitCode = 1;
} else {
  console.log("\nAll journeys passed with no errors.");
}
