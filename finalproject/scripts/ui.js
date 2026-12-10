import { isItemSaved, toggleSavedId, getSavedIds } from "./storage.js";

export function updateSavedCounter() {
  const countEl = document.querySelector("#saved-count");
  if (countEl) {
    countEl.textContent = getSavedIds().length;
  }
}

export function renderDiagnosticCards(items, container, onSaveChange = null) {
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="ap-empty-state">
        <p>No matching diagnostic records found. Try adjusting your search or filter criteria.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map((item, index) => {
      const saved = isItemSaved(item.id);
      const severityClass = item.severity.toLowerCase();
      const delay = Math.min(index * 60, 480);

      return `
        <article class="diag-card" data-id="${item.id}" style="animation-delay: ${delay}ms;">
          <div class="card-top">
            <span class="mono-badge">${item.code}</span>
            <span class="severity-tag ${severityClass}">${item.severity}</span>
          </div>
          <h3 class="ap-title-card">${item.name}</h3>
          <p class="card-meta"><strong>System:</strong> ${item.system} &bull; <strong>Type:</strong> ${item.type}</p>
          <p class="card-voltage"><strong>Signal Range:</strong> <span class="mono-inline">${item.voltage_range}</span></p>
          <p class="card-summary">${item.summary}</p>
          <div class="card-actions">
            <button type="button" class="specs-btn" data-action="view" data-id="${item.id}">
              View Specs
            </button>
            <button type="button" class="save-btn ${saved ? "is-saved" : ""}" data-action="save" data-id="${item.id}" aria-pressed="${saved}">
              ${saved ? "★ Saved" : "☆ Save"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  container.onclick = (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    const targetItem = items.find((entry) => entry.id === id);
    if (!targetItem) return;

    if (action === "view") {
      openSpecModal(targetItem, onSaveChange);
    } else if (action === "save") {
      const nowSaved = toggleSavedId(id);
      button.classList.toggle("is-saved", nowSaved);
      button.setAttribute("aria-pressed", String(nowSaved));
      button.textContent = nowSaved ? "★ Saved" : "☆ Save";
      updateSavedCounter();
      if (typeof onSaveChange === "function") {
        onSaveChange();
      }
    }
  };
}

export function openSpecModal(item, onSaveChange = null) {
  const modal = document.querySelector("#spec-modal");
  const codeEl = document.querySelector("#modal-code");
  const titleEl = document.querySelector("#modal-title");
  const bodyEl = document.querySelector("#dialog-body");
  const saveBtn = document.querySelector("#modal-save-btn");
  const closeBtn = document.querySelector("#close-modal-btn");
  const doneBtn = document.querySelector("#modal-done-btn");

  if (!modal || !bodyEl) return;

  codeEl.textContent = item.code;
  titleEl.textContent = item.name;

  bodyEl.innerHTML = `
    <dl class="spec-list">
      <dt>Classification &amp; System</dt>
      <dd>${item.type} &mdash; ${item.system} (Severity: <strong>${item.severity}</strong>)</dd>

      <dt>Expected Electrical Signal / Reference</dt>
      <dd><span class="mono-inline">${item.voltage_range}</span></dd>

      <dt>Technical Summary</dt>
      <dd>${item.summary}</dd>

      <dt>Common Vehicle Symptoms</dt>
      <dd>${item.symptoms}</dd>

      <dt>Digital Multimeter Testing Procedure</dt>
      <dd>${item.multimeter_test}</dd>
    </dl>
  `;

  const syncModalSaveButton = () => {
    const saved = isItemSaved(item.id);
    saveBtn.textContent = saved ? "Remove from Workshop Bench" : "Save to Workshop Bench";
  };

  syncModalSaveButton();

  saveBtn.onclick = () => {
    toggleSavedId(item.id);
    syncModalSaveButton();
    updateSavedCounter();
    if (typeof onSaveChange === "function") {
      onSaveChange();
    }
  };

  const closeModal = () => modal.close();
  closeBtn.onclick = closeModal;
  doneBtn.onclick = closeModal;

  modal.onclick = (event) => {
    if (event.target === modal) {
      closeModal();
    }
  };

  modal.showModal();
}