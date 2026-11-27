// Halaman Dasbor: ringkasan bulan, donat kategori, grafik mingguan,
// anggaran, tagihan mendatang, dan tujuan tabungan — semuanya dalam
// satu layar agar sekilas terbaca.

import { CATEGORIES, spentByCategory, totalBudget, totalExpense, totalIncome, upcomingBills, weeklyExpense } from './data.js';
import { escapeHtml, percent, rupiah, rupiahShort } from './format.js';
import { barChart, donutChart } from './charts.js';

function kpiCard(label, value, note, tone) {
  return `<article class="kpi ${tone}">
    <p class="kpi-label">${label}</p>
    <p class="kpi-value">${value}</p>
    <p class="kpi-note">${note}</p>
  </article>`;
}

function budgetRow(state, spent, category) {
  const limit = state.budgets[category.id];
  const used = spent[category.id];
  const pct = percent(used, limit);
  const over = used > limit;
  const tone = over ? 'over' : pct >= 80 ? 'warn' : 'ok';
  return `<li class="budget-row">
    <span class="dot" style="background:${category.color}"></span>
    <span class="budget-name">${category.label}</span>
    <span class="budget-bar"><span class="fill ${tone}" style="width:${Math.min(100, pct)}%"></span></span>
    <span class="budget-numbers">${rupiahShort(used)} / ${rupiahShort(limit)}</span>
    <span class="budget-pct ${tone}">${pct}%</span>
  </li>`;
}

export function dashboardView(state) {
  const income = totalIncome(state);
  const expense = totalExpense(state);
  const remaining = income - expense;
  const spent = spentByCategory(state);
  const weeks = weeklyExpense(state);

  const slices = CATEGORIES.map((c) => ({ label: c.label, value: spent[c.id], color: c.color })).filter((s) => s.value > 0);
  const legend = slices
    .slice()
    .sort((a, b) => b.value - a.value)
    .map(
      (s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<strong>${rupiahShort(s.value)}</strong></li>`,
    )
    .join('');

  const biggestWeek = weeks.reduce((a, b) => (b.total > a.total ? b : a), weeks[0]);
  const topCategory = slices.slice().sort((a, b) => b.value - a.value)[0];

  const budgetList = CATEGORIES.slice(0, 4)
    .map((c) => budgetRow(state, spent, c))
    .join('');

  const bills = upcomingBills(state).slice(0, 3);
  const billList = bills
    .map(
      (b) => `<li><span class="bill-name">${escapeHtml(b.name)}</span><span class="bill-due">jatuh tempo ${escapeHtml(b.due)}</span><strong>${rupiah(b.amount)}</strong></li>`,
    )
    .join('');

  const goalList = state.goals
    .slice(0, 3)
    .map((g) => {
      const pct = percent(g.saved, g.target);
      return `<li class="goal-row">
        <span class="goal-name">${escapeHtml(g.name)}</span>
        <span class="budget-bar"><span class="fill ok" style="width:${pct}%;background:${g.color}"></span></span>
        <span class="goal-numbers">${rupiahShort(g.saved)} dari ${rupiahShort(g.target)} · ${pct}%</span>
      </li>`;
    })
    .join('');

  return `<section class="page-head">
    <div>
      <h1>Dasbor ${escapeHtml(state.monthLabel)}</h1>
      <p class="subtitle">${escapeHtml(state.familyName)} · ${state.members} anggota keluarga · semua angka dalam Rupiah</p>
    </div>
    <p class="month-chip">${escapeHtml(state.monthLabel)}</p>
  </section>

  <section class="kpi-grid" aria-label="Ringkasan keuangan bulan ini">
    ${kpiCard('Pemasukan', rupiah(income), 'Gaji + jualan kue', 'in')}
    ${kpiCard('Pengeluaran', rupiah(expense), `${percent(expense, income)}% dari pemasukan`, 'out')}
    ${kpiCard('Sisa Uang', rupiah(remaining), 'Bisa ditabung atau dipakai', 'left')}
    ${kpiCard('Ditabung Bulan Ini', rupiah(state.savedThisMonth), 'Masuk dana darurat', 'save')}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Pengeluaran per Kategori</h2>
      <div class="donut-wrap">
        ${donutChart(slices, expense, 170)}
        <ul class="legend">${legend}</ul>
      </div>
      <p class="insight">Paling besar: <strong>${topCategory.label}</strong> ${rupiah(topCategory.amount ?? topCategory.value)} — belanja pasar mingguan keluarga.</p>
    </article>
    <article class="card">
      <h2>Pengeluaran Mingguan</h2>
      ${barChart(weeks, 520, 150)}
      <p class="insight">Pekan <strong>${biggestWeek.label}</strong> paling boros (${rupiah(biggestWeek.total)}) karena ada cicilan motor dan SPP di awal bulan.</p>
    </article>
  </section>

  <section class="grid-3">
    <article class="card">
      <h2>Anggaran Bulan Ini</h2>
      <ul class="budget-list">${budgetList}</ul>
      <p class="card-link"><a href="#/anggaran">Lihat semua anggaran &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Tagihan Mendatang</h2>
      <ul class="bill-list">${billList}</ul>
      <p class="insight">${bills.length} tagihan belum lunas, total ${rupiah(bills.reduce((s, b) => s + b.amount, 0))}.</p>
      <p class="card-link"><a href="#/tagihan">Kelola semua tagihan &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Tujuan Tabungan</h2>
      <ul class="goal-list">${goalList}</ul>
      <p class="card-link"><a href="#/tabungan">Lihat semua tujuan &rarr;</a></p>
    </article>
  </section>

  <p class="budget-total-note">Total anggaran bulan ini ${rupiah(totalBudget(state))} untuk 8 kategori. Data tersimpan di peramban ini — tambah transaksi di halaman Transaksi dan semua angka ikut berubah.</p>`;
}
