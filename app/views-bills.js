// Halaman Tagihan: tagihan rutin keluarga, tandai lunas, dan tambah
// tagihan baru. Tagihan yang sudah lunas tetap tercatat sebagai bukti.

import { escapeHtml, rupiah } from './format.js';
import { newId } from './data.js';

export function billsView(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);

  const row = (b) => `<li class="bill-row ${b.paid ? 'paid' : ''}">
    <span class="bill-name">${escapeHtml(b.name)}</span>
    <span class="bill-due">jatuh tempo ${escapeHtml(b.due)}</span>
    <strong>${rupiah(b.amount)}</strong>
    ${b.paid
      ? '<span class="bill-status paid">Lunas ✓</span>'
      : `<button type="button" class="btn small primary" data-action="pay-bill" data-id="${b.id}">Tandai Lunas</button>`}
  </li>`;

  return `<section class="page-head">
    <div>
      <h1>Tagihan Rutin</h1>
      <p class="subtitle">${unpaid.length} tagihan belum lunas dengan total ${rupiah(unpaidTotal)} — bayar sebelum jatuh tempo supaya tidak kena denda.</p>
    </div>
  </section>

  <section class="kpi-grid">
    <article class="kpi warn"><p class="kpi-label">Belum Lunas</p><p class="kpi-value">${rupiah(unpaidTotal)}</p><p class="kpi-note">${unpaid.length} tagihan menunggu dibayar</p></article>
    <article class="kpi save"><p class="kpi-label">Sudah Lunas</p><p class="kpi-value">${rupiah(paid.reduce((s, b) => s + b.amount, 0))}</p><p class="kpi-note">${paid.length} tagihan bulan ini terbayar</p></article>
    <article class="kpi in"><p class="kpi-label">Tagihan Terdekat</p><p class="kpi-value">${unpaid.length ? escapeHtml(unpaid[0].name) : 'Tidak ada'}</p><p class="kpi-note">${unpaid.length ? `Jatuh tempo ${escapeHtml(unpaid[0].due)} · ${rupiah(unpaid[0].amount)}` : 'Semua tagihan lunas'}</p></article>
  </section>

  <section class="card">
    <h2>Menunggu Dibayar</h2>
    <ul class="bill-list big">${unpaid.map(row).join('') || '<li class="empty">Semua tagihan sudah lunas. Bagus!</li>'}</ul>
  </section>

  <section class="card">
    <h2>Sudah Lunas</h2>
    <ul class="bill-list big">${paid.map(row).join('') || '<li class="empty">Belum ada tagihan yang lunas.</li>'}</ul>
  </section>

  <section class="card form-card">
    <h2>Tambah Tagihan</h2>
    <form id="bill-form" class="tx-form">
      <label>Nama tagihan<input type="text" name="name" placeholder="Contoh: Iuran RT" maxlength="40" required></label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>
      <label>Jatuh tempo<input type="text" name="due" placeholder="Contoh: 28 Des 2026" maxlength="20" required></label>
      <button type="submit" class="btn primary">Simpan Tagihan</button>
    </form>
    <p class="form-hint" id="bill-form-message" role="status"></p>
  </section>`;
}

// Tandai satu tagihan sebagai lunas.
export function payBill(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (!bill) return 'Tagihan tidak ditemukan.';
  if (bill.paid) return 'Tagihan ini sudah lunas.';
  bill.paid = true;
  return `${bill.name} ${rupiah(bill.amount)} ditandai lunas.`;
}

export function createBill(state, formData) {
  const name = String(formData.get('name') ?? '').trim();
  const amount = Number(formData.get('amount'));
  const due = String(formData.get('due') ?? '').trim();
  if (!name || !Number.isFinite(amount) || amount <= 0 || !due) {
    return 'Isi nama, jumlah, dan tanggal jatuh tempo dengan benar.';
  }
  state.bills.push({ id: newId('b'), name, amount, due, paid: false });
  return `Tagihan “${name}” ${rupiah(amount)} ditambahkan, jatuh tempo ${due}.`;
}
