import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("https://healthcare-digital-studio.pages.dev/demos/physiocare/", { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: "/downloads/physio-mobile-book-hero.png" });
const hrefs = await page.$$eval('a', (els) => els.filter((e) => e.textContent.includes("Book an assessment")).map((e) => ({ href: e.getAttribute("href"), target: e.getAttribute("target") })));
console.log(JSON.stringify(hrefs, null, 1));
await page.locator("#book").scrollIntoViewIfNeeded();
await page.waitForTimeout(700);
await page.locator("#book").screenshot({ path: "/downloads/physio-mobile-book-end.png" });
// verify the new tab opens the booking page
const [popup] = await Promise.all([
  page.waitForEvent("popup", { timeout: 15000 }),
  page.locator("#book a", { hasText: "Book an assessment" }).first().click(),
]);
await popup.waitForLoadState("domcontentloaded");
console.log("popup url:", popup.url());
await popup.close();
await browser.close();
