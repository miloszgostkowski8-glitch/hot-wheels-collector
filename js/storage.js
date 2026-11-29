const STORAGE_PREFIX = "hw-collector-";

export function saveData(key, data) {
  try {
    localStorage.setItem(
      STORAGE_PREFIX + key,
      JSON.stringify(data)
    );
    return true;
  } catch (error) {
    console.error("Błąd zapisywania danych:", error);
    return false;
  }
}

export function loadData(key, fallback = []) {
  try {
    const saved = localStorage.getItem(STORAGE_PREFIX + key);

    if (saved === null) return fallback;

    return JSON.parse(saved);
  } catch (error) {
    console.error("Błąd odczytu danych:", error);
    return fallback;
  }
}

export function removeData(key) {
  localStorage.removeItem(STORAGE_PREFIX + key);
}

export function clearAllData() {
  Object.keys(localStorage)
    .filter(key => key.startsWith(STORAGE_PREFIX))
    .forEach(key => localStorage.removeItem(key));
}

export function exportAllData() {
  const result = {};

  Object.keys(localStorage)
    .filter(key => key.startsWith(STORAGE_PREFIX))
    .forEach(key => {
      const name = key.replace(STORAGE_PREFIX, "");

      try {
        result[name] = JSON.parse(localStorage.getItem(key));
      } catch {
        result[name] = null;
      }
    });

  return result;
}
