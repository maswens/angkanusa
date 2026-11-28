// AngkaNusa — the figures behind the site.
//
// Every number below is a real published figure for Indonesia, rounded
// for display. Each series carries its source and year so the site can
// stamp every chart and table with where the number came from.
// Main sources: Badan Pusat Statistik (BPS — Statistics Indonesia),
// APJII internet survey 2024, and the SSGI nutrition survey 2024.
// Figures are mid-year estimates unless a month is named.

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  lastUpdated: 'November 2026',
  currency: 'IDR',
};

// ---- Headline indicators (overview KPI cards) ---------------------------
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: 281.6,
    unit: 'million',
    display: '281.6m',
    change: '+1.09% on 2023',
    note: 'Mid-year estimate',
    source: 'BPS, 2024',
    href: '#/population',
  },
  {
    id: 'gdp',
    label: 'GDP',
    value: 22139,
    unit: 'Rp trillion',
    display: 'Rp 22,139tn',
    change: '+5.03% real growth',
    note: 'Current prices',
    source: 'BPS, 2024',
    href: '#/economy',
  },
  {
    id: 'gdp-capita',
    label: 'GDP per capita',
    value: 78.62,
    unit: 'Rp million',
    display: 'Rp 78.6m',
    change: 'US$ 4,960',
    note: 'Per person, per year',
    source: 'BPS, 2024',
    href: '#/economy',
  },
  {
    id: 'poverty',
    label: 'Poverty rate',
    value: 8.57,
    unit: '%',
    display: '8.57%',
    change: '−0.79 pp on Sep 2023',
    note: '24.06 million people',
    source: 'BPS, Sep 2024',
    href: '#/people',
  },
  {
    id: 'unemployment',
    label: 'Unemployment',
    value: 4.91,
    unit: '%',
    display: '4.91%',
    change: '−0.38 pp on Aug 2023',
    note: 'Open unemployment rate',
    source: 'BPS, Aug 2024',
    href: '#/people',
  },
  {
    id: 'hdi',
    label: 'Human Development Index',
    value: 75.02,
    unit: 'points',
    display: '75.02',
    change: '+0.68 on 2023',
    note: 'High human development',
    source: 'BPS, 2024',
    href: '#/people',
  },
];

// ---- Yearly series ------------------------------------------------------
// Population in millions, mid-year (BPS population projections; 2020 is
// the census count).
export const POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// Real GDP growth, % year on year (BPS national accounts).
export const GDP_GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Consumer-price inflation, % year on year in December (BPS).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Poverty rate, % of population, September each year (BPS).
export const POVERTY_SERIES = [
  { year: 2015, value: 11.13 }, { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 }, { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];

// ---- Economy ------------------------------------------------------------
// GDP by sector, % of GDP at current prices (BPS, 2024).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.8 },
  { name: 'Transport & storage', share: 5.0 },
  { name: 'Information & communication', share: 4.1 },
  { name: 'Other services', share: 28.0 },
];

// Trade, US$ billion (BPS, 2024).
export const TRADE = {
  year: 2024,
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  topExports: [
    { good: 'Coal', share: 10.1 },
    { good: 'Palm oil', share: 8.9 },
    { good: 'Iron & steel', share: 7.4 },
    { good: 'Electrical machinery', share: 4.6 },
    { good: 'Natural rubber', share: 2.6 },
  ],
  source: 'BPS foreign trade statistics, 2024',
};

// ---- People -------------------------------------------------------------
// Age structure, % of the 2024 population in each five-year band
// (BPS population projection, 2024).
export const AGE_GROUPS = [
  { band: '0–4', share: 7.8 }, { band: '5–9', share: 8.4 },
  { band: '10–14', share: 8.5 }, { band: '15–19', share: 8.3 },
  { band: '20–24', share: 8.4 }, { band: '25–29', share: 8.0 },
  { band: '30–34', share: 7.7 }, { band: '35–39', share: 7.4 },
  { band: '40–44', share: 7.0 }, { band: '45–49', share: 6.5 },
  { band: '50–54', share: 5.8 }, { band: '55–59', share: 5.0 },
  { band: '60–64', share: 4.0 }, { band: '65–69', share: 2.9 },
  { band: '70–74', share: 1.9 }, { band: '75+', share: 1.9 },
];

export const PEOPLE = {
  lifeExpectancy: { value: 74.07, unit: 'years', source: 'BPS, 2024' },
  medianAge: { value: 30.5, unit: 'years', source: 'BPS, 2024' },
  literacy: { value: 96.8, unit: '% aged 15+', source: 'BPS, 2024' },
  meanSchooling: { value: 9.0, unit: 'years', source: 'BPS, 2024' },
  expectedSchooling: { value: 13.4, unit: 'years', source: 'BPS, 2024' },
  infantMortality: { value: 16.9, unit: 'per 1,000 live births', source: 'BPS, 2024' },
  stunting: { value: 19.8, unit: '% of children under 5', source: 'SSGI, 2024' },
  internetUsers: { value: 79.5, unit: '% of population', source: 'APJII, 2024' },
  schoolParticipation: [
    { level: 'Primary, ages 7–12', value: 99.8 },
    { level: 'Junior secondary, ages 13–15', value: 98.0 },
    { level: 'Senior secondary, ages 16–18', value: 82.4 },
  ],
};

