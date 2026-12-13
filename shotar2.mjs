import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const slug of ["physiocare", "dentalcraft"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`https://healthcare-digital-studio.pages.dev/demos/${slug}/ar/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `/downloads/ar2-${slug}-hero.png` });
  await page.locator(`a[href*="joy-clinic-amber"]`).last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `/downloads/ar2-${slug}-end.png` });
  await page.close();
}
await browser.close();
console.log("ok");
