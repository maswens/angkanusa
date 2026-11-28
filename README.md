# AngkaNusa — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/maswens/angkanusa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/maswens/angkanusa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the make.fun
bounty “Make the best national statistics site”. It runs in a web
browser from static files with no network request, on a desktop and
on a phone.

## What it is

- **Overview** — six key indicators for 2024 (population, GDP, GDP per
  capita, poverty, unemployment, HDI), a population trend chart, a GDP
  growth chart, the five largest provinces and the latest BPS releases,
  plus an indicator finder that filters the KPI cards as you type.
- **Population** — population 2015–2024 with a year-range selector, an
  age-structure pyramid and at-a-glance facts (median age, density,
  Java's share).
- **Economy** — GDP growth / inflation switcher chart, GDP by sector
  (donut), trade in 2024 and the biggest exports.
- **People** — poverty trend 2015–2024, schooling, health (life
  expectancy, infant mortality, stunting) and internet use.
- **Regions** — all 38 provinces in a searchable, sortable table with
  region filters and a top-10 population chart. Density is computed
  from the population and area shown.
- **Data & sources** — every source with publisher and year, method
  notes, a “how to cite” box and a CSV download of the provinces and
  the yearly series, generated in the browser.

## Figures

Real published figures, each stamped with source and year on the
page: Badan Pusat Statistik (BPS — Statistics Indonesia) 2024,
APJII 2024 and the Ministry of Health SSGI 2024. Figures are rounded
for display. See `app/data.js` and the Sources page.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, the kit's copy unchanged).

## Layout

- `app/index.html` — shell, header nav, footer
- `app/style.css` — the whole design (system fonts only)
- `app/data.js` — every figure, with source and year
- `app/charts.js` — SVG chart builders (line, bar, donut, bars, pyramid)
- `app/views.js` — hash router and the six pages
- `app/main.js` — boot: nav, menu, router
- `screenshots/` — 4 real renders of the site (see `shots.json`)

## License

MIT — see `LICENSE`.
