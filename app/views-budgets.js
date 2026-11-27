// Halaman Anggaran: batas belanja tiap kategori, pemakaian bulan ini,
// dan ubah batas lewat dialog. Bar berubah warna saat mendekati batas.

import { CATEGORIES, spentByCategory, totalBudget, totalExpense } from './data.js';
import { percent, rupiah, rupiahShort } from './format.js';

export function budgetsView(state) {
  const spent = spentByCategory(state);
  const totalLimit = totalBudget(state);
  const totalSpent = totalExpense(state);

  const rows = CATEGORIES.map((c) => {
    const limit = state.budgets[c.id];
    const used = spent[c.id];
    const pct = percent(used, limit);
    const over = used > limit;
    const tone = over ? 'over' : pct >= 80 ? 'warn' : 'ok';
    const status = over ? 'Lewat batas!' : pct >= 80 ? 'Hampir habis' : 'Aman';
    const left = limit - used;
    return `<li class="budget-card" data-id="${c.id}">
      <div class="budget-head">
        <span class="dot" style="background:${c.color}"></span>
        <h3>${c.label}</h3>
        <span class="budget-status ${tone}">${status}</span>
      </div>
      <p class="budget-big">${rupiah(used)} <span>dari ${rupiah(limit)}</span></p>
      <div class="budget-bar big"><span class="fill ${tone}" style="width:${Math.min(100, pct)}%"></span></div>
      <p class="budget-foot">${over ? `Lebih ${rupiah(-left)} dari batas` : `Sisa ${rupiah(left)}`} · ${pct}% terpakai</p>
      <button type="button" class="btn small" data-action="edit-budget" data-id="${c.id}">Ubah Batas</button>
    </li>`;
  }).join('');

  const worst = CATEGORIES.map((c) => ({ ...c, pct: percent(spent[c.id], state.budgets[c.id]) })).sort((a, b) => b.pct - a.pct)[0];

  return `<section class="page-head">
    <div>
      <h1>Anggaran</h1>
      <p class="subtitle">Batas belanja tiap kategori untuk ${state.monthLabel}. Total terpakai ${rupiah(totalSpent)} dari ${rupiah(totalLimit)} (${percent(totalSpent, totalLimit)}%).</p>
    </div>
  </section>

  <section class="kpi-grid">
    <article class="kpi out"><p class="kpi-label">Total Terpakai</p><p class="kpi-value">${rupiah(totalSpent)}</p><p class="kpi-note">${percent(totalSpent, totalLimit)}% dari semua anggaran</p></article>
    <article class="kpi left"><p class="kpi-label">Sisa Anggaran</p><p class="kpi-value">${rupiah(Math.max(0, totalLimit - totalSpent))}</p><p class="kpi-note">Ruang belanja sampai akhir bulan</p></article>
    <article class="kpi warn"><p class="kpi-label">Paling Boros</p><p class="kpi-value">${worst.label}</p><p class="kpi-note">${worst.pct}% dari batasnya terpakai</p></article>
  </section>

  <ul class="budget-grid">${rows}</ul>

  <section class="card tips">
    <h2>Tips hemat bulan ini</h2>
    <ul>
      <li><strong>Tagihan Rumah sudah ${percent(spent.rumah, state.budgets.rumah)}% terpakai</strong> — listrik, air, dan internet sudah dibayar semua, jadi sisanya aman sampai Desember.</li>
      <li><strong>Belanja Pasar ${percent(spent.pasar, state.budgets.pasar)}% terpakai</strong> — belanja mingguan dua kali lagi masih muat, asal di bawah ${rupiahShort(state.budgets.pasar - spent.pasar)} sekali belanja.</li>
      <li><strong>Cicilan sudah lunas bulan ini</strong> — motor terbayar penuh Rp 1.250.000 di tanggal 1.</li>
    </ul>
  </section>`;
}

// Ubah batas anggaran satu kategori lewat dialog peramban.
export function editBudget(state, id) {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) return 'Kategori tidak ditemukan.';
  const text = window.prompt(`Batas baru untuk ${category.label} (Rp, angka saja):`, String(state.budgets[id]));
  if (text === null) return '';
  const amount = Number(text.replaceAll(/[^0-9]/g, ''));
  if (!Number.isFinite(amount) || amount < 0) return 'Perubahan dibatalkan: jumlah tidak valid.';
  state.budgets[id] = amount;
  return `Batas ${category.label} diubah menjadi ${rupiah(amount)}.`;
}
