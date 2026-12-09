const DATA_URL = "data/diagnostics.json";

export async function fetchDiagnostics() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch diagnostic records:", error);
    throw error;
  }
}