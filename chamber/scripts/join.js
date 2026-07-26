// ===========================================================
// Nairobi Chamber of Commerce — Join page behavior
// Handles: hidden timestamp field + membership benefit modals.
// Shared header/nav/theme/footer behavior lives in site.js.
// ===========================================================

// ---- Hidden timestamp field ----------------------------------
// Records the exact date/time the form was loaded by the user.
const timestampField = document.querySelector("#timestamp");
if (timestampField) {
  timestampField.value = new Date().toString();
}

// ---- Membership benefit modals --------------------------------
const modalTriggers = document.querySelectorAll("[data-modal-target]");

modalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.querySelector(`#${trigger.dataset.modalTarget}`);
    if (modal) {
      modal.showModal();
    }
  });
});

const modals = document.querySelectorAll(".benefits-modal");

modals.forEach((modal) => {
  // Close button inside each modal
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.close());
  }

  // Clicking the backdrop (outside the modal content) closes it
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
});
