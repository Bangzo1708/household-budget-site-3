// Data awal dan penyimpanan lokal Dompet Keluarga.
// Semua angka adalah contoh nyata keluarga Santoso, November 2026.
// Situs menyimpan perubahan pengguna di localStorage; tombol "Reset data
// contoh" mengembalikan angka-angka di bawah ini.

export const CATEGORIES = [
  { id: 'pasar', label: 'Belanja Pasar', color: '#d95d39' },
  { id: 'makan', label: 'Makan & Jajan', color: '#e9a23b' },
  { id: 'rumah', label: 'Tagihan Rumah', color: '#3e7cb1' },
  { id: 'transport', label: 'Transport', color: '#5b8c5a' },
  { id: 'sekolah', label: 'Sekolah Anak', color: '#7b5ea7' },
  { id: 'cicilan', label: 'Cicilan', color: '#b23a48' },
  { id: 'hiburan', label: 'Hiburan', color: '#d96c9e' },
  { id: 'sehat', label: 'Kesehatan', color: '#2a9d8f' },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id) ?? { id, label: 'Lainnya', color: '#8d99ae' };

function seedTransactions() {
  return [
    { id: 't01', date: '2026-11-01', note: 'Gaji bulanan Ayah', category: 'gaji', amount: 12500000, kind: 'in' },
    { id: 't02', date: '2026-11-01', note: 'Cicilan motor Honda', category: 'cicilan', amount: 1250000, kind: 'out' },
    { id: 't03', date: '2026-11-02', note: 'Belanja pasar minggu', category: 'pasar', amount: 486000, kind: 'out' },
    { id: 't04', date: '2026-11-03', note: 'SPP sekolah anak', category: 'sekolah', amount: 850000, kind: 'out' },
    { id: 't05', date: '2026-11-03', note: 'Bensin motor', category: 'transport', amount: 52000, kind: 'out' },
    { id: 't06', date: '2026-11-04', note: 'Listrik PLN', category: 'rumah', amount: 685000, kind: 'out' },
    { id: 't07', date: '2026-11-05', note: 'Makan siang keluarga', category: 'makan', amount: 124000, kind: 'out' },
    { id: 't08', date: '2026-11-06', note: 'Jualan kue tetangga', category: 'jualan', amount: 2300000, kind: 'in' },
    { id: 't09', date: '2026-11-07', note: 'Belanja bulanan toko', category: 'pasar', amount: 742000, kind: 'out' },
    { id: 't10', date: '2026-11-08', note: 'Les matematika anak', category: 'sekolah', amount: 400000, kind: 'out' },
    { id: 't11', date: '2026-11-09', note: 'Internet rumah', category: 'rumah', amount: 350000, kind: 'out' },
    { id: 't12', date: '2026-11-10', note: 'Air PDAM', category: 'rumah', amount: 145000, kind: 'out' },
    { id: 't13', date: '2026-11-11', note: 'Jajan anak sekolah', category: 'makan', amount: 86000, kind: 'out' },
    { id: 't14', date: '2026-11-12', note: 'Ojek online', category: 'transport', amount: 48000, kind: 'out' },
    { id: 't15', date: '2026-11-13', note: 'Belanja sayur dan buah', category: 'pasar', amount: 328000, kind: 'out' },
    { id: 't16', date: '2026-11-14', note: 'Nonton bioskop', category: 'hiburan', amount: 145000, kind: 'out' },
    { id: 't17', date: '2026-11-15', note: 'Beli obat flu', category: 'sehat', amount: 96000, kind: 'out' },
    { id: 't18', date: '2026-11-15', note: 'Servis motor', category: 'transport', amount: 185000, kind: 'out' },
    { id: 't19', date: '2026-11-17', note: 'Belanja pasar minggu', category: 'pasar', amount: 512000, kind: 'out' },
    { id: 't20', date: '2026-11-18', note: 'Bensin dan parkir', category: 'transport', amount: 74000, kind: 'out' },
    { id: 't21', date: '2026-11-19', note: 'Makan malam warteg', category: 'makan', amount: 92000, kind: 'out' },
    { id: 't22', date: '2026-11-20', note: 'Buku dan alat tulis', category: 'sekolah', amount: 210000, kind: 'out' },
    { id: 't23', date: '2026-11-21', note: 'Belanja daging dan ikan', category: 'pasar', amount: 382000, kind: 'out' },
    { id: 't24', date: '2026-11-21', note: 'Tol dan parkir', category: 'transport', amount: 96000, kind: 'out' },
    { id: 't25', date: '2026-11-22', note: 'Langganan streaming', category: 'hiburan', amount: 54000, kind: 'out' },
    { id: 't26', date: '2026-11-23', note: 'Periksa gigi anak', category: 'sehat', amount: 150000, kind: 'out' },
    { id: 't27', date: '2026-11-24', note: 'Belanja pasar', category: 'pasar', amount: 296000, kind: 'out' },
    { id: 't28', date: '2026-11-24', note: 'Mainan anak', category: 'hiburan', amount: 121000, kind: 'out' },
    { id: 't29', date: '2026-11-25', note: 'Makan bersama keluarga', category: 'makan', amount: 210000, kind: 'out' },
    { id: 't30', date: '2026-11-26', note: 'Bensin motor', category: 'transport', amount: 58000, kind: 'out' },
    { id: 't31', date: '2026-11-27', note: 'Bakso keluarga', category: 'makan', amount: 118000, kind: 'out' },
  ];
}

