// src/pages/Archives.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import EventFormModal from '../components/EventFormModal';
import { loadArchivedEvents, saveArchivedEvents } from '../utils/storage';
import { parseDate } from '../utils/date';

export default function Archives() {
  const [archived, setArchived] = useState(() => loadArchivedEvents());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    saveArchivedEvents(archived);
  }, [archived]);

  const sortedArchived = [...archived].sort((a, b) => {
    const da = parseDate(a.date);
    const db = parseDate(b.date);
    return da.year - db.year || da.month - db.month || da.day - db.day;
  });

  const handleSave = (newEvent) => {
    if (editingEvent) {
      setArchived((prev) =>
        prev.map((e) => (e === editingEvent ? newEvent : e))
      );
      setEditingEvent(null);
    }
    setModalOpen(false);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setModalOpen(true);
  };

  const handleDelete = (event) => {
    setArchived((prev) => prev.filter((e) => e !== event));
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingEvent(null);
  };

  return (
    <div className="max-w-md mx-auto px-4 pt-8 pb-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Архив</h1>
        <Link
          to="/"
          className="text-sm text-blue-600 hover:underline"
        >
          ← На главную
        </Link>
      </div>

      {sortedArchived.length === 0 ? (
        <p className="text-center text-gray-500 py-8">
          Архив пуст. Нажмите «Выполнено» в меню карточки, чтобы переместить её сюда.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {sortedArchived.map((event) => (
            <EventCard
              key={`${event.date}-${event.time}-${event.address}`}
              data={event}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {modalOpen && (
        <EventFormModal
          initial={editingEvent}
          onClose={handleModalClose}
          onSave={handleSave}
        />
      )}
    </div>
  );
}