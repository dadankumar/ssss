import React from 'react';
import { useCalendar } from '../context/CalendarContext';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns';

export default function Sidebar() {
  const { currentDate, setCurrentDate, events } = useCalendar();

  // Mini Calendar logic
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const days = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  return (
    <aside className="sidebar">
      <button className="btn" style={{ width: '100%', padding: '12px' }} onClick={() => document.dispatchEvent(new CustomEvent('open-event-modal'))}>
        + Create Event
      </button>

      <div className="mini-calendar card" style={{ padding: '16px' }}>
        <h3 style={{ marginBottom: '16px', textAlign: 'center' }}>
          {format(currentDate, 'MMMM yyyy')}
        </h3>
        <div className="mini-calendar-header">
          {['S','M','T','W','T','F','S'].map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>
        <div className="mini-calendar-body">
          {days.map((day, i) => {
            const isActive = isSameMonth(day, monthStart);
            const isSelected = isSameDay(day, currentDate);
            const isTodayDate = isToday(day);
            return (
              <div 
                key={i} 
                className={`mini-cell ${!isActive ? 'inactive' : ''} ${isTodayDate ? 'today' : ''}`}
                style={{ fontWeight: isSelected ? 'bold' : 'normal', background: isSelected && !isTodayDate ? 'rgba(0,0,0,0.1)' : '' }}
                onClick={() => setCurrentDate(day)}
              >
                {format(day, dateFormat)}
              </div>
            );
          })}
        </div>
      </div>

      <div className="upcoming-events card" style={{ padding: '16px', flex: 1 }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Upcoming Events</h3>
        {upcomingEvents.length === 0 ? (
          <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>No upcoming events.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {upcomingEvents.map(ev => (
              <div key={ev.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: `var(--color-${ev.category})` }}></div>
                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{ev.title}</span>
                </div>
                <span style={{ fontSize: '0.8rem', opacity: 0.7, paddingLeft: '16px' }}>
                  {format(new Date(ev.date), 'MMM d, yyyy')} {ev.time && `at ${ev.time}`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
