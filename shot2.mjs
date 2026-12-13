import { chromium } from "playwright-core";
const base = "http://127.0.0.1:4321";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });

async function run(prefix, width, height, selectors) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 500));
  });
  for (const [name, sel] of selectors) {
    await page.locator(sel).screenshot({ path: `/downloads/${prefix}-${name}.png` });
  }
  await page.close();
}

await run("d", 1440, 900, [["work", "#work"], ["contact", "#contact"], ["pricing", "#pricing"]]);
await run("m", 390, 844, [["work", "#work"], ["contact", "#contact"]]);
await browser.close();
console.log("done");
