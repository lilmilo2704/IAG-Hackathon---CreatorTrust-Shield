import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/dashboard", { waitUntil: "networkidle" });
const links = await page.locator("a").evaluateAll((items) =>
  items.map((item) => {
    const style = window.getComputedStyle(item);
    return {
      text: item.textContent?.trim(),
      className: item.getAttribute("class"),
      color: style.color,
      background: style.backgroundColor,
    };
  }),
);
console.log(JSON.stringify(links, null, 2));
await browser.close();
