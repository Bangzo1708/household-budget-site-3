// Format angka dan tanggal untuk tampilan berbahasa Indonesia.

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export function rupiah(amount) {
  return rupiahFormatter.format(amount);
}

export function rupiahShort(amount) {
  if (amount >= 1000000) {
    const jt = amount / 1000000;
    return `Rp ${jt.toLocaleString('id-ID', { maximumFractionDigits: 2 })} jt`;
  }
  if (amount >= 1000) return `Rp ${Math.round(amount / 1000)} rb`;
  return rupiah(amount);
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

export function shortDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTH_NAMES[month - 1]} ${year}`;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
