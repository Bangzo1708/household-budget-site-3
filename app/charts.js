// Grafik SVG buatan sendiri: donat kategori dan batang mingguan.
// Tanpa pustaka apa pun, jadi first load tetap kecil.

import { rupiahShort } from './format.js';

function polar(cx, cy, radius, angleDeg) {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

function arcPath(cx, cy, radius, startAngle, endAngle) {
  const [sx, sy] = polar(cx, cy, radius, startAngle);
  const [ex, ey] = polar(cx, cy, radius, endAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${large} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

// Donat: slices = [{ label, value, color }]. Lubang tengah menampilkan total.
export function donutChart(slices, total, size = 220) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const thickness = 34;
  let angle = 0;
  let paths = '';
  for (const s of slices) {
    if (s.value <= 0) continue;
    const sweep = (s.value / total) * 360;
    const gap = sweep > 4 ? 2 : 0;
    paths += `<path d="${arcPath(cx, cy, radius, angle + gap / 2, angle + sweep - gap / 2)}" fill="none" stroke="${s.color}" stroke-width="${thickness}" />`;
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat pengeluaran per kategori">
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#f0e7d8" stroke-width="${thickness}" />
    ${paths}
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${rupiahShort(total)}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">total belanja</text>
  </svg>`;
}

// Batang: weeks = [{ label, total }]. Tinggi batang sebanding dengan pekan terbesar.
export function barChart(weeks, width = 520, height = 190) {
  const max = Math.max(...weeks.map((w) => w.total), 1);
  const gap = 26;
  const barWidth = Math.floor((width - gap * (weeks.length + 1)) / weeks.length);
  const base = height - 34;
  const top = 26;
  let bars = '';
  weeks.forEach((w, i) => {
    const barHeight = Math.max(4, Math.round(((base - top) * w.total) / max));
    const x = gap + i * (barWidth + gap);
    const y = base - barHeight;
    bars += `<rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="6" fill="${i === 0 ? '#d95d39' : '#2a7a5f'}" />
      <text x="${x + barWidth / 2}" y="${y - 8}" text-anchor="middle" class="bar-value">${rupiahShort(w.total)}</text>
      <text x="${x + barWidth / 2}" y="${base + 20}" text-anchor="middle" class="bar-label">${w.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Grafik batang pengeluaran mingguan">
    <line x1="8" y1="${base}" x2="${width - 8}" y2="${base}" stroke="#e3d9c6" stroke-width="1" />
    ${bars}
  </svg>`;
}
