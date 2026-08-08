// ---- Confirmation page logic ----
const SUBMISSION_KEY = 'juakaziSubmission';

const summaryBox = document.querySelector('#submissionSummary');
const fallback = document.querySelector('#noSubmission');

const stored = localStorage.getItem(SUBMISSION_KEY);

if (stored) {
  const data = JSON.parse(stored);
  const typeLabel = data.type === 'suggest' ? 'Requesting a personalized suggestion' : 'Submitting a hustle idea';

  summaryBox.innerHTML = `
    <dl>
      <dt>Name</dt><dd>${data.name}</dd>
      <dt>Email</dt><dd>${data.email}</dd>
      <dt>Strongest skill</dt><dd>${data.skill}</dd>
      <dt>Starting budget</dt><dd>${data.budget}</dd>
      <dt>Request type</dt><dd>${typeLabel}</dd>
      <dt>Message</dt><dd>${data.message}</dd>
      <dt>Submitted</dt><dd>${data.submittedAt}</dd>
    </dl>
  `;
  summaryBox.hidden = false;
  fallback.hidden = true;
} else {
  summaryBox.hidden = true;
  fallback.hidden = false;
}
