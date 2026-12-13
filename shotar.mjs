import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const slug of ["physiocare", "dentalcraft"]) {
  for (const [tag, w, h] of [["mobile", 390, 844], ["desktop", 1440, 900]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`https://healthcare-digital-studio.pages.dev/demos/${slug}/ar/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    if (tag === "mobile") {
      const dir = await page.evaluate(() => document.documentElement.dir);
      const lang = await page.evaluate(() => document.documentElement.lang);
      console.log(slug, "dir=" + dir, "lang=" + lang);
    }
    await page.screenshot({ path: `/downloads/ar-${slug}-${tag}.png`, fullPage: tag === "mobile" });
    await page.close();
  }
}
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("https://healthcare-digital-studio.pages.dev/demos/physiocare/", { waitUntil: "networkidle" });
await Promise.all([page.waitForURL("**/ar/", { timeout: 15000 }), page.click('a[lang="ar"]')]);
console.log("switch to ar ->", page.url());
await Promise.all([page.waitForURL("**/demos/physiocare/", { timeout: 15000 }), page.click('a[lang="en"]')]);
console.log("switch back ->", page.url());
await browser.close();
