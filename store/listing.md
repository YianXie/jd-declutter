# Chrome Web Store listing

Copy these into the [developer dashboard](https://chrome.google.com/webstore/devconsole).

## Store listing

**Name and summary:** taken from `_locales/` in the uploaded zip.

**Description:** switch the dashboard's language menu to paste each version.

English:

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

Chinese (Simplified):

> JD Declutter 隐藏京东网页上的广告、优惠券、红包、推荐信息流等干扰内容，让你安心搜索、比较和购买。
>
> 隐藏的内容
> • 首页：无限商品信息流、促销版块、短剧、签到奖励、优惠券和红包
> • 搜索和分类列表：京东标注为“广告”的商品
> • 商品页：看了又看、搭配购买推荐和榜单标签
> • 购物车：猜你喜欢、红包横幅和 PLUS 会员推销
> • 我的京东和商品收藏：商品信息流、娱乐内容和推荐
> • 以上页面通用：推荐搜索词、应用安装提示和优惠券弹窗
>
> 保留的内容
> 搜索、分类、价格、补贴、商品促销、优惠明细、配送、保修和评价。结算和支付页面完全不受影响。
>
> 点击工具栏图标即可随时关闭或开启。无需账号，不跟踪，不收集任何数据。
>
> JD Declutter 是独立的开源项目，与京东没有关联，也未获得京东的认可或赞助。

**Category:** Shopping

**Default language:** English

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
