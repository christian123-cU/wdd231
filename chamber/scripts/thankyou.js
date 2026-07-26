// ===========================================================
// Nairobi Chamber of Commerce — Thank You page behavior
// Reads the values submitted via the join.html form (GET method
// appends them to the URL query string) and displays them.
// Shared header/nav/theme/footer behavior lives in site.js.
// ===========================================================

const params = new URLSearchParams(window.location.search);

/**
 * Formats a raw timestamp string (from the hidden field) into a
 * friendlier, locale-aware date/time string. Falls back to the
 * raw value if it can't be parsed.
 */
function formatTimestamp(raw) {
  if (!raw) return null;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleString(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  });
}

/**
 * Sets the text content of an element by id, falling back to an
 * em dash placeholder if the value is missing.
 */
function setField(id, value) {
  const el = document.querySelector(`#${id}`);
  if (el) {
    el.textContent = value && value.trim() !== "" ? value : "—";
  }
}

setField("outFirstName", params.get("firstName"));
setField("outLastName", params.get("lastName"));
setField("outEmail", params.get("email"));
setField("outMobilePhone", params.get("mobilePhone"));
setField("outBusinessName", params.get("businessName"));
setField("outTimestamp", formatTimestamp(params.get("timestamp")));
