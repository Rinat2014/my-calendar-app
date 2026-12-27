// src/components/Footer.jsx
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { downloadBackup, readBackupFile } from '../utils/backup';
import { normalizeEvents } from '../utils/storage';

export default function Footer({ events, onImport }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleExport = () => {
    downloadBackup(events);
  };

  const handleImportClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const parsed = await readBackupFile(file);
      if (!Array.isArray(parsed)) {
        throw new Error('Ожидается массив событий');
      }
      const normalized = normalizeEvents(parsed);
      const skipped = parsed.length - normalized.length;

      onImport(normalized);
      setError('');
      setSuccess(
        skipped > 0
          ? `Загружено ${normalized.length}, пропущено ${skipped} некорректных`
          : `Загружено событий: ${normalized.length}`
      );
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setSuccess('');
      setError(err.message);
    }
  };

  return (
    <footer className="max-w-md mx-auto px-4 pb-8 pt-4 mt-4 border-t border-gray-200">
      <div className="flex flex-col gap-2">
        <button
          onClick={handleExport}
          className="w-full py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          Выгрузить
        </button>

        <button
          onClick={handleImportClick}
          className="w-full py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          Загрузить
        </button>

        <Link
          to="/archives"
          className="block w-full py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium text-center hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          Архив
        </Link>

        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {error && <p className="text-sm text-red-600 mt-2 text-center">{error}</p>}
      {success && <p className="text-sm text-green-600 mt-2 text-center">{success}</p>}
    </footer>
  );
}