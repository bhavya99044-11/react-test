export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  // 0=Sun,1=Mon... convert to Mon-first (0=Mon,6=Sun)
  const d = new Date(year, month, 1).getDay();
  return (d + 6) % 7;
}

export function toYMD(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getEventsForCell(events, year, month, day) {
  const cellDate = toYMD(year, month, day);
  return events.filter((event) => cellDate >= event.date && cellDate <= event.endDate);
}

export function isEventStart(event, year, month, day) {
  return event.date === toYMD(year, month, day);
}
