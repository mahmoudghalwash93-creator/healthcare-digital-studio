import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [name, w, h] of [["demo-physio-desktop", 1440, 900], ["demo-physio-mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("https://healthcare-digital-studio.pages.dev/demos/physiocare/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log("demo shots done");
