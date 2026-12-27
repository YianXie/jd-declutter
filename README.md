# JD Declutter

A Chrome extension that strips the ads, coupons, red packets and other
distractions from the [JD.com](https://www.jd.com/) home page and
[shopping cart](https://cart.jd.com/cart_index).

**Home page.** Kept: search, categories, account, cart, orders, customer service, footer.
Removed: the product feed and all promo tiles, 摸鱼入口, 短剧, 签到, coupons and
red packets, suggested searches, brand ads, and app/plugin install prompts.

**Cart.** Kept: items, item promotions, the discount breakdown and checkout.
Removed: 猜你喜欢, red packet banners and popups, the floating 凑单 capsule and
PLUS upsells.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.

Click the toolbar icon to switch it off and on.

## How it works

`src/home.css`, `src/cart.css` and the shared `src/common.css` do all the work,
scoped to `html:not([data-jd-declutter="off"])`.
They load before the page renders, so nothing flashes. `src/toggle.js` sets that
attribute from the popup switch.

JD changes its promos constantly, so the stylesheets hide the containers they
are mounted in and, where useful and promotional items share a container, list
what to keep. To support another JD page, add a stylesheet and a
`content_scripts` entry in `manifest.json`.

## Develop

```sh
npm install
npx playwright install chromium
npm test        # real extension in Chromium, against tests/fixtures/
npm run icons   # regenerate icons/
```

Tests use local fixtures because JD blocks automated browsers. After changing
the CSS, also check the live page by hand.