function seedState() {
  return {
    monthLabel: 'November 2026',
    familyName: 'Keluarga Santoso',
    members: 4,
    savedThisMonth: 2000000,
    transactions: seedTransactions(),
    budgets: {
      pasar: 3000000,
      makan: 1500000,
      rumah: 1200000,
      transport: 1200000,
      sekolah: 2000000,
      cicilan: 1250000,
      hiburan: 500000,
      sehat: 400000,
    },
    goals: [
      { id: 'g1', name: 'Dana Darurat', target: 15000000, saved: 8500000, color: '#2a9d8f' },
      { id: 'g2', name: 'Liburan ke Yogyakarta', target: 5000000, saved: 2750000, color: '#e9a23b' },
      { id: 'g3', name: 'Laptop untuk Anak', target: 4500000, saved: 1200000, color: '#7b5ea7' },
      { id: 'g4', name: 'Renovasi Dapur', target: 8000000, saved: 650000, color: '#d95d39' },
    ],
    bills: [
      { id: 'b1', name: 'BPJS Kesehatan', amount: 105000, due: '1 Des 2026', paid: false },
      { id: 'b2', name: 'SPP Sekolah', amount: 850000, due: '3 Des 2026', paid: false },
      { id: 'b3', name: 'Cicilan Motor', amount: 1250000, due: '5 Des 2026', paid: false },
      { id: 'b4', name: 'Internet Rumah', amount: 350000, due: '10 Des 2026', paid: false },
      { id: 'b5', name: 'Listrik PLN', amount: 685000, due: '20 Nov 2026', paid: true },
      { id: 'b6', name: 'Air PDAM', amount: 145000, due: '15 Nov 2026', paid: true },
    ],
  };
}

const STORAGE_KEY = 'dompet-keluarga-v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch {
    // Penyimpanan rusak atau tidak tersedia: pakai data contoh.
  }
  return seedState();
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Mode privat atau penyimpanan penuh: perubahan hanya di memori.
  }
}

export function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

export function newId(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
}

// ---- Hitungan turunan: dipakai semua halaman agar angkanya selalu sama ----

export function totalIncome(state) {
  return state.transactions.filter((t) => t.kind === 'in').reduce((s, t) => s + t.amount, 0);
}

export function totalExpense(state) {
  return state.transactions.filter((t) => t.kind === 'out').reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(state) {
  const spent = {};
  for (const c of CATEGORIES) spent[c.id] = 0;
  for (const t of state.transactions) {
    if (t.kind === 'out' && Object.prototype.hasOwnProperty.call(spent, t.category)) spent[t.category] += t.amount;
  }
  return spent;
}

export function weeklyExpense(state) {
  // Empat pekan kalender November 2026: 1-7, 8-14, 15-21, 22-30.
  const weeks = [
    { label: '1-7 Nov', total: 0 },
    { label: '8-14 Nov', total: 0 },
    { label: '15-21 Nov', total: 0 },
    { label: '22-30 Nov', total: 0 },
  ];
  for (const t of state.transactions) {
    if (t.kind !== 'out') continue;
    const day = Number(t.date.slice(8, 10));
    const index = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
    weeks[index].total += t.amount;
  }
  return weeks;
}

export function upcomingBills(state) {
  return state.bills.filter((b) => !b.paid);
}

export function totalBudget(state) {
  return Object.values(state.budgets).reduce((s, v) => s + v, 0);
}
