// src/utils/date.js
const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

// '02.12.2026' → { day: 2, month: 11, year: 2026 }
// month — 0-indexed, как в Date.getMonth()
export function parseDate(str) {
  const [d, m, y] = str.split('.').map(Number);
  return { day: d, month: m - 1, year: y };
}

// '02.12.2026' → '2 декабря 2026'
export function formatDate(str) {
  const { day, month, year } = parseDate(str);
  return `${day} ${MONTHS_GENITIVE[month]} ${year}`;
}

// Проверка, что строка — реальная дата в формате DD.MM.YYYY
export function isValidDate(str) {
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(str)) return false;
  const { day, month, year } = parseDate(str);
  const dt = new Date(year, month, day);
  return (
    dt.getFullYear() === year &&
    dt.getMonth() === month &&
    dt.getDate() === day
  );
}

export function toISODate(str) {
  const [d, m, y] = str.split('.');
  return `${y}-${m}-${d}`;
}

export function fromISODate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}