const STORAGE_KEY = 'spliteasy-week1-data';

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.members) || !Array.isArray(parsed.expenses)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Could not save SplitEasy data:', error);
  }
}

export function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}