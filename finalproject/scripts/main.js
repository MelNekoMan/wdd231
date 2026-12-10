import { fetchDiagnostics } from "./api.js";
import { getSavedIds } from "./storage.js";
import { renderDiagnosticCards, updateSavedCounter } from "./ui.js";

let allDiagnostics = [];
let activeFilter = "all";
let searchQuery = "";
let showSavedOnly = false;

const gridContainer = document.querySelector("#diagnostic-grid");
const statusText = document.querySelector("#results-status");
const searchForm = document.querySelector("#quick-search-form");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".ap-filter-btn");
const benchFilterBtn = document.querySelector("#bench-ap-filter-btn");

function applyFiltersAndRender() {
  const savedIds = getSavedIds();

  const filtered = allDiagnostics.filter((item) => {
    if (showSavedOnly && !savedIds.includes(item.id)) {
      return false;
    }

    if (activeFilter === "DTC" && item.type !== "DTC") return false;
    if (activeFilter === "Sensor" && item.type !== "Sensor") return false;
    if (activeFilter === "Critical" && item.severity !== "Critical") return false;

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchCode = item.code.toLowerCase().includes(q);
      const matchName = item.name.toLowerCase().includes(q);
      const matchSystem = item.system.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      return matchCode || matchName || matchSystem || matchSummary;
    }

    return true;
  });

  if (statusText) {
    const scopeLabel = showSavedOnly ? "saved Workshop Bench items" : "diagnostic records";
    statusText.textContent = `Showing ${filtered.length} of ${allDiagnostics.length} ${scopeLabel}.`;
  }

  renderDiagnosticCards(filtered, gridContainer, () => {
    applyFiltersAndRender();
  });
}

async function initHomePage() {
  updateSavedCounter();

  try {
    allDiagnostics = await fetchDiagnostics();
    applyFiltersAndRender();
  } catch (error) {
    if (statusText) {
      statusText.textContent = "Unable to load diagnostic database. Please refresh or check your connection.";
    }
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      searchQuery = searchInput.value;
      applyFiltersAndRender();
    });

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      applyFiltersAndRender();
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      applyFiltersAndRender();
    });
  });

  if (benchFilterBtn) {
    benchFilterBtn.addEventListener("click", () => {
      showSavedOnly = !showSavedOnly;
      benchFilterBtn.classList.toggle("active", showSavedOnly);
      benchFilterBtn.setAttribute("aria-pressed", String(showSavedOnly));
      applyFiltersAndRender();
    });
  }
}

initHomePage();