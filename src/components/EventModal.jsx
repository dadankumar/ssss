import React, { useState, useEffect } from 'react';
import { useCalendar } from '../context/CalendarContext';
import { format } from 'date-fns';
import { X, Trash2 } from 'lucide-react';

export default function EventModal() {
  const { addEvent, updateEvent, deleteEvent } = useCalendar();
  const [isOpen, setIsOpen] = useState(false);
  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    time: '',
    category: 'work',
    description: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const handleOpenModal = (e) => {
      const { date, event } = e.detail || {};
      if (event) {
        setEventData(event);
        setEditingId(event.id);
      } else if (date) {
        setEventData({
          title: '',
          date: format(date, 'yyyy-MM-dd'),
          time: '',
          category: 'work',
          description: ''
        });
        setEditingId(null);
      } else {
        setEventData({
          title: '',
          date: format(new Date(), 'yyyy-MM-dd'),
          time: '',
          category: 'work',
          description: ''
        });
        setEditingId(null);
      }
      setIsOpen(true);
    };

    document.addEventListener('open-event-modal', handleOpenModal);
    return () => document.removeEventListener('open-event-modal', handleOpenModal);
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!eventData.title || !eventData.date) return;

    if (editingId) {
      updateEvent(editingId, eventData);
    } else {
      addEvent(eventData);
    }
    setIsOpen(false);
  };

  const handleDelete = () => {
    if (editingId) {
      deleteEvent(editingId);
      setIsOpen(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
            {editingId ? 'Edit Event' : 'New Event'}
          </h2>
          <button className="icon-btn" style={{ border: 'none' }} onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Event Title</label>
            <input 
              type="text" 
              className="form-control" 
              value={eventData.title}
              onChange={e => setEventData({...eventData, title: e.target.value})}
              required
              autoFocus
              placeholder="e.g., Team Meeting"
            />
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Date</label>
              <input 
                type="date" 
                className="form-control" 
                value={eventData.date}
                onChange={e => setEventData({...eventData, date: e.target.value})}
                required
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Time (Optional)</label>
              <input 
                type="time" 
                className="form-control" 
                value={eventData.time}
                onChange={e => setEventData({...eventData, time: e.target.value})}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select 
              className="form-control" 
              value={eventData.category}
              onChange={e => setEventData({...eventData, category: e.target.value})}
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="family">Family</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              className="form-control" 
              rows="3"
              value={eventData.description}
              onChange={e => setEventData({...eventData, description: e.target.value})}
              placeholder="Add details..."
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            {editingId ? (
              <button type="button" className="icon-btn" style={{ borderColor: 'var(--color-work)', color: 'var(--color-work)' }} onClick={handleDelete}>
                <Trash2 size={18} />
              </button>
            ) : <div></div>}
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--c-border)', color: 'inherit' }} onClick={() => setIsOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn">
                {editingId ? 'Save Changes' : 'Create Event'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
