import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const slug of ["nutrilife", "dermaglow", "dr-alex-morgan"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`https://healthcare-digital-studio.pages.dev/demos/${slug}/ar/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  const info = await page.evaluate(() => ({ dir: document.documentElement.dir, lang: document.documentElement.lang, h1: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ") }));
  const book = await page.$$eval('a[href*="joy-clinic-amber"]', (els) => els.length);
  console.log(slug, JSON.stringify(info), "bookingLinks=" + book);
  await page.screenshot({ path: `/downloads/ar3-${slug}.png` });
  await page.close();
}
// switch test on one of them
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("https://healthcare-digital-studio.pages.dev/demos/nutrilife/", { waitUntil: "networkidle" });
await Promise.all([page.waitForURL("**/ar/", { timeout: 15000 }), page.click('a[lang="ar"]')]);
console.log("nutri switch ->", page.url());
await browser.close();
