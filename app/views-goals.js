// Halaman Tabungan: tujuan menabung keluarga, progres tiap tujuan,
// tambah dana, dan buat tujuan baru.

import { percent, rupiah, rupiahShort } from './format.js';
import { escapeHtml } from './format.js';
import { newId } from './data.js';

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  const cards = state.goals
    .map((g) => {
      const pct = percent(g.saved, g.target);
      const left = g.target - g.saved;
      return `<li class="goal-card">
        <div class="goal-head"><h3>${escapeHtml(g.name)}</h3><span class="goal-pct">${pct}%</span></div>
        <p class="goal-big">${rupiah(g.saved)} <span>dari ${rupiah(g.target)}</span></p>
        <div class="budget-bar big"><span class="fill ok" style="width:${pct}%;background:${g.color}"></span></div>
        <p class="goal-foot">${left > 0 ? `Kurang ${rupiah(left)} lagi` : 'Tercapai! Selamat!'}</p>
        <div class="goal-actions">
          <button type="button" class="btn small primary" data-action="add-funds" data-id="${g.id}">Tambah Dana</button>
        </div>
      </li>`;
    })
    .join('');

  return `<section class="page-head">
    <div>
      <h1>Tujuan Tabungan</h1>
      <p class="subtitle">Terkumpul ${rupiah(totalSaved)} dari target ${rupiah(totalTarget)} (${percent(totalSaved, totalTarget)}%) untuk ${state.goals.length} tujuan keluarga.</p>
    </div>
  </section>

  <section class="kpi-grid">
    <article class="kpi save"><p class="kpi-label">Total Terkumpul</p><p class="kpi-value">${rupiah(totalSaved)}</p><p class="kpi-note">Di semua tujuan tabungan</p></article>
    <article class="kpi left"><p class="kpi-label">Sisa Target</p><p class="kpi-value">${rupiah(totalTarget - totalSaved)}</p><p class="kpi-note">Lagi menuju semua tujuan</p></article>
    <article class="kpi in"><p class="kpi-label">Ditabung Bulan Ini</p><p class="kpi-value">${rupiah(state.savedThisMonth)}</p><p class="kpi-note">Masuk dana darurat</p></article>
  </section>

  <ul class="goal-grid">${cards}</ul>

  <section class="card form-card">
    <h2>Buat Tujuan Baru</h2>
    <form id="goal-form" class="tx-form">
      <label>Nama tujuan<input type="text" name="name" placeholder="Contoh: Motor baru" maxlength="40" required></label>
      <label>Target (Rp)<input type="number" name="target" min="100000" step="50000" placeholder="5000000" required></label>
      <label>Sudah terkumpul (Rp)<input type="number" name="saved" min="0" step="50000" value="0" required></label>
      <button type="submit" class="btn primary">Simpan Tujuan</button>
    </form>
    <p class="form-hint" id="goal-form-message" role="status"></p>
  </section>

  <p class="insight">Dana darurat sudah ${rupiahShort(state.goals[0].saved)} — idealnya 3 kali pengeluaran bulanan, sekitar ${rupiahShort(25000000)}. Terus tambah sedikit demi sedikit tiap gajian.</p>`;
}

// Tambah dana ke satu tujuan lewat dialog peramban.
export function addFunds(state, id) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal) return 'Tujuan tidak ditemukan.';
  const text = window.prompt(`Tambah dana ke “${goal.name}” (Rp, angka saja):`, '100000');
  if (text === null) return '';
  const amount = Number(text.replaceAll(/[^0-9]/g, ''));
  if (!Number.isFinite(amount) || amount <= 0) return 'Perubahan dibatalkan: jumlah tidak valid.';
  goal.saved += amount;
  state.savedThisMonth += amount;
  return `${rupiah(amount)} ditambahkan ke ${goal.name}. Terkumpul sekarang ${rupiah(goal.saved)}.`;
}

export function createGoal(state, formData) {
  const name = String(formData.get('name') ?? '').trim();
  const target = Number(formData.get('target'));
  const saved = Number(formData.get('saved'));
  if (!name || !Number.isFinite(target) || target <= 0 || !Number.isFinite(saved) || saved < 0) {
    return 'Isi nama dan target dengan benar.';
  }
  const colors = ['#2a9d8f', '#e9a23b', '#7b5ea7', '#d95d39', '#3e7cb1', '#d96c9e'];
  state.goals.push({
    id: newId('g'),
    name,
    target,
    saved,
    color: colors[state.goals.length % colors.length],
  });
  return `Tujuan “${name}” dibuat dengan target ${rupiah(target)}.`;
}
