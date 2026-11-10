import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminPage({ onNavigate }) {
  const { user, isAdmin } = useAuth();
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({});

  // Tab Data states
  const [alumniRecords, setAlumniRecords] = useState([]);
  const [events, setEvents] = useState([]);
  const [stories, setStories] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    type: 'reunion',
    organizer: 'GVP Alumni Association'
  });

  // New Notice Form State
  const [newNotice, setNewNotice] = useState({ title: '', link: '', important: false });

  // New Story Form State
  const [newStory, setNewStory] = useState({
    name: '',
    batch: '',
    branch: '',
    currentRole: '',
    company: '',
    summary: '',
    story: ''
  });

  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    loadOverview();
  }, []);

  const loadOverview = async () => {
    setLoading(true);
    try {
      const [sumRes, evRes, notRes, contRes] = await Promise.all([
        api.getAlumniSummary().catch(() => ({ data: {} })),
        api.getEvents().catch(() => ({ data: [] })),
        api.getNotifications().catch(() => ({ data: [] })),
        api.getContacts().catch(() => ({ data: [] }))
      ]);
      setSummary(sumRes.data || {});
      setEvents(evRes.data || []);
      setNotifications(notRes.data || []);
      setContacts(contRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = async (newTab) => {
    setTab(newTab);
    setActionMsg('');
    setLoading(true);
    try {
      if (newTab === 'records') {
        const res = await api.getAlumniRecords({ limit: 50 });
        if (res.data) setAlumniRecords(res.data);
      } else if (newTab === 'events') {
        const res = await api.getEvents();
        if (res.data) setEvents(res.data);
      } else if (newTab === 'stories') {
        const res = await api.getStories();
        if (res.data) setStories(res.data);
      } else if (newTab === 'notices') {
        const res = await api.getNotifications();
        if (res.data) setNotifications(res.data);
      } else if (newTab === 'contacts') {
        const res = await api.getContacts();
        if (res.data) setContacts(res.data);
      } else if (newTab === 'subscribers') {
        const res = await api.getSubscribers();
        if (res.data) setSubscribers(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.createEvent(newEvent);
      setActionMsg('Event created successfully!');
      setNewEvent({ title: '', description: '', date: '', location: '', type: 'reunion', organizer: 'GVP Alumni Association' });
      handleTabChange('events');
    } catch (err) {
      setActionMsg(err.message || 'Failed to create event');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      await api.deleteEvent(id);
      setActionMsg('Event removed');
      handleTabChange('events');
    } catch (err) {
      setActionMsg(err.message || 'Delete failed');
    }
  };

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    try {
      await api.createNotification(newNotice);
      setActionMsg('Announcement banner added!');
      setNewNotice({ title: '', link: '', important: false });
      handleTabChange('notices');
    } catch (err) {
      setActionMsg(err.message || 'Failed to add notice');
    }
  };

  const handleDeleteNotice = async (id) => {
    try {
      await api.deleteNotification(id);
      setActionMsg('Notice removed');
      handleTabChange('notices');
    } catch (err) {
      setActionMsg(err.message);
    }
  };

  const handleCreateStory = async (e) => {
    e.preventDefault();
    try {
      await api.createStory(newStory);
      setActionMsg('Alumni story published!');
      setNewStory({ name: '', batch: '', branch: '', currentRole: '', company: '', summary: '', story: '' });
      handleTabChange('stories');
    } catch (err) {
      setActionMsg(err.message || 'Story publish failed');
    }
  };

  const handleDeleteStory = async (id) => {
    if (!confirm('Delete this story?')) return;
    try {
      await api.deleteStory(id);
      setActionMsg('Story removed');
      handleTabChange('stories');
    } catch (err) {
      setActionMsg(err.message);
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4">
        <h2 className="text-lg font-bold text-red-600">Admin Privileges Required</h2>
        <p className="text-xs text-slate-500">You must be logged in as an administrator or editor to access this console.</p>
        <button
          onClick={() => onNavigate('login')}
          className="px-5 py-2.5 bg-brand-navy text-white text-xs font-semibold rounded-xl"
        >
          Sign In as Administrator
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase">Admin Command Center</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">GVP Alumni Administration</h1>
          <p className="text-xs text-slate-500 mt-1">Logged in as {user.name} ({user.role})</p>
        </div>
        <button
          onClick={() => onNavigate('home')}
          className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-50"
        >
          View Public Site →
        </button>
      </div>

      {actionMsg && (
        <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-semibold">
          {actionMsg}
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'overview', label: '📊 Overview' },
          { id: 'records', label: '👥 Alumni Records' },
          { id: 'events', label: '📅 Events & RSVPs' },
          { id: 'stories', label: '✍️ Success Stories' },
          { id: 'notices', label: '📢 Announcement Ticker' },
          { id: 'contacts', label: '📬 Messages' },
          { id: 'subscribers', label: '📧 Newsletter List' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => handleTabChange(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              tab === t.id
                ? 'bg-brand-navy text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. OVERVIEW TAB */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500 uppercase">Total Alumni Records</span>
              <p className="text-3xl font-extrabold text-brand-navy mt-1">{summary.totalAlumni || 1420}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500 uppercase">Active Campus Events</span>
              <p className="text-3xl font-extrabold text-brand-gold mt-1">{events.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500 uppercase">Recent Contact Messages</span>
              <p className="text-3xl font-extrabold text-blue-600 mt-1">{contacts.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500 uppercase">Live Ticker Broadcasts</span>
              <p className="text-3xl font-extrabold text-emerald-600 mt-1">{notifications.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Quick Shortcuts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setTab('events')}
                className="p-4 rounded-xl border border-slate-200 hover:border-brand-navy text-left space-y-1 transition"
              >
                <p className="font-bold text-xs text-brand-navy">+ Schedule Reunion Event</p>
                <p className="text-[11px] text-slate-500">Add title, date, banner image, and venue.</p>
              </button>
              <button
                onClick={() => setTab('notices')}
                className="p-4 rounded-xl border border-slate-200 hover:border-brand-navy text-left space-y-1 transition"
              >
                <p className="font-bold text-xs text-brand-navy">+ Update Top Ticker</p>
                <p className="text-[11px] text-slate-500">Broadcast important announcements live.</p>
              </button>
              <button
                onClick={() => setTab('stories')}
                className="p-4 rounded-xl border border-slate-200 hover:border-brand-navy text-left space-y-1 transition"
              >
                <p className="font-bold text-xs text-brand-navy">+ Feature Alumni Story</p>
                <p className="text-[11px] text-slate-500">Highlight career milestones of Gayatrians.</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ALUMNI RECORDS TAB */}
      {tab === 'records' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-brand-navy">Alumni Database Directory ({alumniRecords.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Degree & Branch</th>
                  <th className="p-3">Batch</th>
                  <th className="p-3">Company & Role</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {alumniRecords.map((r) => (
                  <tr key={r._id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{r.fullName}</td>
                    <td className="p-3">{r.degree} - {r.branch}</td>
                    <td className="p-3 font-medium text-brand-gold">{r.graduationYear}</td>
                    <td className="p-3">{r.jobTitle ? `${r.jobTitle} at ${r.companyName}` : (r.companyName || '-')}</td>
                    <td className="p-3">{r.workLocation || '-'}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-blue-50 text-brand-blue font-semibold">
                        {r.employmentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. EVENTS TAB */}
      {tab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Create Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Create New Event</h3>
            <form onSubmit={handleCreateEvent} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="e.g. Hyderabad Alumni Chapter Meet 2026"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Date & Time *</label>
                  <input
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Type</label>
                  <select
                    value={newEvent.type}
                    onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  >
                    <option value="reunion">Reunion</option>
                    <option value="conference">Conference</option>
                    <option value="workshop">Workshop</option>
                    <option value="sports">Sports</option>
                    <option value="cultural">Cultural</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Venue / Location *</label>
                <input
                  type="text"
                  required
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="e.g. Visakhapatnam Campus Auditorium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="Event schedule and highlights..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition shadow-sm"
              >
                Publish Event
              </button>
            </form>
          </div>

          {/* Existing Events List */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Scheduled Events ({events.length})</h3>
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev._id} className="p-4 rounded-2xl border border-slate-200 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{ev.title}</h4>
                    <p className="text-[11px] text-brand-gold font-medium mt-0.5">
                      📅 {new Date(ev.date).toLocaleDateString()} • 📍 {ev.location}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ev.description}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block">
                      Registrations: {ev.registrations ? ev.registrations.length : 0} attendees
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteEvent(ev._id)}
                    className="p-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete Event"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. NOTICES TAB */}
      {tab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Add Ticker Broadcast</h3>
            <form onSubmit={handleCreateNotice} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Announcement Message *</label>
                <input
                  type="text"
                  required
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="e.g. Annual Alumni Meet 2026: Early Bird registrations close this Sunday!"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition shadow-sm"
              >
                Broadcast on Top Ticker
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Active Announcements ({notifications.length})</h3>
            <div className="space-y-2">
              {notifications.map((n) => (
                <div key={n._id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-800 font-medium">{n.title}</span>
                  <button
                    onClick={() => handleDeleteNotice(n._id)}
                    className="text-red-600 text-xs hover:underline flex-shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. STORIES TAB */}
      {tab === 'stories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Publish Alumni Feature</h3>
            <form onSubmit={handleCreateStory} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Alumni Name *</label>
                <input
                  type="text"
                  required
                  value={newStory.name}
                  onChange={(e) => setNewStory({ ...newStory, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Batch Year</label>
                  <input
                    type="text"
                    value={newStory.batch}
                    onChange={(e) => setNewStory({ ...newStory, batch: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    placeholder="2015"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Branch</label>
                  <input
                    type="text"
                    value={newStory.branch}
                    onChange={(e) => setNewStory({ ...newStory, branch: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    placeholder="CSE"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Current Role & Company</label>
                <input
                  type="text"
                  value={newStory.currentRole}
                  onChange={(e) => setNewStory({ ...newStory, currentRole: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="Senior Staff Scientist at ISRO"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Highlight Quote / Summary *</label>
                <input
                  type="text"
                  required
                  value={newStory.summary}
                  onChange={(e) => setNewStory({ ...newStory, summary: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  placeholder="GVP gave me the foundation to explore space technology..."
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Full Story *</label>
                <textarea
                  rows={4}
                  required
                  value={newStory.story}
                  onChange={(e) => setNewStory({ ...newStory, story: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition shadow-sm"
              >
                Save & Feature Story
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Published Stories ({stories.length})</h3>
            <div className="space-y-3">
              {stories.map((s) => (
                <div key={s._id} className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{s.name}</h4>
                    <p className="text-[11px] text-brand-gold font-medium">{s.currentRole} • Class of {s.batch}</p>
                    <p className="text-xs text-slate-600 mt-1 italic">"{s.summary}"</p>
                  </div>
                  <button
                    onClick={() => handleDeleteStory(s._id)}
                    className="p-1 text-red-600 text-xs hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. MESSAGES TAB */}
      {tab === 'contacts' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-bold text-base text-brand-navy">Incoming Member Inquiries ({contacts.length})</h3>
          <div className="space-y-3">
            {contacts.map((c) => (
              <div key={c._id} className="p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">{c.name}</span>
                    <span className="text-[11px] text-slate-500">({c.email} {c.phone ? `• ${c.phone}` : ''})</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 uppercase">
                    {c.type}
                  </span>
                </div>
                <h4 className="font-semibold text-xs text-brand-navy">{c.subject}</h4>
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {c.message}
                </p>
                <p className="text-[10px] text-slate-400">Received on: {new Date(c.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SUBSCRIBERS TAB */}
      {tab === 'subscribers' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-bold text-base text-brand-navy">Newsletter Subscribers ({subscribers.length})</h3>
          <div className="divide-y divide-slate-100">
            {subscribers.map((s) => (
              <div key={s._id} className="py-2.5 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-900">{s.email}</span>
                <span className="text-slate-400">{new Date(s.subscribedAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
