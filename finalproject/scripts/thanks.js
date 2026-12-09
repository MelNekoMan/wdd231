const summaryContainer = document.querySelector("#submission-summary");

if (summaryContainer) {
  const params = new URLSearchParams(window.location.search);

  const fullname = params.get("fullname") || "Not provided";
  const email = params.get("email") || "Not provided";
  const vehicle = params.get("vehicle") || "Not provided";
  const dtc = params.get("dtc") ? params.get("dtc").toUpperCase() : "None specified";
  const subsystem = params.get("subsystem") || "General";
  const priority = params.get("priority") || "Standard Inspection";
  const notes = params.get("notes") || "No additional notes";

  summaryContainer.innerHTML = `
    <dt>Submitted By</dt>
    <dd>${fullname} (${email})</dd>

    <dt>Vehicle</dt>
    <dd>${vehicle}</dd>

    <dt>Primary DTC Code</dt>
    <dd><span class="mono-inline">${dtc}</span></dd>

    <dt>Affected Subsystem &amp; Priority</dt>
    <dd>${subsystem} &mdash; <strong>${priority}</strong></dd>

    <dt>Observed Symptoms &amp; Readings</dt>
    <dd>${notes}</dd>
  `;
}