// src/utils/storage.js
// Manejador seguro y desacoplado de persistencia offline en localStorage

const STORAGE_KEYS = {
  ACTIVE_LEVEL: 'nic_manual_active_level',
  PROGRESS: 'nic_manual_progress', // { [unitId]: { completed: boolean, score: number, lastAttemptDate: string } }
  BOOKMARKS: 'nic_manual_bookmarks', // [normaId / unitId]
  STUDY_STATS: 'nic_manual_stats' // { streakDays, lastVisit }
};

export function getActiveLevel() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_LEVEL);
    return saved === 'avanzado' || saved === 'carrera' ? saved : 'basico';
  } catch (e) {
    return 'basico';
  }
}

export function setActiveLevel(level) {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_LEVEL, level);
  } catch (e) {
    console.error("Error saving active level:", e);
  }
}

export function getAllProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function getUnitProgress(unitId) {
  try {
    if (!unitId) return { completed: false, score: null, lastAttemptDate: null };
    const all = getAllProgress();
    const unit = all[unitId];
    return unit && typeof unit === 'object' && !Array.isArray(unit)
      ? unit
      : { completed: false, score: null, lastAttemptDate: null };
  } catch (e) {
    return { completed: false, score: null, lastAttemptDate: null };
  }
}

export function saveUnitReadingCompleted(unitId) {
  try {
    const all = getAllProgress();
    const current = all[unitId] || {};
    all[unitId] = {
      ...current,
      completed: true,
      lastReadDate: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(all));
    return all[unitId];
  } catch (e) {
    console.error("Error saving reading progress:", e);
  }
}

export function saveQuizScore(unitId, scorePercentage) {
  try {
    const all = getAllProgress();
    const current = all[unitId] || {};
    all[unitId] = {
      ...current,
      completed: true, // Si presentó la evaluación, la unidad también se marca leída
      score: scorePercentage,
      lastAttemptDate: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(all));
    return all[unitId];
  } catch (e) {
    console.error("Error saving quiz score:", e);
  }
}

export function getBookmarks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

export function toggleBookmark(id) {
  try {
    const current = getBookmarks();
    let updated;
    if (current.includes(id)) {
      updated = current.filter(item => item !== id);
    } else {
      updated = [...current, id];
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Error toggling bookmark:", e);
    return [];
  }
}

export function resetAllProgress() {
  try {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.BOOKMARKS);
  } catch (e) {
    console.error("Error resetting progress:", e);
  }
}
