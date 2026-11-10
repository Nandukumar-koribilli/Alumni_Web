import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function UpcomingEventsPage({ onNavigate }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rsvpForm, setRsvpForm] = useState({
    name: '',
    email: '',
    phone: '',
    graduationYear: '',
    guestsCount: 1,
  });
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [rsvpLoading, setRsvpLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.getEvents()
      .then((res) => {
        if (!isMounted) return;
        const data = res.data || [];
        const upcoming = Array.isArray(data)
          ? data.filter(e => e.status === 'upcoming' || new Date(e.date) >= new Date())
          : [];
        setEvents(upcoming.length > 0 ? upcoming : (Array.isArray(data) ? data : []));
      })
      .catch((err) => {
        console.error('Failed to load events:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, []);

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    setRsvpLoading(true);
    try {
      await api.rsvpEvent(selectedEvent._id, rsvpForm);
      setRsvpSuccess(true);
      setTimeout(() => {
        setSelectedEvent(null);
        setRsvpSuccess(false);
        setRsvpForm({ name: '', email: '', phone: '', graduationYear: '', guestsCount: 1 });
      }, 2000);
    } catch (err) {
      alert(err.message || 'RSVP submission error. Please try again.');
    } finally {
      setRsvpLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return { day: '—', month: 'EVT' };
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      return { day: String(d.getDate()).padStart(2, '0'), month: months[d.getMonth()], year: d.getFullYear() };
    } catch {
      return { day: '—', month: 'EVT' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0a192f] via-[#0f2d57] to-[#1a365d] p-8 sm:p-10 text-white shadow-xl border border-cyan-500/20">
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-800">
              GVP EVENTS &amp; MEETS
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Upcoming Alumni Gatherings &amp; Reunions
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Reconnect with old classmates, network with distinguished alumni, attend thought-leadership summits, and celebrate college milestones.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('previous-events')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition"
            >
              ← View Past Event Archives
            </button>
            <button
              onClick={() => onNavigate('events-sponsors')}
              className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold border border-cyan-400/30 transition"
            >
              Event Sponsors &amp; Partners →
            </button>
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 mb-3" />
            Loading upcoming events…
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
            <p className="text-lg font-bold text-slate-700">No upcoming events right now</p>
            <p className="text-sm mt-1">Check back soon or explore our previous event gallery!</p>
            <button
              onClick={() => onNavigate('previous-events')}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0a192f] text-cyan-400 text-xs font-bold"
            >
              View Previous Events
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const dateInfo = formatDate(event.date);
              const imgUrl = (event.images && event.images[0]) || '/home-gallery/home-3.webp';

              return (
                <div
                  key={event._id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="relative h-48 bg-slate-900 overflow-hidden">
                    <img
                      src={imgUrl}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-md text-center border border-slate-100">
                      <span className="block text-xs font-black text-cyan-700">{dateInfo.month}</span>
                      <span className="block text-lg font-black text-slate-900 leading-none">{dateInfo.day}</span>
                    </div>
                    {event.type && (
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-[11px] font-bold text-white uppercase tracking-wider">
                        {event.type}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span className="truncate">{event.location || 'Gayatri Campus, Visakhapatnam'}</span>
                      </div>
                      {event.time && (
                        <div className="flex items-center gap-2">
                          <span>⏰</span>
                          <span>{event.time}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedEvent(event)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0a192f] to-[#132743] hover:from-[#132743] hover:to-[#1a365d] text-cyan-400 font-bold text-xs tracking-wider uppercase transition shadow cursor-pointer"
                    >
                      Reserve / RSVP Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* RSVP Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl font-bold p-2"
              >
                ✕
              </button>

              <p className="text-xs font-bold uppercase tracking-wider text-cyan-600">Event RSVP</p>
              <h2 className="text-xl font-black text-slate-900 mt-1">{selectedEvent.title}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {selectedEvent.date ? new Date(selectedEvent.date).toLocaleDateString() : 'Upcoming'} • {selectedEvent.location || 'GVPIHLR'}
              </p>

              {rsvpSuccess ? (
                <div className="my-8 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-lg font-bold text-emerald-800">RSVP Confirmed!</h3>
                  <p className="text-xs text-slate-500">We have registered your details for this event.</p>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      required
                      value={rsvpForm.name}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      required
                      value={rsvpForm.email}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, email: e.target.value })}
                      placeholder="name@example.com"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Phone</label>
                      <input
                        type="tel"
                        value={rsvpForm.phone}
                        onChange={(e) => setRsvpForm({ ...rsvpForm, phone: e.target.value })}
                        placeholder="+91 9876543210"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Graduation Year</label>
                      <input
                        type="number"
                        value={rsvpForm.graduationYear}
                        onChange={(e) => setRsvpForm({ ...rsvpForm, graduationYear: e.target.value })}
                        placeholder="e.g. 2018"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Number of Attendees / Guests</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={rsvpForm.guestsCount}
                      onChange={(e) => setRsvpForm({ ...rsvpForm, guestsCount: Number(e.target.value) })}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={rsvpLoading}
                    className="w-full mt-4 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition shadow-lg shadow-cyan-600/20 disabled:opacity-50"
                  >
                    {rsvpLoading ? 'Registering…' : 'Confirm RSVP'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
