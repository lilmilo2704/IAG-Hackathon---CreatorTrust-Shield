import { chromium } from "playwright-core";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = "http://localhost:3000";
const apiBase = "http://localhost:8000/api/v1";

const expected = {
  "finding-authentic-official": ["AUTHENTIC", "LOW"],
  "finding-unauthorized-reupload": ["UNAUTHORIZED_REUPLOAD", "MEDIUM"],
  "finding-fake-sponsorship": ["LIKELY_DEEPFAKE", "CRITICAL"],
  "finding-suspicious-account": ["SUSPICIOUS", "MEDIUM"],
};

async function request(path, init) {
  const response = await fetch(`${apiBase}${path}`, init);
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`${path} failed ${response.status}: ${JSON.stringify(body)}`);
  }
  return body;
}

async function post(path, body) {
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function get(path) {
  return request(path);
}

async function run() {
  const result = {
    browser: {},
    scenarios: {},
    actions: {},
    content: {},
    reset: {},
  };

  await post("/demo/reset");

  const browser = await chromium.launch({ executablePath: chromePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.setDefaultTimeout(12_000);
  page.setDefaultNavigationTimeout(12_000);

  await page.goto(`${baseUrl}/analysis/finding-fake-sponsorship`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /run.*analysis/i }).click();
  await page.getByText("Likely Deepfake").waitFor();
  result.browser.outOfOrderAnalysisRecovered = (await page.locator("body").innerText()).includes("Likely Deepfake");

  await browser.close();

  await post("/demo/reset");
  const registered = await post("/creators/creator-maya-chen/content", {
    title: "Browser Verifier Original Upload",
    content_type: "VIDEO",
    original_platform: "Local upload",
    description: "Metadata-only browser verifier registration.",
    file_name: "browser-verifier.mp4",
    file_size: 123456,
    tags: ["verifier", "original"],
  });
  result.content.registered = Boolean(registered.sha256 && registered.video_fingerprint);
  result.content.countAfterUpload = (await get("/creators/creator-maya-chen/content")).length;
  const scan = await post("/monitoring/scan");
  result.scenarios.scanCount = scan.length;

  for (const [findingId, [classification, risk]] of Object.entries(expected)) {
    const incident = await post(`/incidents/${findingId}/analyse`);
    result.scenarios[findingId] = {
      classification: incident.analysis.classification,
      risk: incident.analysis.risk,
      pass: incident.analysis.classification === classification && incident.analysis.risk === risk,
    };
  }

  await post("/incidents/finding-fake-sponsorship/actions/evidence-package");
  const duplicateAction = await post("/incidents/finding-fake-sponsorship/actions/evidence-package");
  result.actions.idempotent = duplicateAction.completed_actions.length === 1;

  await post("/incidents/finding-fake-sponsorship/actions/publish-advisory");
  const completedIncident = await get("/incidents/finding-fake-sponsorship");
  result.actions.creatorReviewReady = completedIncident.status === "CREATOR_REVIEW_READY";

  await post("/demo/reset");
  const findingsAfterReset = await get("/monitoring/findings");
  const contentAfterReset = await get("/creators/creator-maya-chen/content");
  result.reset.findingsCleared = findingsAfterReset.length === 0;
  result.reset.uploadedContentCleared = contentAfterReset.length === 3;

  const passed =
    result.browser.outOfOrderAnalysisRecovered &&
    result.scenarios.scanCount === 4 &&
    Object.values(result.scenarios).filter((value) => typeof value === "object").every((value) => value.pass) &&
    result.actions.idempotent &&
    result.actions.creatorReviewReady &&
    result.content.registered &&
    result.content.countAfterUpload === 4 &&
    result.reset.findingsCleared &&
    result.reset.uploadedContentCleared;

  console.log(JSON.stringify({ passed, ...result }, null, 2));
  if (!passed) process.exitCode = 1;
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
