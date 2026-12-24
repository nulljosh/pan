# Pan Money

How Pan makes money. The company plan is `REVENUE.md` in the Code root; the ledger is `GTM.md`.

## Price and rail

Free to download (ASC 6794988370), iPhone, iPad and Mac. From 2.1.0, Pan Pro is $1.99 a month or $14.99 a year after 3 free days, sold through the App Store. Apple keeps 15%. The web app stays free and has no Pro.

## What is actually sold

More than one saved graph, sliders that play by themselves, and every ready-made pattern outside Spirals. Every kind of equation, any number at once, sliders you drag, image export and one saved graph stay free. The code is ours. Anyone who had Pan before 2.1.0 keeps everything (`ProPlan.hadItBefore`).

## Who pays and why

A student or teacher who keeps a set of graphs and comes back to them.

## Cost to serve

No paid API. The math runs on the device. The only server is a stateless evaluate API on Cloudflare Pages Functions, behind an allowlist, with nothing stored. Hosting is Cloudflare's free tier.

## Where we are

- 2026-09-20: price set to $0.99.
- 2026-10-21: renamed to Pan everywhere except the store listing, which is live as Pan Graphing as of 2026-12-22.
- Revenue: no verified number (the App Store Connect key cannot read sales yet).

## Change it

Plan prices live in App Store Connect and in `ios/UITests/Pan.storekit`. Only with Joshua's yes in chat.

*ASC 6794988370. Verified 2026-12-18: free.*
