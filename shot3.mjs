import { chromium } from "playwright-core";
const base = "https://healthcare-digital-studio.pages.dev";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
async function shoot(name, width, height, fullPage) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 200));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 500));
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage });
  await page.close();
}
await shoot("live-desktop-full", 1440, 900, true);
await shoot("live-mobile-full", 390, 844, true);
await shoot("live-hero-desktop", 1440, 900, false);
await shoot("live-mobile-hero", 390, 844, false);
await browser.close();
console.log("live shots done");
