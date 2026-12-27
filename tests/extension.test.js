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
  assert.equal(manifest.content_scripts[0].run_at, "document_start");
});

test("runs on home page URLs only", async () => {
  for (const url of ["https://www.jd.com/?cu=true", "https://www.jd.com/index.html"])
    assert.deepEqual(await mismatches(await open(context, url)), [], url);
  for (const url of ["https://www.jd.com/other", "https://item.jd.com/1.html", "https://cart.jd.com/"])
    assert.ok(await allVisible(await open(context, url)), url);
});

test("keeps the page scrollable and the top bar readable", async () => {
  const page = await open(context);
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

  await popup.reload();
  assert.equal(await checkbox.isChecked(), false);
  await checkbox.click();
  await settles(false);
  assert.deepEqual(await mismatches(page), []);
});
