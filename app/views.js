// AngkaNusa — pages and routing.
//
// The site is one page with hash routes: #/ (overview), #/population,
// #/economy, #/people, #/regions and #/sources. Every nav link is a
// real link to one of those routes, and every control on a page — the
// year range, the metric switcher, the province search and sort, the
// region chips, the indicator finder and the CSV download — re-renders
// or filters real data. Nothing is a placeholder.

import {
  HEADLINES, POPULATION_SERIES, GDP_GROWTH_SERIES, INFLATION_SERIES,
  POVERTY_SERIES, SECTORS, TRADE, AGE_GROUPS, PEOPLE, PROVINCES,
  REGIONS, RELEASES, SOURCES, densityOf, shareOf, formatNumber, formatInt,
} from './data.js';
import { lineChart, barChart, donutChart, hbarChart, pyramidChart } from './charts.js';

const app = document.getElementById('app');

const NAV = [
  { href: '#/', label: 'Overview' },
  { href: '#/population', label: 'Population' },
  { href: '#/economy', label: 'Economy' },
  { href: '#/people', label: 'People' },
  { href: '#/regions', label: 'Regions' },
  { href: '#/sources', label: 'Data & sources' },
];

const ROUTES = {
  '/': renderOverview,
  '/population': renderPopulation,
  '/economy': renderEconomy,
  '/people': renderPeople,
  '/regions': renderRegions,
  '/sources': renderSources,
};

