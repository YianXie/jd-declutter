// Renders the Chrome Web Store images in store/. The popup shown is the real one.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { launch, openPopup } from "../tests/browser.js";

const context = await launch();
const popup = await openPopup(context);
await popup.emulateMedia({ colorScheme: "light" });
await popup.waitForFunction(() => document.getElementById("enabled").checked);
await popup.addStyleTag({ content: "html { zoom: 2 } *, *::after { transition: none !important }" });
const popupImage = (await popup.locator("body").screenshot()).toString("base64");
await context.close();

const list = (title, mark, items) =>
  `<section><h2>${title}</h2>${items.map((item) => `<p><b>${mark}</b>${item}</p>`).join("")}</section>`;

const screenshot = `<style>
  body { margin: 0; height: 800px; box-sizing: border-box; padding: 72px 88px; background: #f6f6f8;
    color: #1c1d21; font: 26px/1.4 system-ui, sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 56px; }
  h1 { margin: 0 0 12px; font-size: 60px; line-height: 1.1; }
  header p { margin: 0; color: #5b5e68; }
  img { width: 440px; border-radius: 16px; background: #fff; box-shadow: 0 8px 32px #0002; }
  main { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  section { background: #fff; border-radius: 20px; padding: 32px 36px; }
  h2 { margin: 0 0 16px; font-size: 30px; }
  section p { margin: 12px 0; }
  b { display: inline-block; width: 40px; color: #e1251b; }
  section + section b { color: #14804a; }
</style>
<header>
  <div><h1>JD.com,<br>minus the clutter</h1><p>One switch. No data collected.</p></div>
  <img src="data:image/png;base64,${popupImage}">
</header>
<main>
  ${list("Hidden", "✕", ["Ads in search results", "Coupon and red packet popups", "Endless recommendation feeds", "Suggested searches", "App install prompts"])}
  ${list("Kept", "✓", ["Search and categories", "Prices, subsidies and discounts", "Delivery and warranties", "Reviews", "Checkout, completely untouched"])}
</main>`;

// The two home page shots are real captures, cropped by hand to 1280x800.
const shot = async (label, file) =>
  `<figure><figcaption>${label}</figcaption><img src="data:image/png;base64,${await readFile(
    new URL(`../store/${file}.png`, import.meta.url),
    "base64",
  )}"></figure>`;

const beforeAfter = `<style>
  body { margin: 0; height: 800px; box-sizing: border-box; padding: 88px 24px; background: #f6f6f8;
    color: #1c1d21; font: 28px/1.4 system-ui, sans-serif; text-align: center; }
  h1 { margin: 0 0 64px; font-size: 60px; line-height: 1.1; }
  main { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  figure { margin: 0; }
  figcaption { margin-bottom: 16px; font-weight: 600; }
  img { display: block; width: 100%; border-radius: 12px; box-shadow: 0 8px 32px #0003; }
</style>
<h1>JD.com, minus the clutter</h1>
<main>
  ${await shot("Before", "screenshot-home-before")}
  ${await shot("After", "screenshot-home")}
</main>`;

const tile = `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280" style="display:block">
  <rect width="440" height="280" fill="#e1251b"/>
  <g fill="#fff">
    <rect x="120" y="80" width="200" height="40" rx="20"/>
    <rect x="120" y="144" width="120" height="28" rx="14" opacity=".75"/>
    <rect x="120" y="196" width="80" height="28" rx="14" opacity=".5"/>
  </g>
</svg>`;

const browser = await chromium.launch();
for (const [name, width, height, html] of [
  ["screenshot", 1280, 800, screenshot],
  ["before-after", 1280, 800, beforeAfter],
  ["promo-tile", 440, 280, tile],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.screenshot({ path: `store/${name}.png` });
}
await browser.close();
