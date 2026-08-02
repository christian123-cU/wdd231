// ===========================================================
// Nairobi Chamber of Commerce — Discover page behavior
// Handles: building the 8 discover cards from JSON-style data,
// and the localStorage last-visit message.
// Shared header/nav/theme/footer behavior lives in site.js.
// ===========================================================

import { discoverItems } from "../data/discoverData.mjs";

const gridEl = document.querySelector("#discoverGrid");
const modalEl = document.querySelector("#discoverModal");
const modalImgEl = document.querySelector("#discoverModalImg");
const modalTitleEl = document.querySelector("#discoverModalTitle");
const modalAddressEl = document.querySelector("#discoverModalAddress");
const modalDescriptionEl = document.querySelector("#discoverModalDescription");
const modalCloseEl = modalEl?.querySelector(".modal-close");

// ---- Build a single card -----------------------------------
function createDiscoverCard(item, index) {
  const card = document.createElement("article");
  card.className = `discover-card item-${index + 1}`;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = `images/${item.image}`;
  img.alt = item.name;
  img.width = 300;
  img.height = 200;
  img.setAttribute("loading", "lazy");
  figure.appendChild(img);

  const body = document.createElement("div");
  body.className = "discover-card-body";

  const heading = document.createElement("h2");
  heading.textContent = item.name;

  const address = document.createElement("address");
  address.textContent = item.address;

  const description = document.createElement("p");
  description.className = "item-description";
  description.textContent = item.description;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "card-link";
  button.textContent = "Learn more";
  button.addEventListener("click", () => openDiscoverModal(item));

  body.append(heading, address, description, button);
  card.append(figure, body);

  return card;
}

// ---- Render all 8 cards --------------------------------------
function displayDiscoverItems(items) {
  gridEl.innerHTML = "";
  items.forEach((item, index) => gridEl.appendChild(createDiscoverCard(item, index)));
}

displayDiscoverItems(discoverItems);

// ---- Shared "Learn more" dialog -------------------------------
function openDiscoverModal(item) {
  if (!modalEl) return;
  modalImgEl.src = `images/${item.image}`;
  modalImgEl.alt = item.name;
  modalTitleEl.textContent = item.name;
  modalAddressEl.textContent = item.address;
  modalDescriptionEl.textContent = item.description;
  modalEl.showModal();
}

modalCloseEl?.addEventListener("click", () => modalEl.close());

modalEl?.addEventListener("click", (event) => {
  if (event.target === modalEl) {
    modalEl.close();
  }
});

// ---------------------------------------------------------------
// Last-visit message (localStorage)
// ---------------------------------------------------------------
const visitMessageEl = document.querySelector("#visitMessage");
const visitMessageTextEl = document.querySelector("#visitMessageText");
const visitMessageCloseEl = document.querySelector("#visitMessageClose");

const ONE_DAY_MS = 1000 * 60 * 60 * 24;

function buildVisitMessage() {
  const lastVisit = localStorage.getItem("discoverLastVisit");
  const now = Date.now();

  let message;

  if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsed = now - Number(lastVisit);

    if (elapsed < ONE_DAY_MS) {
      message = "Back so soon! Awesome!";
    } else {
      const days = Math.floor(elapsed / ONE_DAY_MS);
      const unit = days === 1 ? "day" : "days";
      message = `You last visited ${days} ${unit} ago.`;
    }
  }

  localStorage.setItem("discoverLastVisit", String(now));
  return message;
}

if (visitMessageEl && visitMessageTextEl) {
  visitMessageTextEl.textContent = buildVisitMessage();

  visitMessageCloseEl?.addEventListener("click", () => {
    visitMessageEl.classList.add("is-hidden");
  });
}
