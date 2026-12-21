// src/components/Calendar.jsx
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

export default function Calendar({ year, month, startDays = [], markedDays = [] }) {
  // 0 = понедельник (у JS 0 = воскресенье, поэтому сдвигаем)
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const startSet = new Set(startDays);
  const markedSet = new Set(markedDays);

  // Пустые ячейки до 1-го числа + дни месяца + добивка до полной недели
  const cells = Array(firstWeekday).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <h2 className="text-base font-semibold text-gray-900 mb-3 text-center">
        {MONTHS[month]} {year}
      </h2>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => (
          <div key={i} className="aspect-square flex items-center justify-center">
            {day ? (
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm ${
                  startSet.has(day)
                    ? 'bg-blue-600 text-white font-semibold'   // старт события
                    : markedSet.has(day)
                      ? 'bg-blue-100 text-blue-700'           // последующие дни
                      : 'text-gray-700'                       // обычные дни
                }`}
              >
                {day}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}