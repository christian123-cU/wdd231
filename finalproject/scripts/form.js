// ---- Contact / request form logic ----
const form = document.querySelector('#requestForm');

function showError(fieldWrapper, message) {
  fieldWrapper.classList.add('invalid');
  const errorEl = fieldWrapper.querySelector('.error-text');
  if (errorEl) errorEl.textContent = message;
}

function clearError(fieldWrapper) {
  fieldWrapper.classList.remove('invalid');
}

function validateForm(data) {
  let isValid = true;

  const nameWrap = document.querySelector('#nameField');
  const emailWrap = document.querySelector('#emailField');
  const skillWrap = document.querySelector('#skillField');
  const budgetWrap = document.querySelector('#budgetField');
  const typeWrap = document.querySelector('#typeField');
  const messageWrap = document.querySelector('#messageField');

  [nameWrap, emailWrap, skillWrap, budgetWrap, typeWrap, messageWrap].forEach(clearError);

  if (!data.name.trim()) {
    showError(nameWrap, 'Please enter your name.');
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    showError(emailWrap, 'Please enter a valid email address.');
    isValid = false;
  }

  if (!data.skill) {
    showError(skillWrap, 'Please select your strongest skill.');
    isValid = false;
  }

  if (!data.budget) {
    showError(budgetWrap, 'Please choose a starting budget.');
    isValid = false;
  }

  if (!data.type) {
    showError(typeWrap, 'Please choose what you need.');
    isValid = false;
  }

  if (!data.message.trim()) {
    showError(messageWrap, 'Tell us a little more so we can help.');
    isValid = false;
  }

  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const data = {
    name: formData.get('name') || '',
    email: formData.get('email') || '',
    skill: formData.get('skill') || '',
    budget: formData.get('budget') || '',
    type: formData.get('type') || '',
    message: formData.get('message') || '',
    submittedAt: new Date().toLocaleString(),
  };

  if (!validateForm(data)) return;

  // Hand the validated data off to the confirmation page via URL Search Params
  const params = new URLSearchParams(data);
  window.location.href = `form-action.html?${params.toString()}`;
});
