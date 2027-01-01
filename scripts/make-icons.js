// Renders icons/*.png: a page with its clutter swept down to a few clean lines.
import { chromium } from "playwright";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="100%" height="100%">
  <rect width="16" height="16" rx="3.5" fill="#e1251b"/>
  <rect x="3" y="4" width="10" height="2" rx="1" fill="#fff"/>
  <rect x="3" y="7.5" width="6" height="1.5" rx=".75" fill="#fff" opacity=".75"/>
  <rect x="3" y="10.5" width="4" height="1.5" rx=".75" fill="#fff" opacity=".5"/>
</svg>`;

const browser = await chromium.launch();
for (const size of [16, 32, 48, 128]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  // The Chrome Web Store wants 96px artwork inside the 128px icon.
  const padding = size === 128 ? 16 : 0;
  await page.setContent(
    `<style>body{margin:${padding}px}svg{display:block}</style><div style="height:${size - 2 * padding}px">${svg}</div>`,
  );
  await page.screenshot({ path: `icons/${size}.png`, omitBackground: true });
}
await browser.close();
