// AngkaNusa — chart builders.
//
// Every chart is plain inline SVG drawn from the data, with no library
// and no network request. Each point carries a <title> so hovering (or
// a long press on a phone) shows its exact value, and every chart is
// labelled with its units so the numbers are readable at a glance.

const TEAL = '#0e7c6b';
const TEAL_DARK = '#0a5c50';
const AMBER = '#e9a319';
const CORAL = '#d95d39';
const INK = '#14232e';
const GRID = '#e3ded2';
const MUTED = '#5d6b73';

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// A line chart with dots, value labels on the ends and a shaded area.
// series: [{year, value}]. options: {unit, decimals, color, height}
export function lineChart(series, options = {}) {
  const width = 640;
  const height = options.height ?? 300;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const decimals = options.decimals ?? 1;
  const unit = options.unit ?? '';
  const color = options.color ?? TEAL;

  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.12;
  max += span * 0.12;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (i * innerW) / (series.length - 1);
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;

  const gridSteps = 4;
  let grid = '';
  for (let g = 0; g <= gridSteps; g += 1) {
    const v = min + ((max - min) * g) / gridSteps;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${v.toFixed(decimals)}${unit}</text>`;
  }

  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${padL},${y(min)} ${points} ${x(series.length - 1).toFixed(1)},${y(min)}`;

  let dots = '';
  series.forEach((p, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5">`
      + `<title>${p.year}: ${p.value.toFixed(decimals)}${unit}</title></circle>`;
  });

  let labels = '';
  series.forEach((p, i) => {
    if (i % 2 === 0 || i === series.length - 1) {
      labels += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`;
    }
  });

  const first = series[0];
  const last = series[series.length - 1];
  const endLabel = `<text x="${x(series.length - 1)}" y="${y(last.value) - 12}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">${last.value.toFixed(decimals)}${unit} (${last.year})</text>`
    + `<text x="${x(0)}" y="${y(first.value) - 12}" text-anchor="start" font-size="11" fill="${MUTED}">${first.value.toFixed(decimals)}${unit}</text>`;

  return `${svgOpen(width, height, `Line chart, ${series.length} years`)}${grid}`
    + `<polygon points="${area}" fill="${color}" opacity="0.08"/>`
    + `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels + endLabel + '</svg>';
}

// A vertical bar chart. Negative bars (e.g. the 2020 contraction) grow
// down from the zero line, which is drawn in ink.
export function barChart(series, options = {}) {
  const width = 640;
  const height = options.height ?? 300;
  const padL = 52;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const decimals = options.decimals ?? 1;
  const unit = options.unit ?? '';
  const color = options.color ?? TEAL;
  const negColor = options.negColor ?? CORAL;

  const values = series.map((p) => p.value);
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  if (min === max) { min -= 1; max += 1; }
  min -= (max - min) * 0.08;
  max += (max - min) * 0.08;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const slot = innerW / series.length;
  const barW = Math.min(44, slot * 0.62);

  let grid = '';
  for (let g = 0; g <= 4; g += 1) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${v.toFixed(decimals)}${unit}</text>`;
  }

  let bars = '';
  series.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const y0 = y(0);
    const yv = y(p.value);
    const top = Math.min(y0, yv);
    const h = Math.max(2, Math.abs(yv - y0));
    const fill = p.value < 0 ? negColor : (p.year === 2024 ? AMBER : color);
    bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${fill}">`
      + `<title>${p.year}: ${p.value.toFixed(decimals)}${unit}</title></rect>`
      + `<text x="${cx}" y="${(p.value < 0 ? top + h + 14 : top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${p.value.toFixed(decimals)}</text>`
      + `<text x="${cx}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`;
  });

  const zero = `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.5"/>`;

  return `${svgOpen(width, height, `Bar chart, ${series.length} years`)}${grid}${zero}${bars}</svg>`;
}

// A donut chart with a centre total and a legend drawn beside it.
export function donutChart(parts, options = {}) {
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const r = 96;
  const thick = 34;
  const palette = [TEAL, AMBER, CORAL, '#3d7ea6', '#7a9e3f', '#8a6fb8', '#c77e4a', '#9aa5ab'];
  const total = parts.reduce((sum, p) => sum + p.share, 0);

  let arcs = '';
  let start = -Math.PI / 2;
  parts.forEach((p, i) => {
    const frac = p.share / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const color = palette[i % palette.length];
    arcs += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${thick}">`
      + `<title>${esc(p.name)}: ${p.share.toFixed(1)}% of GDP</title></path>`;
    start = end;
  });

  const centre = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${total.toFixed(0)}%</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${MUTED}">of GDP, ${options.year ?? 2024}</text>`;

  let legend = '<ul class="legend">';
  parts.forEach((p, i) => {
    legend += `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span>`
      + `<span class="legend-name">${esc(p.name)}</span><strong>${p.share.toFixed(1)}%</strong></li>`;
  });
  legend += '</ul>';

  return `<div class="donut-wrap">${svgOpen(size, size, 'Donut chart of GDP by sector')}${arcs}${centre}</svg>${legend}</div>`;
}

// Horizontal bars, used for province rankings and school participation.
export function hbarChart(rows, options = {}) {
  const rowH = 30;
  const width = 640;
  const height = rows.length * rowH + 16;
  const padL = options.labelWidth ?? 150;
  const padR = 64;
  const decimals = options.decimals ?? 1;
  const unit = options.unit ?? '';
  const color = options.color ?? TEAL;
  const max = Math.max(...rows.map((r) => r.value));

  let out = `${svgOpen(width, height, 'Horizontal bar chart')}`;
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    const barLen = ((width - padL - padR) * row.value) / max;
    const fill = i === 0 ? AMBER : color;
    out += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(row.label)}</text>`
      + `<rect x="${padL}" y="${y}" width="${Math.max(2, barLen).toFixed(1)}" height="18" rx="3" fill="${fill}">`
      + `<title>${esc(row.label)}: ${row.value.toFixed(decimals)}${unit}</title></rect>`
      + `<text x="${padL + barLen + 8}" y="${y + 14}" font-size="12" font-weight="700" fill="${INK}">${row.value.toFixed(decimals)}${unit}</text>`;
  });
  return `${out}</svg>`;
}

// An age pyramid: bars grow left for the younger half of the band's
// share and right for the older half, a simple readable shape built
// from the single-sided age-group shares in the data file.
export function pyramidChart(groups) {
  const width = 640;
  const rowH = 22;
  const height = groups.length * rowH + 40;
  const mid = width / 2;
  const maxShare = Math.max(...groups.map((g) => g.share));
  const scale = (mid - 70) / maxShare;

  let out = `${svgOpen(width, height, 'Population pyramid by age group')}`
    + `<text x="${mid - 70}" y="18" text-anchor="end" font-size="11" fill="${MUTED}">← younger half of band</text>`
    + `<text x="${mid + 70}" y="18" text-anchor="start" font-size="11" fill="${MUTED}">older half of band →</text>`;
  groups.forEach((g, i) => {
    const y = 28 + i * rowH;
    const half = (g.share / 2) * scale;
    out += `<text x="${mid}" y="${y + 13}" text-anchor="middle" font-size="11" fill="${MUTED}">${g.band}</text>`
      + `<rect x="${(mid - half).toFixed(1)}" y="${y}" width="${half.toFixed(1)}" height="15" fill="${TEAL}">`
      + `<title>Age ${g.band}: ${(g.share / 2).toFixed(1)}% of the population</title></rect>`
      + `<rect x="${mid}" y="${y}" width="${half.toFixed(1)}" height="15" fill="${AMBER}">`
      + `<title>Age ${g.band}: ${(g.share / 2).toFixed(1)}% of the population</title></rect>`
      + `<text x="${mid + half + 8}" y="${y + 13}" font-size="11" fill="${INK}">${g.share.toFixed(1)}%</text>`;
  });
  out += `<text x="${mid}" y="${height - 6}" text-anchor="middle" font-size="11" fill="${MUTED}">Share of the 2024 population in each five-year age band (BPS)</text></svg>`;
  return out;
}

export { TEAL_DARK };
