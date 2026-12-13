import { chromium } from "playwright-core";
const BOOK = "https://joy-clinic-amber.vercel.app/patient?clinic=demo-clinic&doctor=890818be-802a-42ea-a7d1-10de18df9928";
const demos = ["nutrilife", "dermaglow", "dentalcraft", "dr-alex-morgan"];
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });

for (const slug of demos) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`https://healthcare-digital-studio.pages.dev/demos/${slug}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const total = await page.$$eval(`a[href="${BOOK}"]`, (els) => els.length);
  const results = [];
  for (let i = 0; i < total; i++) {
    const link = page.locator(`a[href="${BOOK}"]`).nth(i);
    await link.scrollIntoViewIfNeeded();
    const [popup] = await Promise.all([
      page.waitForEvent("popup", { timeout: 15000 }),
      link.click(),
    ]);
    await popup.waitForLoadState("domcontentloaded");
    results.push(popup.url() === BOOK ? "ok" : "WRONG:" + popup.url());
    await popup.close();
  }
  const label = await page.locator(`a[href="${BOOK}"]`).first().innerText();
  console.log(`${slug}: ${total} booking links, first label "${label.replace(/\n/g, " ")}", clicks ${JSON.stringify(results)}`);
  const last = page.locator(`a[href="${BOOK}"]`).last();
  await last.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `/downloads/verify-${slug}-mobile.png` });
  await page.close();
}
await browser.close();
