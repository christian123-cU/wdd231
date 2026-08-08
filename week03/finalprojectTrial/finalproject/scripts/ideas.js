// ---- Ideas directory page logic ----
import { fetchHustles } from './modules/data-service.js';

const SAVED_KEY = 'juakaziSavedIds';

const filterBar = document.querySelector('#filterBar');
const resultsMeta = document.querySelector('#resultsMeta');
const grid = document.querySelector('#hustleGrid');
const errorBox = document.querySelector('#errorMessage');
const savedOnlyToggle = document.querySelector('#savedOnlyToggle');

const modalOverlay = document.querySelector('#modalOverlay');
const modalContent = document.querySelector('#modalContent');
const modalCloseBtn = document.querySelector('#modalCloseBtn');

let allHustles = [];
let activeCategory = 'All';
let lastFocusedElement = null;

function getSavedIds() {
  const stored = localStorage.getItem(SAVED_KEY);
  return stored ? JSON.parse(stored) : [];
}

function setSavedIds(ids) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

function toggleSaved(id) {
  const saved = getSavedIds();
  const index = saved.indexOf(id);
  if (index === -1) {
    saved.push(id);
  } else {
    saved.splice(index, 1);
  }
  setSavedIds(saved);
  return getSavedIds();
}

function buildFilterChips(hustles) {
  const categories = [...new Set(hustles.map((h) => h.category))].sort();
  const allCategories = ['All', ...categories];

  filterBar.innerHTML = allCategories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-chip"
        data-category="${cat}"
        aria-pressed="${cat === activeCategory}">
        ${cat}
      </button>`
    )
    .join('');

  filterBar.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.category;
      filterBar.querySelectorAll('.filter-chip').forEach((c) => {
        c.setAttribute('aria-pressed', String(c === chip));
      });
      renderGrid();
    });
  });
}

function cardTemplate(hustle, isSaved) {
  return `
    <article class="hustle-card" data-id="${hustle.id}">
      <div class="hustle-card-top">
        <img src="images/icons/${hustle.icon}.svg" alt="" loading="lazy" width="40" height="40">
        <div>
          <span class="badge">${hustle.costTier} to start</span>
          <h3>${hustle.name}</h3>
        </div>
      </div>
      <dl>
        <dt>Skill</dt><dd>${hustle.skill}</dd>
        <dt>Platform</dt><dd>${hustle.platform}</dd>
        <dt>Est. income</dt><dd>${hustle.incomeEstimate}</dd>
      </dl>
      <div class="card-actions">
        <button type="button" class="btn btn-secondary details-btn" data-id="${hustle.id}">
          View details
        </button>
        <button
          type="button"
          class="btn btn-outline save-btn"
          data-id="${hustle.id}"
          aria-pressed="${isSaved}"
          style="border-color:var(--line); color:var(--teal);">
          ${isSaved ? '★ Saved' : '☆ Save'}
        </button>
      </div>
    </article>
  `;
}

function renderGrid() {
  const savedIds = getSavedIds();

  let visible = activeCategory === 'All'
    ? allHustles
    : allHustles.filter((h) => h.category === activeCategory);

  if (savedOnlyToggle.checked) {
    visible = visible.filter((h) => savedIds.includes(h.id));
  }

  resultsMeta.textContent = `Showing ${visible.length} of ${allHustles.length} ideas`;

  if (visible.length === 0) {
    grid.innerHTML = '';
    grid.insertAdjacentHTML(
      'afterend',
      '<p class="empty-state" id="emptyState">No ideas match right now — try a different filter or uncheck "saved only."</p>'
    );
    return;
  }

  document.querySelector('#emptyState')?.remove();

  grid.innerHTML = visible
    .map((hustle) => cardTemplate(hustle, savedIds.includes(hustle.id)))
    .join('');

  grid.querySelectorAll('.details-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.id), btn));
  });

  grid.querySelectorAll('.save-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const updatedSaved = toggleSaved(id);
      const nowSaved = updatedSaved.includes(id);
      btn.setAttribute('aria-pressed', String(nowSaved));
      btn.textContent = nowSaved ? '★ Saved' : '☆ Save';
      if (savedOnlyToggle.checked) renderGrid();
    });
  });
}

function openModal(id, triggerEl) {
  const hustle = allHustles.find((h) => h.id === id);
  if (!hustle) return;

  lastFocusedElement = triggerEl;

  modalContent.innerHTML = `
    <span class="badge">${hustle.category}</span>
    <h2>${hustle.name}</h2>
    <p>${hustle.description}</p>
    <dl>
      <dt>Startup cost</dt><dd>${hustle.cost}</dd>
      <dt>Skill needed</dt><dd>${hustle.skill}</dd>
      <dt>Where to start</dt><dd>${hustle.platform}</dd>
      <dt>Time commitment</dt><dd>${hustle.timeCommitment}</dd>
      <dt>Estimated income</dt><dd>${hustle.incomeEstimate}</dd>
      <dt>Difficulty</dt><dd>${hustle.difficulty}</dd>
    </dl>
  `;

  modalOverlay.classList.add('open');
  modalOverlay.setAttribute('aria-hidden', 'false');
  modalCloseBtn.focus();
  document.addEventListener('keydown', handleModalKeydown);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.removeEventListener('keydown', handleModalKeydown);
  if (lastFocusedElement) lastFocusedElement.focus();
}

function handleModalKeydown(event) {
  if (event.key === 'Escape') closeModal();
}

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) closeModal();
});
savedOnlyToggle.addEventListener('change', renderGrid);

async function init() {
  try {
    allHustles = await fetchHustles();

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category');
    const availableCategories = [...new Set(allHustles.map((h) => h.category))];
    if (requestedCategory && availableCategories.includes(requestedCategory)) {
      activeCategory = requestedCategory;
    }

    buildFilterChips(allHustles);
    renderGrid();
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  }
}

init();
