// src/components/Navbar.jsx
import { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Закрытие по клику вне навбара + Esc
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
    }`;

  const links = (
    <>
      <NavLink to="/" className={linkClass} end onClick={() => setOpen(false)}>
        Главная
      </NavLink>
      <NavLink to="/news" className={linkClass} onClick={() => setOpen(false)}>
        Новости
      </NavLink>
      <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
        О программе
      </NavLink>
    </>
  );

  return (
    <div ref={wrapperRef}>
      {/* Шапка всегда сверху */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between relative">
          <span className="text-xl font-bold text-blue-600">My Calendar App</span>

          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
          >
            {open ? (
              // Крестик
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Бургер
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Десктоп: выпадающая панель */}
          {open && (
            <div className="hidden sm:block absolute top-full right-6 mt-2 w-64 bg-white shadow-lg rounded-lg border border-gray-200 p-2">
              <nav className="flex flex-col gap-1">{links}</nav>
            </div>
          )}
        </div>
      </header>

      {/* Мобилка: полноэкранное меню */}
      {open && (
        <div className="sm:hidden fixed inset-0 z-40 bg-white pt-20 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-2">{links}</nav>
        </div>
      )}
    </div>
  );
}