import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("..", import.meta.url));
// The inline style stands in for JD's own CSS, which our rules must outrank.
const fixture = async (name) =>
  (await readFile(new URL(`fixtures/${name}.html`, import.meta.url), "utf8")).replaceAll(
    'data-expect="hide"',
    'data-expect="hide" style="display: block"',
  );

// Which fixture stands in for each JD host. Anything else gets the home page.
const fixtures = {
  "cart.jd.com": "cart",
  "search.jd.com": "search",
  "list.jd.com": "search",
  "item.jd.com": "item",
  "home.jd.com": "my-jd",
  "t.jd.com": "favorites",
  "order.jd.com": "orders",
};

// Loads the unpacked extension and answers every web request with a fixture,
// so tests never touch the real JD.com (which blocks automated browsers).
export async function launch(extension = root) {
  const context = await chromium.launchPersistentContext("", {
    channel: "chromium",
    args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
  });
  await context.route(/^https?:/, async (route) =>
    route.fulfill({
      contentType: "text/html; charset=utf-8",
      body: await fixture(fixtures[new URL(route.request().url()).host] ?? "home"),
    }),
  );
  return context;
}

export async function open(context, url = "https://www.jd.com/") {
  const page = await context.newPage();
  await page.goto(url);
  return page;
}

// Elements whose visibility differs from their data-expect attribute.
export const mismatches = (page) =>
  page.$$eval("[data-expect]", (elements) =>
    elements
      .filter((el) => el.checkVisibility() !== (el.dataset.expect === "show"))
      .map((el) => `${el.dataset.expect}: ${el.id || el.className} ${el.textContent.trim()}`),
  );

export const allVisible = (page) =>
  page.$$eval("[data-expect]", (elements) => elements.every((el) => el.checkVisibility()));

export async function openPopup(context) {
  const page = await context.newPage();
  await page.goto("chrome://extensions");
  const id = await page.evaluate(async () => {
    const all = await chrome.developerPrivate.getExtensionsInfo();
    return all.find((extension) => extension.name.startsWith("JD Declutter")).id;
  });
  await page.goto(`chrome-extension://${id}/popup/popup.html`);
  return page;
}
