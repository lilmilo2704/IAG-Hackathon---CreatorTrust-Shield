import { chromium } from "playwright-core";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const baseUrl = "http://localhost:3000";
const apiBase = "http://localhost:8000/api/v1";

async function post(path, body) {
  const response = await fetch(`${apiBase}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new Error(`${path} failed ${response.status}`);
  return response.json();
}

async function run() {
  await post("/demo/reset");
  const browser = await chromium.launch({ executablePath: chromePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const events = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) events.push({ type: "console", text: message.text() });
  });
  page.on("requestfailed", (request) => events.push({ type: "requestfailed", url: request.url(), failure: request.failure()?.errorText }));

  async function step(name, fn) {
    console.log(`STEP ${name}`);
    await fn();
    events.push({ type: "step", name, url: page.url(), body: (await page.locator("body").innerText()).slice(0, 600) });
  }

  await step("dashboard", () => page.goto(`${baseUrl}/dashboard`, { waitUntil: "networkidle" }));
  await step("registry", () => page.goto(`${baseUrl}/registry`, { waitUntil: "networkidle" }));
  await step("register content", async () => {
    await page.getByPlaceholder(/privacy settings/i).fill("Trace Journey Original");
    await page.getByRole("button", { name: /register content/i }).click();
    await page.getByText(/registered with simulated SHA-256/i).waitFor({ timeout: 5000 });
  });
  await step("monitoring", () => page.goto(`${baseUrl}/monitoring`, { waitUntil: "networkidle" }));
  await step("run scan", async () => {
    await page.getByRole("button", { name: /run.*scan/i }).click();
    await page.getByText("MayaTech reveals her guaranteed crypto strategy").waitFor({ timeout: 8000 });
  });
  await step("open critical finding", async () => {
    await page.getByRole("link", { name: /analyse finding/i }).last().click();
    await page.waitForURL("**/analysis/finding-fake-sponsorship");
  });
  await step("run analysis", async () => {
    await page.getByRole("button", { name: /run.*analysis/i }).click({ timeout: 5000 });
    await page.getByText("Likely Deepfake").waitFor({ timeout: 10000 });
  });
  await step("incident", async () => {
    await page.getByRole("link", { name: /open incident response/i }).click();
    await page.waitForURL("**/incidents/finding-fake-sponsorship");
  });
  await step("action", async () => {
    await page.getByRole("button", { name: /generate evidence package/i }).click();
    await page.getByText(/Evidence package generated/i).waitFor({ timeout: 5000 });
  });
  await step("creator advisory", async () => {
    await page.getByRole("button", { name: /prepare creator advisory/i }).click();
    await page.getByText(/Creator advisory prepared/i).waitFor({ timeout: 5000 });
  });

  console.log(JSON.stringify(events, null, 2));
  await browser.close();
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
