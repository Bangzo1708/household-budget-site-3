// Dompet Keluarga: router hash dan pengikat semua halaman.
// Rute: #/ dasbor, #/transaksi, #/anggaran, #/tabungan, #/tagihan.
// Setiap perubahan data disimpan ke localStorage lalu halaman dirender ulang.
// window.__shotReady bernilai true setelah halaman selesai dirender,
// supaya skrip screenshot tahu kapan menangkap layar.

import { loadState, newId, resetState, saveState } from './data.js';
import { dashboardView } from './views-dashboard.js';
import { editTransaction, transactionsView } from './views-transactions.js';
import { budgetsView, editBudget } from './views-budgets.js';
import { addFunds, createGoal, goalsView } from './views-goals.js';
import { billsView, createBill, payBill } from './views-bills.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];
let state = loadState();

// Saringan dan pencarian transaksi dipertahankan selama sesi berjalan.
const txUi = { filter: 'semua', query: '' };

const ROUTES = {
  '/': () => dashboardView(state),
  '/transaksi': () => transactionsView(state, txUi),
  '/anggaran': () => budgetsView(state),
  '/tabungan': () => goalsView(state),
  '/tagihan': () => billsView(state),
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : '/';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  app.innerHTML = ROUTES[route]();
  for (const link of navLinks) {
    link.classList.toggle('active', link.dataset.route === route);
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = `${route === '/' ? 'Dasbor' : route.slice(1, 2).toUpperCase() + route.slice(2)} | Dompet Keluarga`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerenderWithMessage(message) {
  saveState(state);
  render();
  if (message) {
    const slot = document.querySelector('[role="status"]');
    if (slot) slot.textContent = message;
  }
}

// ---- Aksi tombol: ubah, hapus, tandai lunas, tambah dana, ubah batas ----
app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'delete') {
    const t = state.transactions.find((x) => x.id === id);
    if (t && window.confirm(`Hapus transaksi “${t.note}”?`)) {
      state.transactions = state.transactions.filter((x) => x.id !== id);
      rerenderWithMessage('Transaksi dihapus.');
    }
    return;
  }
  if (action === 'edit') rerenderWithMessage(editTransaction(state, id));
  if (action === 'edit-budget') rerenderWithMessage(editBudget(state, id));
  if (action === 'add-funds') rerenderWithMessage(addFunds(state, id));
  if (action === 'pay-bill') rerenderWithMessage(payBill(state, id));
});

// ---- Kirim formulir: transaksi, tujuan, tagihan, dan reset data ----
app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'tx-form') {
    const amount = Number(data.get('amount'));
    const note = String(data.get('note') ?? '').trim();
    const date = String(data.get('date') ?? '');
    if (!note || !date || !Number.isFinite(amount) || amount <= 0) {
      document.getElementById('tx-form-message').textContent = 'Isi tanggal, keterangan, dan jumlah dengan benar.';
      return;
    }
    state.transactions.push({
      id: newId('t'),
      date,
      note,
      category: String(data.get('category')),
      amount,
      kind: String(data.get('kind')),
    });
    rerenderWithMessage(`Transaksi “${note}” tersimpan.`);
  }
  if (form.id === 'goal-form') rerenderWithMessage(createGoal(state, data));
  if (form.id === 'bill-form') rerenderWithMessage(createBill(state, data));
});

// ---- Saringan dan pencarian transaksi: render ulang tanpa memuat ulang ----
app.addEventListener('change', (event) => {
  if (event.target.id === 'tx-filter') {
    txUi.filter = event.target.value;
    render();
  }
});
app.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    txUi.query = event.target.value;
    const list = document.getElementById('tx-list');
    if (list) {
      // Render ulang hanya daftarnya agar kursor di kotak cari tidak lompat.
      const view = transactionsView(state, txUi);
      const temp = document.createElement('div');
      temp.innerHTML = view;
      const fresh = temp.querySelector('#tx-list');
      if (fresh) list.innerHTML = fresh.innerHTML;
      const count = temp.querySelector('.insight');
      const oldCount = document.querySelector('#tx-list + .insight');
      if (count && oldCount) oldCount.textContent = count.textContent;
    }
  }
});

// ---- Reset data contoh dari footer ----
document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Kembalikan semua data ke contoh awal Keluarga Santoso?')) {
    state = resetState();
    txUi.filter = 'semua';
    txUi.query = '';
    render();
  }
});

window.addEventListener('hashchange', render);
render();
