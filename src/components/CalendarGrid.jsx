import React from 'react';
import { useCalendar } from '../context/CalendarContext';
import { 
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, isSameMonth, isSameDay, isToday, addDays, 
  startOfDay, endOfDay, eachHourOfInterval
} from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function CalendarGrid() {
  const { currentDate, view, events, isPremiumMode, updateEvent } = useCalendar();

  const handleDayClick = (day) => {
    document.dispatchEvent(new CustomEvent('open-event-modal', { detail: { date: day } }));
  };

  const handleEventClick = (e, event) => {
    e.stopPropagation();
    document.dispatchEvent(new CustomEvent('open-event-modal', { detail: { event } }));
  };

  const handleDragStart = (e, event) => {
    e.dataTransfer.setData('eventId', event.id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, day) => {
    e.preventDefault();
    const eventId = e.dataTransfer.getData('eventId');
    if (eventId) {
      updateEvent(eventId, { date: format(day, 'yyyy-MM-dd') });
    }
  };

  const getEventsForDay = (day) => {
    return events.filter(e => isSameDay(new Date(e.date), day));
  };

  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days = eachDayOfInterval({ start: startDate, end: endDate });
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <div className="calendar-grid">
        <div className="calendar-header">
          {weekDays.map(d => <div key={d} className="calendar-header-cell">{d}</div>)}
        </div>
        <div className="calendar-body">
          {days.map((day, i) => {
            const dayEvents = getEventsForDay(day);
            return (
              <div 
                key={i} 
                className={`calendar-cell ${!isSameMonth(day, monthStart) ? 'inactive' : ''}`}
                onClick={() => handleDayClick(day)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, day)}
              >
                <div className={`date-number ${isToday(day) ? 'today' : ''}`}>
                  {format(day, 'd')}
                </div>
                <div style={{ flex: 1, overflowY: 'auto' }}>
                  {dayEvents.map(ev => (
                    <div 
                      key={ev.id} 
                      className={`event-item event-${ev.category}`}
                      onClick={(e) => handleEventClick(e, ev)}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ev)}
                      title={ev.title}
                    >
                      {ev.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const startDate = startOfWeek(currentDate);
    const endDate = endOfWeek(currentDate);
    const days = eachDayOfInterval({ start: startDate, end: endDate });
    
    return (
      <div className="calendar-grid" style={{ overflowY: 'auto' }}>
        <div className="calendar-header">
          {days.map(d => (
            <div key={d.toString()} className="calendar-header-cell" style={{ display: 'flex', flexDirection: 'column' }}>
              <span>{format(d, 'EEE')}</span>
              <span className={`date-number ${isToday(d) ? 'today' : ''}`} style={{ alignSelf: 'center', marginTop: '4px' }}>
                {format(d, 'd')}
              </span>
            </div>
          ))}
        </div>
        <div className="calendar-body" style={{ gridAutoRows: 'minmax(200px, 1fr)' }}>
          {days.map((day, i) => {
            const dayEvents = getEventsForDay(day);
            return (
              <div 
                key={i} 
                className="calendar-cell"
                onClick={() => handleDayClick(day)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, day)}
              >
                <div style={{ flex: 1, overflowY: 'auto' }}>
                  {dayEvents.map(ev => (
                    <div 
                      key={ev.id} 
                      className={`event-item event-${ev.category}`}
                      onClick={(e) => handleEventClick(e, ev)}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ev)}
                    >
                      {ev.time && <span style={{ marginRight: '4px', opacity: 0.8 }}>{ev.time}</span>}
                      {ev.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const hours = eachHourOfInterval({
      start: startOfDay(currentDate),
      end: endOfDay(currentDate)
    });
    const dayEvents = getEventsForDay(currentDate);

    return (
      <div className="calendar-grid card" style={{ overflowY: 'auto', display: 'block', padding: '16px' }}>
        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {format(currentDate, 'EEEE')} 
          <span className={`date-number ${isToday(currentDate) ? 'today' : ''}`} style={{ display: 'inline-flex' }}>
            {format(currentDate, 'd')}
          </span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--c-border)' }}>
          {hours.map(hour => {
            const hourString = format(hour, 'HH');
            const eventsInHour = dayEvents.filter(ev => ev.time && ev.time.startsWith(hourString));
            return (
              <div key={hour.toString()} style={{ display: 'flex', background: 'var(--c-bg)', minHeight: '60px' }}>
                <div style={{ width: '60px', padding: '8px', textAlign: 'right', fontSize: '0.8rem', opacity: 0.7, borderRight: '1px solid var(--c-border)' }}>
                  {format(hour, 'h a')}
                </div>
                <div 
                  style={{ flex: 1, padding: '8px', position: 'relative' }}
                  className={isPremiumMode ? 'premium-cell-hover' : ''}
                  onClick={() => handleDayClick(currentDate)}
                >
                  {eventsInHour.map(ev => (
                    <div 
                      key={ev.id} 
                      className={`event-item event-${ev.category}`}
                      style={{ padding: '8px', marginBottom: '4px' }}
                      onClick={(e) => handleEventClick(e, ev)}
                    >
                      <strong>{ev.time}</strong> - {ev.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {/* Events without time in day view */}
          {dayEvents.filter(ev => !ev.time).length > 0 && (
             <div style={{ display: 'flex', background: 'var(--c-bg)', minHeight: '60px' }}>
               <div style={{ width: '60px', padding: '8px', textAlign: 'right', fontSize: '0.8rem', opacity: 0.7, borderRight: '1px solid var(--c-border)' }}>
                 All Day
               </div>
               <div style={{ flex: 1, padding: '8px' }}>
                  {dayEvents.filter(ev => !ev.time).map(ev => (
                    <div 
                      key={ev.id} 
                      className={`event-item event-${ev.category}`}
                      style={{ padding: '8px', marginBottom: '4px' }}
                      onClick={(e) => handleEventClick(e, ev)}
                    >
                      {ev.title}
                    </div>
                  ))}
               </div>
             </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (view === 'month') return renderMonthView();
    if (view === 'week') return renderWeekView();
    if (view === 'day') return renderDayView();
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentDate.toString() + view}
        initial={isPremiumMode ? { opacity: 0, y: 10 } : { opacity: 1 }}
        animate={{ opacity: 1, y: 0 }}
        exit={isPremiumMode ? { opacity: 0, y: -10 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
      >
        {renderContent()}
      </motion.div>
    </AnimatePresence>
  );
}
