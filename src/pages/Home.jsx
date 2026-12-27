// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import Calendar from '../components/Calendar';
import EventFormModal from '../components/EventFormModal';
import Footer from '../components/Footer';
import {
  loadEvents,
  saveEvents,
  loadArchivedEvents,
  saveArchivedEvents,
} from '../utils/storage';
import { parseDate } from '../utils/date';

const CALENDAR_YEAR = 2026;
const CALENDAR_MONTH = 11;

export default function Home() {
  const [events, setEvents] = useState(() => loadEvents());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const daysInMonth = new Date(CALENDAR_YEAR, CALENDAR_MONTH + 1, 0).getDate();

  const monthEvents = events
    .map((e) => ({ e, d: parseDate(e.date) }))
    .filter(({ d }) => d.month === CALENDAR_MONTH && d.year === CALENDAR_YEAR);

  const startDays = monthEvents.map(({ d }) => d.day);

  const markedSet = new Set();
  monthEvents.forEach(({ e, d }) => {
    for (let i = 0; i < e.days; i++) {
      const day = d.day + i;
      if (day <= daysInMonth) markedSet.add(day);
    }
  });
  const markedDays = [...markedSet];

  const sortedEvents = [...events].sort((a, b) => {
    const da = parseDate(a.date);
    const db = parseDate(b.date);
    return da.year - db.year || da.month - db.month || da.day - db.day;
  });

  const handleSave = (newEvent) => {
    if (editingEvent) {
      setEvents((prev) => prev.map((e) => (e === editingEvent ? newEvent : e)));
      setEditingEvent(null);
    } else {
      setEvents((prev) => [...prev, newEvent]);
    }
    setModalOpen(false);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setModalOpen(true);
  };

  const handleDelete = (event) => {
    setEvents((prev) => prev.filter((e) => e !== event));
  };

  const handleArchive = (event) => {
    setEvents((prev) => prev.filter((e) => e !== event));

    const archived = loadArchivedEvents();
    saveArchivedEvents([...archived, event]);
  };

  const handleImport = (data) => {
    setEvents(data);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingEvent(null);
  };

  return (
    <>
      <div className="max-w-md mx-auto px-4 pt-8 pb-24">
        <div className="mb-6">
          <Calendar
            year={CALENDAR_YEAR}
            month={CALENDAR_MONTH}
            startDays={startDays}
            markedDays={markedDays}
          />
        </div>

        {sortedEvents.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            Список пуст. Добавьте адрес или загрузите бекап.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {sortedEvents.map((event) => (
              <EventCard
                key={`${event.date}-${event.time}-${event.address}`}
                data={event}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onArchive={handleArchive}
              />
            ))}
          </div>
        )}
      </div>

      <Footer events={events} onImport={handleImport} />

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pointer-events-none">
        <div className="flex justify-end">
          <button
            onClick={() => setModalOpen(true)}
            className="pointer-events-auto w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-lg"
            aria-label="Добавить адрес"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>

      {modalOpen && (
        <EventFormModal
          initial={editingEvent}
          onClose={handleModalClose}
          onSave={handleSave}
        />
      )}
    </>
  );
}