// src/components/EventCard.jsx
import { useState, useRef, useEffect } from 'react';
import { formatDate } from '../utils/date';

function toTelHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function buildCopyText(data) {
  const { date, time, address, days, client, phones = [] } = data;
  const lines = [];

  if (client && client.trim()) {
    lines.push(`Клиент: ${client.trim()}`);
  }

  phones.forEach((p) => {
    if (p.trim()) lines.push(`Телефон: ${p.trim()}`);
  });

  lines.push(`Дата: ${formatDate(date)}`);
  lines.push(`Время: ${time}`);
  lines.push(`Адрес: ${address}`);
  lines.push(`Дней: ${days}`);

  return lines.join('\n');
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // переходим к фолбэку
    }
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function EventCard({ data, onEdit, onDelete, onArchive }) {
  const { date, time, address, days, client, phones = [] } = data;
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const closeAndRun = (fn) => {
    setMenuOpen(false);
    fn?.(data);
  };

  const handleCopy = async () => {
    const text = buildCopyText(data);
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-1.5 mb-3">
        <p className="text-base font-semibold text-gray-900 flex-1">
          {formatDate(date)}
        </p>

        <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
          {days}
        </span>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
            aria-label="Меню карточки"
            aria-expanded={menuOpen}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="5" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="12" cy="19" r="1.8" />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30 text-sm">
              {onArchive && (
                <button
                  onClick={() => closeAndRun(onArchive)}
                  className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Выполнено
                </button>
              )}
              {onEdit && (
                <button
                  onClick={() => closeAndRun(onEdit)}
                  className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Редактировать
                </button>
              )}
              <button
                onClick={() => closeAndRun(handleCopy)}
                className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Копировать
              </button>

              <div className="my-1 border-t border-gray-200" />

              {onDelete && (
                <button
                  onClick={() => closeAndRun(onDelete)}
                  className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 transition-colors"
                >
                  Удалить
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <dl className="space-y-1.5 text-sm">
        <div className="flex items-start gap-2">
          <dt className="text-gray-500 w-16 shrink-0">Клиент</dt>
          <dd className="text-gray-900 font-medium">{client || '—'}</dd>
        </div>

        <div className="flex items-start gap-2">
          <dt className="text-gray-500 w-16 shrink-0">Телефон</dt>
          <dd className="text-gray-900 font-medium flex flex-col gap-0.5">
            {phones.length > 0 ? (
              phones.map((phone, i) => (
                <a
                  key={i}
                  href={toTelHref(phone)}
                  className="text-blue-600 hover:underline break-all"
                >
                  {phone}
                </a>
              ))
            ) : (
              '—'
            )}
          </dd>
        </div>

        <div className="flex items-center gap-2">
          <dt className="text-gray-500 w-16 shrink-0">Время</dt>
          <dd className="text-gray-900 font-medium">{time}</dd>
        </div>

        <div className="flex items-start gap-2">
          <dt className="text-gray-500 w-16 shrink-0">Адрес</dt>
          <dd className="text-gray-900 font-medium">{address}</dd>
        </div>
      </dl>

      {copied && (
        <p className="text-xs text-green-600 mt-2 text-right">Скопировано</p>
      )}
    </article>
  );
}