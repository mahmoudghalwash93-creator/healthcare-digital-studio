import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("https://healthcare-digital-studio.pages.dev/", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
await page.evaluate(async () => {
  const step = Math.round(window.innerHeight * 0.7);
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 180));
  }
});
await page.locator("#work").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.locator("#work").screenshot({ path: "/downloads/final-work.png" });
const links = await page.$$eval('#work a[href^="/demos/"]', (els) => els.map((el) => el.getAttribute("href")));
console.log(JSON.stringify(links));
await browser.close();
