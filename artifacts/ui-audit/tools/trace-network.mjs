import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const apiBase = "http://localhost:8000/api/v1";
await fetch(`${apiBase}/demo/reset`, { method: "POST" });

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const events = [];
page.on("console", (message) => {
  if (["error", "warning"].includes(message.type())) {
    events.push({ type: "console", text: message.text(), location: message.location() });
  }
});
page.on("response", (response) => {
  if (response.status() >= 400) events.push({ type: "response", status: response.status(), url: response.url() });
});

await page.goto("http://localhost:3000/dashboard", { waitUntil: "networkidle" });
await page.goto("http://localhost:3000/registry", { waitUntil: "networkidle" });
await page.goto("http://localhost:3000/monitoring", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /run.*scan/i }).click();
await page.getByText("MayaTech reveals her guaranteed crypto strategy").waitFor();
await page.getByRole("link", { name: /analyse finding/i }).last().click();
await page.waitForURL("**/analysis/finding-fake-sponsorship");
await page.waitForTimeout(1000);

console.log(JSON.stringify(events, null, 2));
await browser.close();