// ---- Shared pieces ------------------------------------------------------
function sourceTag(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p>`;
}

function kpiCard(h) {
  return `<a class="kpi" href="${h.href}">`
    + `<span class="kpi-label">${h.label}</span>`
    + `<span class="kpi-value">${h.display}</span>`
    + `<span class="kpi-unit">${h.unit}</span>`
    + `<span class="kpi-change">${h.change}</span>`
    + `<span class="kpi-note">${h.note} · ${h.source}</span></a>`;
}

function statRow(label, value, source) {
  return `<div class="stat-row"><span>${label}</span><strong>${value}</strong><em>${source}</em></div>`;
}

// ---- Overview -----------------------------------------------------------
function renderOverview() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  const topRows = topProvinces.map((p) => (
    `<tr><td>${p.name}</td><td class="num">${formatNumber(p.pop)}m</td>`
    + `<td class="num">${shareOf(p).toFixed(1)}%</td><td>${p.capital}</td></tr>`
  )).join('');

  const releases = RELEASES.map((r) => (
    `<li><time>${r.date}</time><span>${r.title}</span><em>${r.source}</em></li>`
  )).join('');

  app.innerHTML = `
    <section class="hero">
      <p class="kicker">Indonesia · National statistics · Updated November 2026</p>
      <h1>Indonesia in numbers.</h1>
      <p class="lede">One place to look up the country's people, economy and
      regions — every figure with its source and year, every chart drawn
      from the published data. No account, no tracking, no network
      needed: the whole site runs from its own files.</p>
      <p class="hero-links">
        <a class="btn" href="#/population">Explore the population →</a>
        <a class="btn ghost" href="#/regions">Browse 38 provinces →</a>
      </p>
      <label class="finder">Find an indicator
        <input id="finder" type="search" placeholder="Try “poverty”, “GDP”, “unemployment”…" autocomplete="off">
      </label>
      <p class="finder-hint" id="finder-count"></p>
    </section>

    <section aria-label="Key indicators">
      <div class="section-head"><h2>Key indicators, 2024</h2>
      <a href="#/sources">Where the numbers come from →</a></div>
      <div class="kpi-grid" id="kpi-grid">${HEADLINES.map(kpiCard).join('')}</div>
    </section>

    <section class="two-col">
      <article class="card">
        <h2>Population keeps growing — more slowly</h2>
        <p class="card-sub">Mid-year population, millions · BPS</p>
        ${lineChart(POPULATION_SERIES, { unit: 'm', decimals: 1 })}
        ${sourceTag('BPS population projection 2024; 2020 is the census count.')}
      </article>
      <article class="card">
        <h2>Growth held above 5%</h2>
        <p class="card-sub">Real GDP growth, % year on year · BPS</p>
        ${barChart(GDP_GROWTH_SERIES, { unit: '%', decimals: 2 })}
        ${sourceTag('BPS national accounts, 2024. The 2020 bar is the pandemic contraction.')}
      </article>
    </section>

    <section class="two-col">
      <article class="card">
        <h2>Largest provinces</h2>
        <p class="card-sub">Share of the national population · BPS, 2024</p>
        <table class="table">
          <thead><tr><th>Province</th><th class="num">Population</th><th class="num">Share</th><th>Capital</th></tr></thead>
          <tbody>${topRows}</tbody>
        </table>
        <p><a href="#/regions">See all 38 provinces →</a></p>
      </article>
      <article class="card">
        <h2>Latest releases</h2>
        <p class="card-sub">What BPS published most recently</p>
        <ul class="releases">${releases}</ul>
        <p><a href="#/sources">Full source list →</a></p>
      </article>
    </section>`;

  const finder = document.getElementById('finder');
  const grid = document.getElementById('kpi-grid');
  const count = document.getElementById('finder-count');
  finder.addEventListener('input', () => {
    const q = finder.value.trim().toLowerCase();
    const hits = HEADLINES.filter((h) => (
      `${h.label} ${h.display} ${h.note} ${h.change} ${h.source}`.toLowerCase().includes(q)
    ));
    grid.innerHTML = hits.length
      ? hits.map(kpiCard).join('')
      : '<p class="empty">No indicator matches that search. Try “poverty”, “GDP” or “population”.</p>';
    count.textContent = q
      ? `${hits.length} of ${HEADLINES.length} indicators match “${finder.value.trim()}”.`
      : '';
  });
}

// ---- Population ---------------------------------------------------------
let popRange = 'all';

function renderPopulation() {
  const ranges = {
    all: { label: '2015–2024', rows: POPULATION_SERIES },
    recent: { label: '2020–2024', rows: POPULATION_SERIES.filter((p) => p.year >= 2020) },
    decade: { label: '2015–2019', rows: POPULATION_SERIES.filter((p) => p.year <= 2019) },
  };
  const rows = ranges[popRange].rows;
  const growth = ((281.6 - 270.2) / 270.2 * 100 / 4).toFixed(2);

  app.innerHTML = `
    ${pageHead('Population', '281.6 million people', 'Indonesia is the world’s fourth most populous country. '
      + 'Growth has slowed to about 1% a year, the median age is 30.5, and more than half the population '
      + 'lives on Java — an island with 7% of the land.')}
    <section class="card">
      <div class="card-head">
        <h2>Population, ${ranges[popRange].label}</h2>
        <label class="select-label">Show
          <select id="pop-range">
            <option value="all"${popRange === 'all' ? ' selected' : ''}>2015–2024</option>
            <option value="recent"${popRange === 'recent' ? ' selected' : ''}>2020–2024</option>
            <option value="decade"${popRange === 'decade' ? ' selected' : ''}>2015–2019</option>
          </select>
        </label>
      </div>
      <p class="card-sub">Mid-year population, millions · BPS</p>
      ${lineChart(rows, { unit: 'm', decimals: 1 })}
      ${sourceTag('BPS population projection 2024; 2020 is the census count.')}
    </section>

    <section class="two-col">
      <article class="card">
        <h2>Age structure</h2>
        <p class="card-sub">Share of the population by five-year band · BPS, 2024</p>
        ${pyramidChart(AGE_GROUPS)}
        <p>Two in three Indonesians are of working age (15–64). The bulge at
        10–24 is the demographic dividend: a large young workforce, if it
        finds productive work.</p>
        ${sourceTag('BPS population projection, 2024.')}
      </article>
      <article class="card">
        <h2>At a glance</h2>
        ${statRow('Population, 2024', '281.6 million', 'BPS')}
        ${statRow('Growth, 2023–2024', '1.09% a year', 'BPS')}
        ${statRow('Growth, 2020–2024 (avg.)', `${growth}% a year`, 'BPS, computed')}
        ${statRow('Median age', '30.5 years', 'BPS, 2024')}
        ${statRow('Density', '147 people per km²', 'BPS, 2024')}
        ${statRow('Java’s share of people', '55.9%', 'BPS, 2024')}
        ${statRow('Jakarta’s density', '16,084 people per km²', 'BPS, 2024')}
        ${statRow('Islands', '17,508', 'BPS')}
        <p class="card-sub">Density is population divided by land area, so the
        table on the <a href="#/regions">Regions</a> page always agrees with it.</p>
      </article>
    </section>`;

  document.getElementById('pop-range').addEventListener('change', (event) => {
    popRange = event.target.value;
    renderPopulation();
  });
}

// ---- Economy ------------------------------------------------------------
let econMetric = 'gdp';

function renderEconomy() {
  const metrics = {
    gdp: { title: 'Real GDP growth', series: GDP_GROWTH_SERIES, unit: '%', chart: barChart, decimals: 2, note: 'Real GDP growth, % year on year · BPS national accounts' },
    inflation: { title: 'Inflation', series: INFLATION_SERIES, unit: '%', chart: barChart, decimals: 2, note: 'Consumer-price inflation in December, % year on year · BPS' },
  };
  const m = metrics[econMetric];

  app.innerHTML = `
    ${pageHead('Economy', 'A Rp 22,139 trillion economy', 'Indonesia is Southeast Asia’s largest economy and the '
      + 'world’s 16th largest by nominal GDP. Growth has run at about 5% a year since the pandemic, '
      + 'inflation is low, and the country has run a goods-trade surplus every year since 2020.')}
    <section class="card">
      <div class="card-head">
        <h2>${m.title}</h2>
        <div class="switcher" role="group" aria-label="Choose indicator">
          <button data-metric="gdp" class="${econMetric === 'gdp' ? 'on' : ''}">GDP growth</button>
          <button data-metric="inflation" class="${econMetric === 'inflation' ? 'on' : ''}">Inflation</button>
        </div>
      </div>
      <p class="card-sub">${m.note}</p>
      ${m.chart(m.series, { unit: m.unit, decimals: m.decimals })}
      ${sourceTag('BPS, 2024. Switch the buttons above to compare growth with inflation.')}
    </section>

    <section class="two-col">
      <article class="card">
        <h2>What the economy makes</h2>
        <p class="card-sub">Share of GDP at current prices · BPS, 2024</p>
        ${donutChart(SECTORS, { year: 2024 })}
        ${sourceTag('BPS national accounts, 2024. Shares are rounded; they sum to 100%.')}
      </article>
      <article class="card">
        <h2>Trade, 2024</h2>
        ${statRow('Exports', `US$ ${formatNumber(TRADE.exports, 1)} billion`, 'BPS')}
        ${statRow('Imports', `US$ ${formatNumber(TRADE.imports, 1)} billion`, 'BPS')}
        ${statRow('Goods surplus', `US$ ${formatNumber(TRADE.surplus, 2)} billion`, 'BPS')}
        ${statRow('GDP per capita', 'Rp 78.6 million (US$ 4,960)', 'BPS')}
        ${statRow('Inflation, Dec 2024', '1.57% year on year', 'BPS')}
        <h3>Biggest exports</h3>
        ${hbarChart(TRADE.topExports.map((e) => ({ label: e.good, value: e.share })), { unit: '%', decimals: 1, labelWidth: 150 })}
        <p class="card-sub">Share of total exports · BPS foreign trade statistics, 2024.</p>
      </article>
    </section>`;

  app.querySelectorAll('.switcher button').forEach((button) => {
    button.addEventListener('click', () => {
      econMetric = button.dataset.metric;
      renderEconomy();
    });
  });
}

// ---- People -------------------------------------------------------------
function renderPeople() {
  const p = PEOPLE;
  const participation = hbarChart(
    p.schoolParticipation.map((s) => ({ label: s.level, value: s.value })),
    { unit: '%', decimals: 1, labelWidth: 210 },
  );

  app.innerHTML = `
    ${pageHead('People', 'Healthier, living longer, learning more', 'Life expectancy reached 74.07 years in 2024 '
      + 'and the Human Development Index 75.02 — “high human development”. The remaining gaps are in '
      + 'schooling beyond junior secondary, child nutrition and jobs.')}
    <section class="kpi-grid">
      ${kpiCard({ ...HEADLINES[3], href: '#/people' })}
      ${kpiCard({ ...HEADLINES[4], href: '#/people' })}
      ${kpiCard({ ...HEADLINES[5], href: '#/people' })}
      <a class="kpi" href="#/people"><span class="kpi-label">Life expectancy</span>
        <span class="kpi-value">${p.lifeExpectancy.value}</span><span class="kpi-unit">years</span>
        <span class="kpi-change">+0.22 on 2023</span>
        <span class="kpi-note">At birth · ${p.lifeExpectancy.source}</span></a>
      <a class="kpi" href="#/people"><span class="kpi-label">Literacy, age 15+</span>
        <span class="kpi-value">${p.literacy.value}%</span><span class="kpi-unit">can read &amp; write</span>
        <span class="kpi-change">+0.06 pp on 2023</span>
        <span class="kpi-note">Adults · ${p.literacy.source}</span></a>
      <a class="kpi" href="#/people"><span class="kpi-label">Internet users</span>
        <span class="kpi-value">${p.internetUsers.value}%</span><span class="kpi-unit">of the population</span>
        <span class="kpi-change">221 million people online</span>
        <span class="kpi-note">APJII, 2024</span></a>
    </section>

    <section class="two-col">
      <article class="card">
        <h2>Poverty is falling again</h2>
        <p class="card-sub">Poverty rate, % of population, September · BPS</p>
        ${lineChart(POVERTY_SERIES, { unit: '%', decimals: 2, color: '#0e7c6b' })}
        ${sourceTag('BPS, September each year. The 2020–2021 rise is the pandemic; the rate is now at its lowest on record.')}
      </article>
      <article class="card">
        <h2>Schooling</h2>
        <p class="card-sub">Net enrolment by level, % · BPS, 2024</p>
        ${participation}
        ${statRow('Mean years of schooling', `${p.meanSchooling.value} years`, p.meanSchooling.source)}
        ${statRow('Expected years of schooling', `${p.expectedSchooling.value} years`, p.expectedSchooling.source)}
        <p>Nearly every child finishes primary school. The drop comes after
        junior secondary — the point where fees, distance and work pull
        teenagers out.</p>
      </article>
    </section>

    <section class="card">
      <h2>Health</h2>
      <div class="stat-grid">
        ${statRow('Life expectancy', `${p.lifeExpectancy.value} years`, p.lifeExpectancy.source)}
        ${statRow('Infant mortality', `${p.infantMortality.value} per 1,000 live births`, p.infantMortality.source)}
        ${statRow('Stunting, under-5s', `${p.stunting.value}%`, p.stunting.source)}
        ${statRow('Median age', `${p.medianAge.value} years`, p.medianAge.source)}
      </div>
      <p>Stunting fell from 21.5% in 2023 to 19.8% in 2024 (SSGI), but one
      child in five is still stunted — the government’s target is 14.2% by 2029.</p>
      ${sourceTag('BPS 2024; Ministry of Health SSGI 2024.')}
    </section>`;
}

// ---- Regions ------------------------------------------------------------
let regionFilter = 'All';
let provinceQuery = '';
let sortKey = 'pop';
let sortDir = -1;

function sortedProvinces() {
  const rows = PROVINCES
    .filter((p) => regionFilter === 'All' || p.region === regionFilter)
    .filter((p) => (
      provinceQuery === ''
      || p.name.toLowerCase().includes(provinceQuery)
      || p.capital.toLowerCase().includes(provinceQuery)
    ));
  const key = (p) => (sortKey === 'density' ? densityOf(p) : p[sortKey]);
  rows.sort((a, b) => {
    const va = key(a);
    const vb = key(b);
    if (typeof va === 'string') return sortDir * va.localeCompare(vb);
    return sortDir * (va - vb);
  });
  return rows;
}

function renderRegions() {
  const rows = sortedProvinces();
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.pop }));

  const chips = ['All', ...REGIONS].map((r) => (
    `<button class="chip${regionFilter === r ? ' on' : ''}" data-region="${r}">${r}</button>`
  )).join('');

  const arrow = (key) => (sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
  const body = rows.map((p) => (
    `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.region}</td>`
    + `<td class="num">${formatNumber(p.pop)}</td>`
    + `<td class="num">${formatInt(p.area)}</td>`
    + `<td class="num">${formatInt(densityOf(p))}</td>`
    + `<td class="num">${shareOf(p).toFixed(2)}%</td></tr>`
  )).join('');

  app.innerHTML = `
    ${pageHead('Regions', '38 provinces, one table', 'From Jakarta — 16,084 people per square kilometre — '
      + 'to North Kalimantan, where 0.73 million people share 75,467 km². Search, filter by island group '
      + 'and sort any column. Density is computed from the population and area shown, so it always checks out.')}
    <section class="card">
      <h2>Most populous provinces</h2>
      <p class="card-sub">Population, millions · BPS, 2024</p>
      ${hbarChart(top10, { unit: 'm', decimals: 2, labelWidth: 150 })}
      ${sourceTag('BPS mid-year estimates, 2024.')}
    </section>

    <section class="card">
      <div class="card-head">
        <h2>All provinces</h2>
        <label class="finder inline">Search
          <input id="prov-search" type="search" placeholder="Province or capital…" value="${provinceQuery}" autocomplete="off">
        </label>
      </div>
      <div class="chips" role="group" aria-label="Filter by island group">${chips}</div>
      <p class="table-count">${rows.length} of ${PROVINCES.length} provinces shown · click a column heading to sort</p>
      <div class="table-scroll">
      <table class="table sortable">
        <thead><tr>
          <th><button data-sort="name">Province${arrow('name')}</button></th>
          <th><button data-sort="capital">Capital${arrow('capital')}</button></th>
          <th><button data-sort="region">Island group${arrow('region')}</button></th>
          <th class="num"><button data-sort="pop">Population (m)${arrow('pop')}</button></th>
          <th class="num"><button data-sort="area">Area (km²)${arrow('area')}</button></th>
          <th class="num"><button data-sort="density">Density (/km²)${arrow('density')}</button></th>
          <th class="num"><button data-sort="pop">Share (%)${arrow('pop')}</button></th>
        </tr></thead>
        <tbody>${body || '<tr><td colspan="7" class="empty">No province matches that search.</td></tr>'}</tbody>
      </table>
      </div>
      ${sourceTag('BPS mid-year estimates 2024, rounded to 0.01 million; areas are BPS land areas. Density = population ÷ area.')}
    </section>`;

  document.getElementById('prov-search').addEventListener('input', (event) => {
    provinceQuery = event.target.value.trim().toLowerCase();
    renderRegions();
    const input = document.getElementById('prov-search');
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  });
  app.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      regionFilter = chip.dataset.region;
      renderRegions();
    });
  });
  app.querySelectorAll('th button').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.sort;
      if (sortKey === key) sortDir *= -1;
      else { sortKey = key; sortDir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1; }
      renderRegions();
    });
  });
}

// ---- Sources ------------------------------------------------------------
function downloadCsv() {
  const lines = ['province,capital,island_group,population_millions_2024,area_km2,density_per_km2'];
  PROVINCES.forEach((p) => {
    lines.push(`"${p.name}","${p.capital}","${p.region}",${p.pop},${p.area},${densityOf(p).toFixed(1)}`);
  });
  lines.push('');
  lines.push('year,population_millions,gdp_growth_pct,inflation_pct,poverty_rate_pct');
  POPULATION_SERIES.forEach((row, i) => {
    lines.push(`${row.year},${row.value},${GDP_GROWTH_SERIES[i].value},${INFLATION_SERIES[i].value},${POVERTY_SERIES[i].value}`);
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'indonesia-statistics-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderSources() {
  const rows = SOURCES.map((s) => (
    `<tr><td>${s.publisher}</td><td>${s.what}</td><td>${s.year}</td><td>${s.note}</td></tr>`
  )).join('');

  app.innerHTML = `
    ${pageHead('Data & sources', 'Where every number comes from', 'AngkaNusa republishes official figures. '
      + 'Figures are rounded for display; the underlying values are the publishers’ published values. '
      + 'Where two sources disagree, the BPS figure is used and the difference is noted.')}
    <section class="card">
      <h2>Sources</h2>
      <div class="table-scroll">
      <table class="table">
        <thead><tr><th>Publisher</th><th>Figures used</th><th>Year</th><th>Note</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      </div>
    </section>

    <section class="two-col">
      <article class="card">
        <h2>Download the data</h2>
        <p>All 38 provinces and the 2015–2024 yearly series in one CSV —
        population, GDP growth, inflation and poverty — generated from the
        same figures this site shows.</p>
        <p><button class="btn" id="csv-btn" type="button">Download CSV ↓</button></p>
        <p class="card-sub" id="csv-note">The file is made in your browser from the site’s own data; nothing is sent anywhere.</p>
      </article>
      <article class="card">
        <h2>How to cite</h2>
        <p>“AngkaNusa — Indonesia in Numbers. Figures: Badan Pusat Statistik
        (BPS), 2024; APJII, 2024; Ministry of Health SSGI, 2024.
        Accessed November 2026.”</p>
        <h3>Method notes</h3>
        <ul class="notes">
          <li>Population figures are mid-year estimates; 2020 is the census count.</li>
          <li>Poverty is measured each September; unemployment each August and February.</li>
          <li>GDP is at current prices unless “real growth” is stated.</li>
          <li>Density is always population divided by the land area shown.</li>
        </ul>
      </article>
    </section>`;

  document.getElementById('csv-btn').addEventListener('click', () => {
    downloadCsv();
    document.getElementById('csv-note').textContent = 'Download started: indonesia-statistics-2024.csv.';
  });
}

// ---- Router ---------------------------------------------------------------
export function route() {
  const path = window.location.hash.replace(/^#/, '') || '/';
  const render = ROUTES[path] ?? ROUTES['/'];
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('on', href === `#${path}` || (path === '/' && href === '#/'));
  });
  render();
  window.scrollTo(0, 0);
}

export function navHtml() {
  return NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('');
}
