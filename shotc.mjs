import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
for (const [tag, w, h] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("https://healthcare-digital-studio.pages.dev/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise(r => setTimeout(r, 160)); }
  });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.locator("#contact").screenshot({ path: `/downloads/contact-${tag}.png` });
  if (tag === "desktop") {
    const links = await page.$$eval('#contact a', (els) => els.map((e) => e.getAttribute("href")));
    console.log("contact links:", JSON.stringify(links));
    const formCount = await page.locator("#contact form").count();
    console.log("forms in contact section:", formCount);
    const wa = page.locator('#contact a[href^="https://wa.me/"]').first();
    const [popup] = await Promise.all([page.waitForEvent("popup", { timeout: 15000 }), wa.click()]);
    await popup.waitForLoadState("domcontentloaded");
    console.log("whatsapp popup url:", popup.url().slice(0, 90));
    console.log("whatsapp popup title:", await popup.title());
    await popup.close();
  }
  await page.close();
}
await browser.close();
