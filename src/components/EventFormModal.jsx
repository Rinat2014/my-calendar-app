// src/components/EventFormModal.jsx
import { useState, useEffect } from 'react';
import { isValidDate, toISODate, fromISODate } from '../utils/date';

export default function EventFormModal({ initial, onClose, onSave }) {
  const isEdit = Boolean(initial);

  const [date, setDate] = useState(initial ? toISODate(initial.date) : '');
  const [time, setTime] = useState(initial?.time ?? '09:30');
  const [address, setAddress] = useState(initial?.address ?? '');
  const [days, setDays] = useState(initial ? String(initial.days) : '1');
  const [client, setClient] = useState(initial?.client ?? '');
  const [phones, setPhones] = useState(
    initial?.phones?.length ? initial.phones : ['']
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handlePhoneChange = (index, value) => {
    setPhones((prev) => prev.map((p, i) => (i === index ? value : p)));
  };

  const handleAddPhone = () => {
    setPhones((prev) => [...prev, '']);
  };

  const handleRemovePhone = (index) => {
    setPhones((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : ['']
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date) return setError('Укажите дату');
    const dateStr = fromISODate(date);
    if (!isValidDate(dateStr)) return setError('Некорректная дата');
    if (!time) return setError('Укажите время');
    if (!address.trim()) return setError('Укажите адрес');
    const ds = Number(days);
    if (!Number.isInteger(ds) || ds < 1) {
      return setError('Количество дней — целое число от 1');
    }

    const cleanedPhones = phones.map((p) => p.trim()).filter(Boolean);

    onSave({
      date: dateStr,
      time,
      address: address.trim(),
      days: ds,
      client: client.trim(),
      phones: cleanedPhones,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-5 my-auto">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {isEdit ? 'Редактировать адрес' : 'Новый адрес'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Клиент</label>
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
              placeholder="Иванов Иван Иванович"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm text-gray-600">Телефон</label>
              <button
                type="button"
                onClick={handleAddPhone}
                className="text-xs text-blue-600 hover:underline"
              >
                + ещё телефон
              </button>
            </div>

            <div className="space-y-2">
              {phones.map((phone, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(index, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:outline-none"
                    placeholder="+7 999 123-45-67"
                  />
                  {phones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemovePhone(index)}
                      className="px-2.5 rounded-lg border border-gray-300 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                      aria-label="Удалить телефон"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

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
            <label className="block text-sm text-gray-600 mb-1">
              Количество дней
            </label>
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