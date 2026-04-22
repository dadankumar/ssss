import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CalendarGrid from './components/CalendarGrid';
import EventModal from './components/EventModal';
import { useCalendar } from './context/CalendarContext';

function AppContent() {
  const { isDarkMode, isPremiumMode } = useCalendar();

  return (
    <div className={`app-container ${isDarkMode ? 'dark-mode' : ''} ${isPremiumMode ? 'premium-mode' : ''}`}>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <Header />
          <CalendarGrid />
        </main>
      </div>
      <EventModal />
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
