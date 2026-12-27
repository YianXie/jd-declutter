# JD Declutter

A Chrome extension that strips the ads, coupons, red packets and other
distractions from the [JD.com](https://www.jd.com/) home page.

**Kept:** search, categories, account, cart, orders, customer service, footer.
**Removed:** the product feed and all promo tiles, 摸鱼入口, 短剧, 签到, coupons and
red packets, suggested searches, brand ads, and app/plugin install prompts.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.

Click the toolbar icon to switch it off and on.

## How it works

`src/home.css` does all the work, scoped to `html:not([data-jd-declutter="off"])`.
It loads before the page renders, so nothing flashes. `src/toggle.js` sets that
attribute from the popup switch.

JD changes its promos constantly, so the stylesheet hides the containers they
are mounted in and, where useful and promotional items share a container, lists
what to keep. To support another JD page, add a stylesheet and a
`content_scripts` entry in `manifest.json`.

## Develop

```sh
npm install
npx playwright install chromium
npm test        # real extension in Chromium, against tests/fixtures/home.html
npm run icons   # regenerate icons/
```

Tests use a local fixture because JD blocks automated browsers. After changing
the CSS, also check the live page by hand.
