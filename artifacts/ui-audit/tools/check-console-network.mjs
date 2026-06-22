import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

const apiBase = "http://localhost:8000/api/v1";
await fetch(`${apiBase}/demo/reset`, { method: "POST" });
await fetch(`${apiBase}/monitoring/scan`, { method: "POST" });

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const events = [];
page.on("console", (message) => {
  if (["error", "warning"].includes(message.type())) {
    events.push({ type: "console", text: message.text(), location: message.location() });
  }
});
page.on("response", (response) => {
  if (response.status() >= 400) {
    events.push({ type: "response", status: response.status(), url: response.url() });
  }
});
page.on("requestfailed", (request) => {
  events.push({ type: "requestfailed", url: request.url(), failure: request.failure()?.errorText });
});

await page.goto("http://localhost:3000/analysis/finding-fake-sponsorship", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
console.log(JSON.stringify(events, null, 2));
await browser.close();
