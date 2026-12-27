// src/utils/storage.js
const STORAGE_KEY = 'events';
const ARCHIVE_KEY = 'archived_events';

export function isValidEvent(e) {
  return (
    e != null &&
    typeof e === 'object' &&
    typeof e.date === 'string' &&
    /^\d{2}\.\d{2}\.\d{4}$/.test(e.date) &&
    typeof e.time === 'string' &&
    typeof e.address === 'string' &&
    e.address.trim().length > 0 &&
    typeof e.days === 'number' &&
    Number.isFinite(e.days) &&
    e.days >= 1
  );
}

export function normalizeEvents(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter(isValidEvent)
    .map((e) => ({
      date: e.date,
      time: e.time,
      address: e.address.trim(),
      days: Math.floor(e.days),
      client: typeof e.client === 'string' ? e.client.trim() : '',
      phones: Array.isArray(e.phones)
        ? e.phones.map((p) => String(p).trim()).filter(Boolean)
        : [],
    }));
}

function loadFromKey(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return normalizeEvents(parsed);
  } catch {
    return [];
  }
}

function saveToKey(key, events) {
  try {
    localStorage.setItem(key, JSON.stringify(events));
  } catch (e) {
    console.warn(`Не удалось сохранить в localStorage (${key})`, e);
  }
}

export function loadEvents() {
  return loadFromKey(STORAGE_KEY);
}

export function saveEvents(events) {
  saveToKey(STORAGE_KEY, events);
}

export function loadArchivedEvents() {
  return loadFromKey(ARCHIVE_KEY);
}

export function saveArchivedEvents(events) {
  saveToKey(ARCHIVE_KEY, events);
}