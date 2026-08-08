// ---- Data service module ----
// Fetches the hustle ideas data source and hands back parsed JSON,
// or throws a friendly error the caller can display in the UI.

const DATA_URL = './data/hustles.json';

export async function fetchHustles() {
  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`Data source responded with status ${response.status}`);
    }

    const hustles = await response.json();
    return hustles;
  } catch (error) {
    // Re-throw with a message safe to show directly to the user.
    throw new Error(
      'We could not load the hustle ideas right now. Please check your connection and try again.'
    );
  }
}
