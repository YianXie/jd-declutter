import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { allVisible, launch, mismatches, open, openPopup } from "./browser.js";

let context;
before(async () => (context = await launch()));
after(() => context.close());

test("hides distractions and keeps everything useful", async () => {
  assert.deepEqual(await mismatches(await open(context)), []);
});

test("relabels the login button without the coupon pitch", async () => {
  const page = await open(context);
  const label = await page.$eval(".no-login-umc-btn", (el) => {
    const { content, fontSize } = getComputedStyle(el, "::after");
    return { content, fontSize };
  });
  assert.deepEqual(label, { content: '"登录"', fontSize: "16px" });
});

test("loads before the page renders, so nothing flashes", async () => {
  const manifest = JSON.parse(await readFile(new URL("../manifest.json", import.meta.url)));
  for (const script of manifest.content_scripts) assert.equal(script.run_at, "document_start");
});

// Every URL form should be cleaned up: Chrome matches the query string too.
const covered = {
  home: ["https://www.jd.com/?cu=true", "https://www.jd.com/index.html?a=1"],
  cart: ["cart_index", "cart_index?a=1", "", "?a=1", "cart.action?a=1"].map((p) => `https://cart.jd.com/${p}`),
  search: [
    "https://search.jd.com/Search?keyword=a",
    "https://search.jd.com/search?keyword=a&page=3",
    "https://list.jd.com/list.html?cat=1,2,3",
  ],
  product: ["https://item.jd.com/1.html", "https://item.jd.com/1.html?a=1#comment"],
  "my JD": ["", "?a=1", "index.html", "index.html?a=1", "history?a=1"].map((p) => `https://home.jd.com/${p}`),
  favorites: ["https://t.jd.com/home/follow", "https://t.jd.com/home/follow?page=2"],
  orders: ["", "?s=4096&page=2"].map((q) => `https://order.jd.com/center/list.action${q}`),
};
for (const [name, urls] of Object.entries(covered))
  test(`${name}: hides promos and keeps the rest`, async () => {
    for (const url of urls) assert.deepEqual(await mismatches(await open(context, url)), [], url);
  });

test("leaves other JD pages alone, checkout included", async () => {
  for (const url of [
    "https://www.jd.com/other",
    "https://cart.jd.com/other",
    "https://trade.jd.com/shopping/order/getOrderInfo.action",
    "https://item.jd.com/other",
    "https://home.jd.com/other",
    "https://search.jd.com/other",
    "https://list.jd.com/other",
    "https://t.jd.com/other",
    "https://order.jd.com/other",
  ])
    assert.ok(await allVisible(await open(context, url)), url);
});

test("a hidden popup never leaves a page unscrollable, but other dialogs keep their lock", async () => {
  const page = await open(context, "https://item.jd.com/1.html");
  const overflow = () => page.$eval("body", (el) => getComputedStyle(el).overflowY);
  await page.$eval("body", (el) => (el.style.overflow = "hidden"));
  assert.equal(await overflow(), "hidden");
  for (const attribute of [
    'id="umc-checkin-modal-wrap"',
    'class="umc-equity"',
    'class="coupon-package-modal"',
    'class="coupon-package-modal-simple-new"',
    'class="jd_pc_dou_popup_mask"',
    'class="pc-component-pcc-promotional-popup"',
  ]) {
    await page.$eval(
      "body",
      (el, attribute) => el.insertAdjacentHTML("beforeend", `<div ${attribute}>红包</div>`),
      attribute,
    );
    assert.equal(await page.$eval("body > :last-child", (el) => el.checkVisibility()), false, attribute);
    assert.equal(await overflow(), "visible", attribute);
    await page.$eval("body > :last-child", (el) => el.remove());
  }
});

test("cart: unlocks scrolling only for the popup it hides", async () => {
  const page = await open(context, "https://cart.jd.com/cart_index");
  const overflow = () => page.$eval("body", (el) => getComputedStyle(el).overflowY);
  assert.equal(await overflow(), "visible");
  await page.$eval("[class*=_promotionalPopupWrapper_]", (el) => el.remove());
  assert.equal(await overflow(), "hidden");
});

test("keeps the page scrollable and the top bar readable", async () => {
  const page = await open(context);
  // Without the known popups, only the home page's own unlock is left.
  await page.$$eval("body > [data-expect=hide]", (elements) => elements.forEach((el) => el.remove()));
  assert.equal(await page.$eval("body", (el) => getComputedStyle(el).overflowY), "visible");
  await page.addStyleTag({
    content: ".jdmcc-topbar.jdmcc-topbar-white-font .dt a:hover { color: #fff !important }",
  });
  await page.hover("#my-cart a");
  assert.equal(
    await page.$eval("#my-cart a", (el) => getComputedStyle(el).color),
    "rgb(80, 82, 89)",
  );
});

test("popup switch applies to open tabs at once and survives reloads", async () => {
  const page = await open(context);
  const popup = await openPopup(context);
  const checkbox = popup.locator("#enabled");
  const settles = (off) =>
    page.waitForFunction(
      (off) => (document.documentElement.dataset.jdDeclutter === "off") === off,
      off,
      { timeout: 5000 },
    );

  await popup.waitForFunction(() => document.getElementById("enabled").checked);
  await checkbox.click();
  await settles(true);
  assert.ok(await allVisible(page));

  await page.reload();
  await settles(true);
  assert.ok(await allVisible(page));

  for (const [url] of Object.values(covered)) {
    const other = await open(context, url);
    await other.waitForFunction(() => document.documentElement.dataset.jdDeclutter === "off");
    assert.ok(await allVisible(other), url);
  }

  await popup.reload();
  assert.equal(await checkbox.isChecked(), false);
  await checkbox.click();
  await settles(false);
  assert.deepEqual(await mismatches(page), []);
});
