import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const repoRoot = path.resolve(process.cwd(), "..", "..", "..");
const outRoot = path.resolve(repoRoot, "artifacts", "ui-audit");
const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = "http://localhost:3000";
const apiBase = "http://localhost:8000/api/v1";

const routes = [
  ["/dashboard", "dashboard"],
  ["/registry", "registry"],
  ["/monitoring", "monitoring"],
  ["/analysis/finding-fake-sponsorship", "analysis-fake-sponsorship"],
  ["/incidents/finding-fake-sponsorship", "incident-fake-sponsorship"],
  ["/claims/finding-fake-sponsorship", "claim-fake-sponsorship"],
];

const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1280x720", width: 1280, height: 720 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "390x844", width: 390, height: 844 },
];

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new Error(`${url} failed with ${response.status}`);
  }
  return response.json();
}

async function prepareDemoState() {
  await postJson(`${apiBase}/demo/reset`);
  await postJson(`${apiBase}/monitoring/scan`);
  await postJson(`${apiBase}/incidents/finding-fake-sponsorship/analyse`);
}

async function run() {
  const phase = process.argv[2] ?? "before";
  const outDir = path.join(outRoot, phase);
  await fs.mkdir(outDir, { recursive: true });
  await prepareDemoState();

  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
  });

  const report = {
    phase,
    capturedAt: new Date().toISOString(),
    routes: [],
    console: [],
    pageErrors: [],
    failedRequests: [],
  };

  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) {
        report.console.push({
          viewport: viewport.name,
          type: message.type(),
          text: message.text(),
          location: message.location(),
        });
      }
    });
    page.on("pageerror", (error) => {
      report.pageErrors.push({ viewport: viewport.name, message: error.message });
    });
    page.on("requestfailed", (request) => {
      if (request.failure()?.errorText === "net::ERR_ABORTED") return;
      report.failedRequests.push({
        viewport: viewport.name,
        url: request.url(),
        method: request.method(),
        failure: request.failure()?.errorText ?? "unknown",
      });
    });

    for (const [route, name] of routes) {
      const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
      await page.screenshot({
        path: path.join(outDir, `${name}-${viewport.name}.png`),
        fullPage: true,
      });
      const title = await page.title();
      const bodyText = await page.locator("body").innerText();
      report.routes.push({
        viewport: viewport.name,
        route,
        status: response?.status() ?? null,
        title,
        textLength: bodyText.length,
      });
    }

    await context.close();
  }

  await browser.close();
  await fs.writeFile(path.join(outDir, "inspection-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    phase,
    screenshots: routes.length * viewports.length,
    consoleIssues: report.console.length,
    pageErrors: report.pageErrors.length,
    failedRequests: report.failedRequests.length,
    outDir,
  }, null, 2));
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
