const STORAGE_KEY = "autopulse_workshop_bench";

export function getSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
}

export function toggleSavedId(id) {
  const saved = getSavedIds();
  const exists = saved.includes(id);

  const updated = exists
    ? saved.filter((savedId) => savedId !== id)
    : [...saved, id];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Error writing to localStorage:", error);
  }

  return !exists;
}

export function isItemSaved(id) {
  return getSavedIds().includes(id);
}