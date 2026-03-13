import {
  DAYS,
  getDaysInMonth,
  getEventsForCell,
  getFirstDayOfMonth,
  isEventStart,
} from "./calendarUtils";

export default function MonthGrid({ year, month, events }) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrev = getDaysInMonth(year, month - 1 < 0 ? 11 : month - 1);

  // build 6-week grid
  const cells = [];
  // prev month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, current: false, type: "prev" });
  }
  // current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true, type: "cur" });
  }
  // next month leading days
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, current: false, type: "next" });
  }

  const rows = [];
  for (let r = 0; r < 6; r++) {
    rows.push(cells.slice(r * 7, r * 7 + 7));
  }

  const today = new Date();

  return (
    <div className="flex-1">
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 dark:border-slate-800">
        {DAYS.map((day) => (
          <div
            key={day}
            className="py-3 text-center text-[11px] font-semibold text-gray-400 tracking-wider dark:text-slate-400"
          >
            {day}
          </div>
        ))}
      </div>
      {/* Rows */}
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-7" style={{ minHeight: "100px" }}>
          {row.map((cell, cellIndex) => {
            const isToday =
              cell.current &&
              today.getFullYear() === year &&
              today.getMonth() === month &&
              today.getDate() === cell.day;

            const cellEvents = cell.current ? getEventsForCell(events, year, month, cell.day) : [];

            return (
              <div
                key={cellIndex}
                className={`border-b border-r border-gray-100 p-1 relative overflow-hidden dark:border-slate-800 ${
                  !cell.current
                    ? "bg-gray-50/60 dark:bg-slate-800/40"
                    : "bg-white dark:bg-slate-900"
                } ${cellIndex === 0 ? "border-l" : ""}`}
                style={{ minHeight: "100px" }}
              >
                {/* hatching for out-of-month */}
                {!cell.current && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, transparent, transparent 8px, rgba(0,0,0,0.025) 8px, rgba(0,0,0,0.025) 9px)",
                    }}
                  />
                )}
                <div className="flex justify-end pr-1 pt-0.5">
                  <span
                    className={`text-[12px] font-medium w-6 h-6 flex items-center justify-center rounded-full ${
                      isToday
                        ? "bg-blue-500 text-white"
                        : cell.current
                        ? "text-gray-700 dark:text-slate-200"
                        : "text-gray-300 dark:text-slate-600"
                    }`}
                  >
                    {cell.day}
                  </span>
                </div>
                {/* Events */}
                <div className="mt-0.5 flex flex-col gap-0.5">
                  {cellEvents.map((event) => (
                    <div
                      key={event.id}
                      className="text-[10.5px] font-medium px-1.5 py-0.5 rounded truncate"
                      style={{
                        background: event.bgLight,
                        color: event.color,
                        borderLeft: isEventStart(event, year, month, cell.day)
                          ? `3px solid ${event.color}`
                          : "none",
                        marginLeft: isEventStart(event, year, month, cell.day) ? "0" : "0",
                      }}
                    >
                      {isEventStart(event, year, month, cell.day) ? event.title : ""}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