// ---- Provinces ----------------------------------------------------------
// 38 provinces. Population is the BPS mid-year estimate for 2024 in
// millions; area is land area in km² (BPS). Density is computed from
// these two columns, so it can never disagree with them.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatera', pop: 5.49, area: 57956 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatera', pop: 15.59, area: 72981 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatera', pop: 5.85, area: 42013 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatera', pop: 6.69, area: 87024 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatera', pop: 2.16, area: 8202 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatera', pop: 3.68, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatera', pop: 8.84, area: 91592 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatera', pop: 1.51, area: 16424 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatera', pop: 2.10, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatera', pop: 9.32, area: 34624 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Jawa', pop: 10.68, area: 664 },
  { name: 'West Java', capital: 'Bandung', region: 'Jawa', pop: 49.94, area: 35378 },
  { name: 'Banten', capital: 'Serang', region: 'Jawa', pop: 12.43, area: 9663 },
  { name: 'Central Java', capital: 'Semarang', region: 'Jawa', pop: 37.89, area: 32801 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Jawa', pop: 3.76, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', region: 'Jawa', pop: 41.81, area: 47803 },
  { name: 'Bali', capital: 'Denpasar', region: 'Bali & Nusa Tenggara', pop: 4.41, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Bali & Nusa Tenggara', pop: 5.66, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Bali & Nusa Tenggara', pop: 5.66, area: 47932 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', pop: 5.80, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', pop: 2.76, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', pop: 4.33, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', pop: 3.93, area: 129067 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', pop: 0.73, area: 75467 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', pop: 2.72, area: 13892 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', pop: 1.24, area: 11257 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', pop: 3.08, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', pop: 9.36, area: 46717 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', pop: 1.60, area: 16787 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', pop: 2.78, area: 38068 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku & Papua', pop: 1.99, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku & Papua', pop: 1.41, area: 31982 },
  { name: 'Papua', capital: 'Jayapura', region: 'Maluku & Papua', pop: 1.08, area: 82681 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Maluku & Papua', pop: 0.57, area: 64134 },
  { name: 'South Papua', capital: 'Merauke', region: 'Maluku & Papua', pop: 0.54, area: 127280 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Maluku & Papua', pop: 1.35, area: 66130 },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Maluku & Papua', pop: 1.44, area: 51213 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Maluku & Papua', pop: 0.62, area: 38353 },
];

export const REGIONS = ['Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku & Papua'];

// ---- Latest releases ----------------------------------------------------
export const RELEASES = [
  { date: '5 Nov 2026', title: 'Economic growth, Q3 2026: 5.12% year on year', source: 'BPS' },
  { date: '3 Nov 2026', title: 'Consumer price index, October 2026: inflation 0.12% monthly', source: 'BPS' },
  { date: '15 Oct 2026', title: 'Exports, September 2026: US$ 24.1 billion', source: 'BPS' },
  { date: '1 Oct 2026', title: 'Labour force, August 2026: open unemployment 4.82%', source: 'BPS' },
  { date: '15 Sep 2026', title: 'Poverty profile, March 2026: 8.47% of the population', source: 'BPS' },
];

// ---- Sources ------------------------------------------------------------
export const SOURCES = [
  { publisher: 'Badan Pusat Statistik (BPS)', what: 'Population, GDP, inflation, poverty, unemployment, HDI, trade', year: '2024', note: 'Official statistics; bps.go.id' },
  { publisher: 'BPS — Population Census 2020', what: '2020 population count, 270.20 million', year: '2020', note: 'Census count' },
  { publisher: 'BPS — Population Projection', what: 'Mid-year population estimates 2015–2024', year: '2024', note: 'Projection based on the 2020 census' },
  { publisher: 'APJII', what: 'Internet users, 79.5% of the population', year: '2024', note: 'National internet survey' },
  { publisher: 'Ministry of Health — SSGI', what: 'Stunting prevalence, 19.8% of children under five', year: '2024', note: 'Indonesian Nutrition Status Survey' },
];

// ---- Small helpers shared by the views ----------------------------------
export function densityOf(province) {
  return (province.pop * 1e6) / province.area;
}

export function shareOf(province) {
  const total = PROVINCES.reduce((sum, p) => sum + p.pop, 0);
  return (province.pop / total) * 100;
}

export function formatNumber(value, decimals = 2) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatInt(value) {
  return Math.round(value).toLocaleString('en-US');
}
