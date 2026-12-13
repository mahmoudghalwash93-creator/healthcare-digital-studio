import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const targets = [["demo-nutri-desktop", 1440, 900, "/demos/nutrilife/"], ["demo-nutri-mobile", 390, 844, "/demos/nutrilife/"]];
for (const [name, w, h, path] of targets) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("https://healthcare-digital-studio.pages.dev" + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log("shots done");
