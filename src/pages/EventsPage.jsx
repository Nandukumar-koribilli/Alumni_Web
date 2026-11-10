import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rsvpForm, setRsvpForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    organization: '',
    message: ''
  });
  const [rsvpStatus, setRsvpStatus] = useState({ loading: false, msg: '', success: false });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.getEvents();
      if (res.data) setEvents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenRsvp = (event) => {
    setSelectedEvent(event);
    setRsvpForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      organization: '',
      message: ''
    });
    setRsvpStatus({ loading: false, msg: '', success: false });
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEvent) return;
    setRsvpStatus({ loading: true, msg: '', success: false });
    try {
      const res = await api.registerForEvent(selectedEvent._id, rsvpForm);
      setRsvpStatus({ loading: false, msg: res.message || 'RSVP Confirmed!', success: true });
      setTimeout(() => {
        setSelectedEvent(null);
      }, 2000);
    } catch (err) {
      setRsvpStatus({ loading: false, msg: err.message || 'RSVP submission failed', success: false });
    }
  };

  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.date) >= now);
  const past = events.filter((e) => new Date(e.date) < now);

  const displayedEvents = activeTab === 'upcoming' ? upcoming : past;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">GVP Gatherings</span>
          <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Events & Reunions</h1>
          <p className="text-xs text-slate-500 mt-1">
            Reconnect with professors, batchmates, and university leadership at on-campus meets and chapter summits.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'upcoming' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Upcoming Events ({upcoming.length})
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'past' ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            Past Gatherings ({past.length})
          </button>
        </div>
      </div>

      {/* Events List */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm animate-pulse">
          ⚡ Fetching scheduled events...
        </div>
      ) : displayedEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedEvents.map((event) => (
            <div
              key={event._id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="h-48 bg-slate-100 relative">
                  <img
                    src={event.banner || (event.images && event.images[0]) || '/images/logos/GVP-Blore-meet-June-2024-1024x828.webp'}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = '/images/logos/gvp-college-seal.jpg'; }}
                  />
                  <div className="absolute top-3 right-3 bg-brand-navy/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                    {event.type}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold">
                    <span>📅 {new Date(event.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3">
                    {event.description}
                  </p>
                  <div className="text-xs text-slate-600 pt-2 space-y-1">
                    <p>📍 <span className="font-medium">{event.location}</span></p>
                    <p>🏛️ Organizer: <span className="font-medium">{event.organizer || 'Alumni Cell'}</span></p>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => handleOpenRsvp(event)}
                  className="w-full py-2.5 bg-brand-navy text-white text-xs font-semibold rounded-xl hover:bg-brand-blue transition shadow-sm"
                >
                  {activeTab === 'upcoming' ? 'Register / RSVP For Event' : 'View Event Summary'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-2">
          <p className="text-base font-bold text-slate-700">No {activeTab} events right now</p>
          <p className="text-xs text-slate-500">Check back soon for new reunion and symposium announcements.</p>
        </div>
      )}

      {/* RSVP Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-200 animate-in fade-in">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 text-lg font-bold"
            >
              ✕
            </button>
            <div className="mb-4">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">RSVP Registration</span>
              <h2 className="text-lg font-bold text-brand-navy mt-1">{selectedEvent.title}</h2>
              <p className="text-xs text-slate-500">
                📅 {new Date(selectedEvent.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })} • 📍 {selectedEvent.location}
              </p>
            </div>

            {rsvpStatus.msg ? (
              <div className={`p-4 rounded-xl text-xs font-medium mb-4 ${
                rsvpStatus.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {rsvpStatus.msg}
              </div>
            ) : null}

            <form onSubmit={handleRsvpSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={rsvpForm.name}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand-navy"
                  placeholder="e.g. Ramesh Varma"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={rsvpForm.email}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand-navy"
                  placeholder="name@alumni.gvp.in"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={rsvpForm.phone}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand-navy"
                    placeholder="+91 9876543210"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Company / Branch</label>
                  <input
                    type="text"
                    value={rsvpForm.organization}
                    onChange={(e) => setRsvpForm({ ...rsvpForm, organization: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand-navy"
                    placeholder="e.g. Google / 2018 CSE"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Note to Organizers (Optional)</label>
                <textarea
                  rows={2}
                  value={rsvpForm.message}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, message: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-brand-navy"
                  placeholder="Any dietary preferences or message..."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={rsvpStatus.loading}
                  className="px-5 py-2 bg-brand-navy text-white rounded-lg text-xs font-bold hover:bg-brand-blue transition disabled:opacity-50"
                >
                  {rsvpStatus.loading ? 'Registering...' : 'Confirm Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
