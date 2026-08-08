// ---- Confirmation page logic ----
const summaryBox = document.querySelector('#submissionSummary');
const fallback = document.querySelector('#noSubmission');

// Read the submitted data straight from the URL Search Params
// (form.js submits via GET, so every field arrives as ?name=...&email=...)
const params = new URLSearchParams(window.location.search);
const requiredFields = ['name', 'email', 'skill', 'budget', 'type', 'message', 'submittedAt'];
const hasSubmission = requiredFields.every((field) => params.has(field) && params.get(field) !== '');

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

if (hasSubmission) {
  const data = Object.fromEntries(requiredFields.map((field) => [field, params.get(field)]));
  const typeLabel = data.type === 'suggest' ? 'Requesting a personalized suggestion' : 'Submitting a hustle idea';

  summaryBox.innerHTML = `
    <div class="summary-grid">
      <dl>
        <dt>Name</dt><dd>${escapeHtml(data.name)}</dd>
        <dt>Email</dt><dd>${escapeHtml(data.email)}</dd>
        <dt>Strongest skill</dt><dd>${escapeHtml(data.skill)}</dd>
        <dt>Starting budget</dt><dd>${escapeHtml(data.budget)}</dd>
      </dl>
      <dl>
        <dt>Request type</dt><dd>${escapeHtml(typeLabel)}</dd>
        <dt>Message</dt><dd>${escapeHtml(data.message)}</dd>
        <dt>Submitted</dt><dd>${escapeHtml(data.submittedAt)}</dd>
      </dl>
    </div>
  `;
  summaryBox.hidden = false;
  fallback.hidden = true;
} else {
  summaryBox.hidden = true;
  fallback.hidden = false;
}
