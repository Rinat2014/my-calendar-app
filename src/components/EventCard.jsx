// src/components/EventCard.jsx
import { formatDate } from '../utils/date';

function toTelHref(phone) {
  // Оставляем только цифры и ведущий плюс
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export default function EventCard({ data, onEdit, onDelete }) {
  const { date, time, address, days, client, phones = [] } = data;

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-1 mb-3">
        <p className="text-base font-semibold text-gray-900 flex-1">
          {formatDate(date)}
        </p>
        <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
          {days}
        </span>
        <button
          onClick={() => onEdit(data)}
          className="p-1 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors shrink-0"
          aria-label="Редактировать"
          title="Редактировать"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3zM4 20h16"
            />
          </svg>
        </button>
        <button
          onClick={() => onDelete(data)}
          className="p-1 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
          aria-label="Удалить"
          title="Удалить"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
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
    </article>
  );
}