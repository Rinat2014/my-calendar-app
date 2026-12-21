// src/components/EventFormModal.jsx
import { useState, useEffect } from 'react';
import { isValidDate, toISODate, fromISODate } from '../utils/date';

export default function EventFormModal({ initial, onClose, onSave }) {
  const isEdit = Boolean(initial);

  const [date, setDate] = useState(initial ? toISODate(initial.date) : '');
  const [time, setTime] = useState(initial?.time ?? '09:30'); 
  const [address, setAddress] = useState(initial?.address ?? '');
  const [days, setDays] = useState(initial ? String(initial.days) : '1');
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date) return setError('Укажите дату');
    const dateStr = fromISODate(date);
    if (!isValidDate(dateStr)) return setError('Некорректная дата');
    if (!time) return setError('Укажите время');
    if (!address.trim()) return setError('Укажите адрес');
    const ds = Number(days);
    if (!Number.isInteger(ds) || ds < 1) return setError('Количество дней — целое число от 1');

    onSave({
      date: dateStr,
      time,
      address: address.trim(),
      days: ds,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {isEdit ? 'Редактировать адрес' : 'Новый адрес'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Дата</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Время</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Адрес</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
              placeholder="ул. Ленина 10 - 5, 3эт"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Количество дней</label>
            <input
              type="number"
              min="1"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {isEdit ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}