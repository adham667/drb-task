import React from 'react';
import type { Route } from '../../interfaces/route.ts';
import type { Driver } from '../../interfaces/driver';
import './Calendar.css';

interface CalendarProps {
  routes: Route[];
  drivers: Driver[];
}

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days: Date[] = [];
  for (let d = 1; d <= lastDay.getDate(); d++) {
    // Construct date in local time and zero out time portion
    const date = new Date(year, month, d, 0, 0, 0, 0);
    date.setHours(12, 0, 0, 0); // Set to noon to avoid timezone issues
    days.push(date);
  }
  return days;
}

const Calendar: React.FC<CalendarProps> = ({ routes, drivers }) => {
  const today = new Date();
  const [month, setMonth] = React.useState(today.getMonth());
  const [year, setYear] = React.useState(today.getFullYear());
  const days = getMonthDays(year, month);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function formatDate(date: Date) {
    // Format as yyyy-mm-dd in local time
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function prevMonth() {
    setMonth(m => (m === 0 ? 11 : m - 1));
    if (month === 0) setYear(y => y - 1);
  }
  function nextMonth() {
    setMonth(m => (m === 11 ? 0 : m + 1));
    if (month === 11) setYear(y => y + 1);
  }

  // Pad start of month
  const firstDayOfWeek = days[0].getDay();
  const paddedDays = [
    ...Array(firstDayOfWeek).fill(null),
    ...days
  ];
  while (paddedDays.length % 7 !== 0) paddedDays.push(null);

  // Modal state
  const [modalDate, setModalDate] = React.useState<string | null>(null);

  // Details for modal
  const modalRoutes = modalDate ? routes.filter(r => r.date === modalDate) : [];
  const modalAvailableDrivers = modalDate ? drivers.filter(driver => {
    const unavailable = (driver.unavailableDates || []).includes(modalDate) || routes.some(r => r.date === modalDate && r.assignedTo === driver.name);
    return !unavailable;
  }) : [];
  const modalUnavailableDrivers = modalDate ? drivers.filter(driver => !modalAvailableDrivers.includes(driver)) : [];

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={prevMonth}>&lt;</button>
        <span>{new Date(year, month, 1).toLocaleString('default', { month: 'long' })} {year}</span>
        <button onClick={nextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid">
        {weekDays.map(day => (
          <div key={day} className="calendar-weekday">{day}</div>
        ))}
        {paddedDays.map((date, idx) => {
          if (!date) return <div key={idx} className="calendar-day empty" style={{ cursor: 'default', background: 'transparent', boxShadow: 'none', border: 'none' }} />;
          const iso = formatDate(date);
          const dayRoutes = routes.filter(r => r.date === iso);
          const availableDrivers = drivers.filter(driver => {
            const unavailable = (driver.unavailableDates || []).includes(iso) || routes.some(r => r.date === iso && r.assignedTo === driver.name);
            return !unavailable;
          });
          return (
            <div key={idx} className="calendar-day" onClick={() => setModalDate(iso)}>
              <div className="calendar-day-label">{date.getDate()}</div>
              <div className="calendar-summary">
                <span>Routes: {dayRoutes.length}</span>
                <span>Available Drivers: {availableDrivers.length}</span>
              </div>
            </div>
          );
        })}
      </div>
      {/* Modal for day details */}
      {modalDate && (
        <div className="calendar-modal-overlay">
          <div className="calendar-modal">
            <h3>Details for {modalDate}</h3>
            <div><strong>Routes ({modalRoutes.length}):</strong></div>
            {modalRoutes.length === 0 ? <div>No routes</div> : (
              <ul>
                {modalRoutes.map(route => (
                  <li key={route.id}>{route.name} - {route.assignedTo ? `Assigned to ${route.assignedTo}` : 'Unassigned'}</li>
                ))}
              </ul>
            )}
            <div style={{ marginTop: 12 }}><strong>Available Drivers ({modalAvailableDrivers.length}):</strong></div>
            {modalAvailableDrivers.length === 0 ? <div>None</div> : (
              <ul>
                {modalAvailableDrivers.map(driver => (
                  <li key={driver.id}>{driver.name}</li>
                ))}
              </ul>
            )}
            <div style={{ marginTop: 12 }}><strong>Unavailable Drivers ({modalUnavailableDrivers.length}):</strong></div>
            {modalUnavailableDrivers.length === 0 ? <div>None</div> : (
              <ul>
                {modalUnavailableDrivers.map(driver => (
                  <li key={driver.id}>{driver.name}</li>
                ))}
              </ul>
            )}
            <button className="calendar-modal-close" onClick={() => setModalDate(null)} style={{ marginTop: 16 }}>Close</button>
          </div>
          <div className="calendar-modal-backdrop" onClick={() => setModalDate(null)} />
        </div>
      )}
    </div>
  );
};

export default Calendar;
