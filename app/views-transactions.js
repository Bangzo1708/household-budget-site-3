// Halaman Transaksi: daftar lengkap, tambah, ubah, hapus, saring
// per kategori dan cari berdasarkan keterangan. Semua perubahan
// disimpan dan langsung mengubah angka di Dasbor.

import { CATEGORIES, categoryById } from './data.js';
import { escapeHtml, rupiah, shortDate } from './format.js';

export function transactionsView(state, ui) {
  const filter = ui.filter ?? 'semua';
  const query = (ui.query ?? '').trim().toLowerCase();

  const rows = state.transactions
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => (filter === 'semua' ? true : filter === 'in' ? t.kind === 'in' : filter === 'out' ? t.kind === 'out' : t.category === filter))
    .filter((t) => (query ? t.note.toLowerCase().includes(query) : true));

  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  const filterOptions = [
    `<option value="semua"${filter === 'semua' ? ' selected' : ''}>Semua transaksi</option>`,
    `<option value="in"${filter === 'in' ? ' selected' : ''}>Pemasukan saja</option>`,
    `<option value="out"${filter === 'out' ? ' selected' : ''}>Pengeluaran saja</option>`,
    ...CATEGORIES.map((c) => `<option value="${c.id}"${filter === c.id ? ' selected' : ''}>${c.label}</option>`),
  ].join('');

  const list = rows
    .map((t) => {
      const cat = t.kind === 'in' ? { label: t.category === 'gaji' ? 'Gaji' : 'Pemasukan', color: '#2a7a5f' } : categoryById(t.category);
      return `<li class="tx-row" data-id="${t.id}">
        <span class="tx-date">${shortDate(t.date)}</span>
        <span class="tx-note">${escapeHtml(t.note)}<em>${cat.label}</em></span>
        <span class="tx-amount ${t.kind}">${t.kind === 'in' ? '+' : '−'} ${rupiah(t.amount)}</span>
        <span class="tx-actions">
          <button type="button" class="btn small" data-action="edit" data-id="${t.id}">Ubah</button>
          <button type="button" class="btn small danger" data-action="delete" data-id="${t.id}">Hapus</button>
        </span>
      </li>`;
    })
    .join('');

  return `<section class="page-head">
    <div>
      <h1>Transaksi</h1>
      <p class="subtitle">${state.transactions.length} transaksi tercatat di ${escapeHtml(state.monthLabel)} — pemasukan dan pengeluaran keluarga.</p>
    </div>
  </section>

  <section class="card form-card">
    <h2>Tambah Transaksi</h2>
    <form id="tx-form" class="tx-form">
      <label>Tanggal<input type="date" name="date" value="2026-11-27" required></label>
      <label>Keterangan<input type="text" name="note" placeholder="Contoh: Belanja sayur" maxlength="60" required></label>
      <label>Kategori<select name="category">${options}</select></label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>
      <label>Jenis<select name="kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>
      <button type="submit" class="btn primary">Simpan Transaksi</button>
    </form>
    <p class="form-hint" id="tx-form-message" role="status"></p>
  </section>

  <section class="card">
    <div class="tx-tools">
      <label class="tool">Saring
        <select id="tx-filter">${filterOptions}</select>
      </label>
      <label class="tool">Cari
        <input type="search" id="tx-search" placeholder="Cari keterangan…" value="${escapeHtml(ui.query ?? '')}">
      </label>
    </div>
    <ul class="tx-list" id="tx-list">
      ${list || '<li class="empty">Tidak ada transaksi yang cocok. Ubah saringan atau kata kunci.</li>'}
    </ul>
    <p class="insight">${rows.length} transaksi ditampilkan.</p>
  </section>`;
}

// Mengubah satu transaksi lewat kotak dialog peramban (prompt), lalu simpan.
export function editTransaction(state, id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return 'Transaksi tidak ditemukan.';
  const note = window.prompt('Keterangan baru:', t.note);
  if (note === null) return '';
  const amountText = window.prompt('Jumlah baru (Rp, angka saja):', String(t.amount));
  if (amountText === null) return '';
  const amount = Number(amountText.replaceAll(/[^0-9]/g, ''));
  if (!note.trim() || !Number.isFinite(amount) || amount <= 0) return 'Perubahan dibatalkan: isian tidak valid.';
  t.note = note.trim();
  t.amount = amount;
  return `Transaksi diubah menjadi “${t.note}” ${rupiah(t.amount)}.`;
}
