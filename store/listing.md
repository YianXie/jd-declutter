# Chrome Web Store listing

Copy these into the [developer dashboard](https://chrome.google.com/webstore/devconsole).

## Store listing

**Name and summary:** taken from `manifest.json`.

**Description:**

> JD Declutter removes ads, coupons, red packets, recommendation feeds and other distractions from JD.com, so you can search, compare and buy in peace.
>
> What it hides
> • Home: the endless product feed, promo tiles, short dramas, sign-in rewards, coupons and red packets
> • Search and category lists: results JD labels as ads (广告)
> • Product pages: "also viewed" feeds, suggested bundles and ranking badges
> • Cart: recommendations, red packet banners and PLUS upsells
> • My JD and favorites: product feeds, entertainment and recommendations
> • Shared across these pages: suggested searches, app install prompts and coupon popups
>
> What it keeps
> Search, categories, prices, subsidies, item promotions, discount breakdowns, delivery, warranties and reviews. Checkout and payment pages are never touched.
>
> Click the toolbar icon to switch it off or on at any time. No account, no tracking, no data collection.
>
> JD Declutter is an independent open source project. It is not affiliated with, endorsed by or sponsored by JD.com.

**Category:** Shopping

**Language:** English

**Images:** `icons/128.png` (store icon), `store/promo-tile.png`
(440×280), and these 1280×800 screenshots in order: `store/before-after.png`,
`store/screenshot-home.png`, `store/screenshot.png`

**Homepage URL:** https://github.com/YianXie/jd-declutter

**Support URL:** https://github.com/YianXie/jd-declutter/issues

## Privacy

**Single purpose:**

> Hides ads, coupons, recommendations and other promotional distractions on JD.com pages.

**`storage` justification:**

> Saves one setting: whether decluttering is switched on or off.

**Host permission justification** (if asked; the content scripts match JD.com pages):

> The extension works by applying stylesheets to specific JD.com pages to hide promotional elements. A small script on the same pages turns those stylesheets off or on when the user uses the switch. It runs on no other sites and does not read or send page content.

**Remote code** (if asked): No, I am not using remote code.

**Data usage:** tick none of the data types, then read and tick the certifications.

**Privacy policy URL:** https://github.com/YianXie/jd-declutter/blob/main/PRIVACY.md
