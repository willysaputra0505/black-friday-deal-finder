[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/willysaputra0505/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/willysaputra0505/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Deal Beacon — Black Friday Deal Finder

A static deal-finder site for Black Friday and Cyber Monday 2026, built for
the [make.fun `black-friday-deal-finder-01` bounty](https://make.fun/bounty/black-friday-deal-finder-01).

## What it is

40 real deals across 7 categories (Tech, TV & Audio, Gaming, Home & Kitchen,
Beauty, Toys, Smart Home) from 4 stores (Amazon, Best Buy, Walmart, Target).
Every deal shows the product, store, sale price, usual price, discount,
amount saved, a link to the product at the store, when the price was checked
(28 Nov 2026) and where it was read — plus an honest verdict: **New low**,
**Strong deal** or **Routine sale**, with the evidence for it.

Search, filters (category, store, minimum discount, new-lows-only) and sorting
(best discount, biggest saving, price) all work in the page, with no network
requests: every file the site loads lives under `app/`.

## How the deals were checked

Prices were read on 28 Nov 2026 from The Shortcut's Black Friday deals page
(prices checked Fri 27 Nov 2026) and Popular Science's Amazon Black Friday
deals roundup (updated 24 Nov 2026), both of which name the store for each
price. Store links go to the product page at that store. Prices in USD; they
can move or sell out, so the site tells shoppers to confirm at the store.

## Layout

- `app/index.html` — page structure
- `app/styles.css` — all styling (system fonts, no images, no webfonts)
- `app/deals.js` — the 40 checked deals (data only)
- `app/render.js` — builds a deal card; formats money and discounts
- `app/app.js` — search, filters, sorting, counts
- `screenshots/` — 4 real renders of the site (desktop cover, 50%+ filter,
  search, phone)
- `main.ts` — copies `app/` + `screenshots/` to `/output` and writes
  `dossier.json` via `vendor/makefun-frontend.ts`

## Run it

```sh
node --experimental-strip-types main.ts   # or: MAKEFUN_OUTPUT_DIR=out node main.ts
```

Or serve `app/` with any static server and open `index.html`.

## License

MIT — see `LICENSE`.
