import React, { useState, useEffect } from 'react';
import { useCalendar } from '../context/CalendarContext';
import { ChevronLeft, ChevronRight, Moon, Sun, Monitor, Clock } from 'lucide-react';
import { format, addMonths, subMonths, addWeeks, subWeeks, addDays, subDays } from 'date-fns';

export default function Header() {
  const { 
    currentDate, setCurrentDate, 
    view, setView, 
    isDarkMode, setIsDarkMode,
    isPremiumMode, setIsPremiumMode
  } = useCalendar();

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevious = () => {
    if (view === 'month') setCurrentDate(subMonths(currentDate, 1));
    else if (view === 'week') setCurrentDate(subWeeks(currentDate, 1));
    else setCurrentDate(subDays(currentDate, 1));
  };

  const handleNext = () => {
    if (view === 'month') setCurrentDate(addMonths(currentDate, 1));
    else if (view === 'week') setCurrentDate(addWeeks(currentDate, 1));
    else setCurrentDate(addDays(currentDate, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <header className="header">
      <div className="header-actions">
        <button className="btn" onClick={handleToday}>Today</button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="icon-btn" onClick={handlePrevious}><ChevronLeft size={20} /></button>
          <button className="icon-btn" onClick={handleNext}><ChevronRight size={20} /></button>
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', minWidth: '200px' }}>
          {format(currentDate, view === 'day' ? 'MMMM d, yyyy' : 'MMMM yyyy')}
        </h2>
      </div>

      <div className="header-actions">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', opacity: 0.8, marginRight: '16px' }}>
          <Clock size={16} />
          <span>{format(time, 'hh:mm:ss a')}</span>
        </div>

        <div className="view-toggles">
          {['month', 'week', 'day'].map(v => (
            <button 
              key={v}
              className={`view-btn ${view === v ? 'active' : ''}`}
              onClick={() => setView(v)}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '16px', borderLeft: '1px solid var(--c-border)', paddingLeft: '16px', marginLeft: '8px' }}>
          <div className="toggle-wrapper" onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
            <div className={`toggle-switch ${isDarkMode ? 'active' : ''}`}>
              <div className="toggle-knob"></div>
            </div>
          </div>
          <div className="toggle-wrapper" onClick={() => setIsPremiumMode(!isPremiumMode)}>
            <Monitor size={16} />
            <div className={`toggle-switch ${isPremiumMode ? 'active' : ''}`}>
              <div className="toggle-knob"></div>
            </div>
            <span style={{ fontSize: '0.8rem' }}>Premium</span>
          </div>
        </div>
      </div>
    </header>
  );
}
