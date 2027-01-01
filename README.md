# JD Declutter

A Chrome extension that strips the ads, coupons, red packets, recommendation
feeds and other distractions from [JD.com](https://www.jd.com/).

| Before | After |
| --- | --- |
| ![JD.com home page full of banners, promo tiles and a product feed](store/screenshot-home-before.png) | ![The same page with only search, categories, a login card and the footer](store/screenshot-home.png) |

| Page | Removed | Kept |
| --- | --- | --- |
| Home | Product feed and promo tiles, 摸鱼入口, 短剧, 签到, coupons, red packets | Search, categories, account card, footer |
| Search, category lists | Results labelled 广告, the ad strip below them | All other results, filters, pages |
| Product | 看了又看, 最近感兴趣, 搭配购买 / 为你推荐, 签到领豆, 榜单, enterprise promos | Price, subsidies, 可再享, 降价通知, delivery, warranties, instalments, reviews |
| Cart | 猜你喜欢, red packet banners, 凑单 capsule, PLUS upsells, 获取AI搭配 | Items, item promotions, discount breakdown, checkout |
| 我的京东 | Product feed, 看剧 / 小说 / 游戏, 签到, PLUS card | Orders, favorites, history, wallet |
| 商品收藏 | 根据您的关注为您推荐 | Favorites |
| 我的订单, 我的足迹 | Only the shared clutter below | Everything else |

Everywhere: suggested searches, 签到领京豆, 同款搜低价, app and plugin install
prompts, and coupon popups. Checkout and payment pages are deliberately left
untouched, so nothing about a cost is ever hidden.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.

Click the toolbar icon to switch it off and on. The extension is in English and
Simplified Chinese, following the browser's language.

## How it works

One stylesheet per page in `src/`, plus the shared `src/common.css`, does all the
work, scoped to `html:not([data-jd-declutter="off"])`.
They load before the page renders, so nothing flashes. `src/toggle.js` sets that
attribute from the popup switch.

JD changes its promos constantly, so the stylesheets hide the containers they
are mounted in and, where useful and promotional items share a container, list
what to keep. To support another JD page, add a stylesheet, a `content_scripts`
entry in `manifest.json`, and a fixture in `tests/fixtures/`.

Translations are in `_locales/`.

## Develop

```sh
npm install
npx playwright install chromium
npm test        # real extension in Chromium, against tests/fixtures/
npm run icons   # regenerate icons/
npm run store-images   # regenerate the composed images in store/
npm run zip     # package artifacts/jd-declutter.zip for the Chrome Web Store
```

Tests use local fixtures because JD blocks automated browsers. After changing
the CSS, also check the live page by hand.

## Publish

Bump `version` in `manifest.json` (and `package.json`) for every upload after the
first, run `npm run zip`, and upload the result. The listing text, privacy
answers and images are in [`store/`](store/listing.md).

## Privacy

Nothing is collected. See the [privacy policy](PRIVACY.md).

## License

[MIT](LICENSE)
