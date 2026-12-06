import {
  getWatchList,
  getWatchById,
  addWatchItem,
  updateWatchItem,
  deleteWatchItem
} from './data/state.js';
import { generateId, validateForm } from './utils/helpers.js';
import { simulateServerDelay } from './utils/asyncSim.js';
import { renderTable, renderErrors, showStatus, hideStatus } from './ui/render.js';

const form = document.querySelector('#watch-form');
const formTitle = document.querySelector('#form-title');
const itemIdInput = document.querySelector('#item-id');
const categoryInput = document.querySelector('#category');
const titleInput = document.querySelector('#title');
const genreInput = document.querySelector('#genre');
const ratingInput = document.querySelector('#rating');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const filterSelect = document.querySelector('#filter-category');
const tbody = document.querySelector('#watch-tbody');

const refreshUI = () => {
  const currentFilter = filterSelect.value;
  const data = getWatchList(currentFilter);
  renderTable(data, tbody);
};

const resetFormMode = () => {
  form.reset();
  itemIdInput.value = '';
  formTitle.textContent = 'Tambah Tontonan';
  submitBtn.textContent = 'Simpan';
  cancelBtn.classList.add('hidden');
  renderErrors({});
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    category: categoryInput.value,
    title: titleInput.value.trim(),
    genre: genreInput.value.trim(),
    rating: Number(ratingInput.value)
  };

  const { isValid, errors } = validateForm(payload);
  renderErrors(errors);
  if (!isValid) return;

  try {
    showStatus('Menyimpan data ke server...');
    submitBtn.disabled = true;

    await simulateServerDelay(payload, 600);

    const editId = Number(itemIdInput.value);
    if (editId) {
      updateWatchItem({ id: editId, ...payload });
    } else {
      addWatchItem({ id: generateId(), ...payload });
    }

    resetFormMode();
    refreshUI();
    hideStatus();
  } catch (err) {
    showStatus(err.message, true);
  } finally {
    submitBtn.disabled = false;
  }
});

tbody.addEventListener('click', async (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains('btn-edit')) {
    const item = getWatchById(id);
    if (!item) return;

    itemIdInput.value = item.id;
    categoryInput.value = item.category;
    titleInput.value = item.title;
    genreInput.value = item.genre;
    ratingInput.value = item.rating;

    formTitle.textContent = 'Edit Tontonan';
    submitBtn.textContent = 'Update';
    cancelBtn.classList.remove('hidden');
    renderErrors({});
  }

  if (e.target.classList.contains('btn-delete')) {
    try {
      showStatus('Menghapus data...');
      await simulateServerDelay({ id }, 400);
      deleteWatchItem(id);
      refreshUI();
      hideStatus();
    } catch (err) {
      showStatus(err.message, true);
    }
  }
});

cancelBtn.addEventListener('click', resetFormMode);
filterSelect.addEventListener('change', refreshUI);

const initApp = async () => {
  try {
    showStatus('Memuat daftar tontonan...');
    await simulateServerDelay(true, 500);
    refreshUI();
    hideStatus();
  } catch (err) {
    showStatus('Gagal memuat data awal.', true);
  }
};

initApp();