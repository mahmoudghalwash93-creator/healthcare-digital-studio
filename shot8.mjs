import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [name, w, h] of [["demo-morgan-desktop", 1440, 900], ["demo-morgan-mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("https://healthcare-digital-studio.pages.dev/demos/dr-alex-morgan/", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `/downloads/${name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log("ok");
