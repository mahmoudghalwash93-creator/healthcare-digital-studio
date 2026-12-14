import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("https://healthcare-digital-studio.pages.dev/", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
await page.evaluate(async () => {
  const step = Math.round(window.innerHeight * 0.7);
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise(r => setTimeout(r, 160)); }
});
await page.locator("#contact").scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
const styles = await page.evaluate(() => document.styleSheets.length);
console.log("stylesheets:", styles);
await page.locator("#contact").screenshot({ path: "/downloads/contact-desktop.png" });
await browser.close();
