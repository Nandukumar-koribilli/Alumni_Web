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
  const [excelPersons, setExcelPersons] = useState([]);
  const [excelTotal, setExcelTotal] = useState(0);
  const [excelYears, setExcelYears] = useState([]);
  const [excelCourses, setExcelCourses] = useState([]);
  const [excelSearch, setExcelSearch] = useState('');
  const [excelYearFilter, setExcelYearFilter] = useState('all');
  const [excelCourseFilter, setExcelCourseFilter] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [excelFile, setExcelFile] = useState(null);
  const [uploadingExcel, setUploadingExcel] = useState(false);

  const [newExcelPerson, setNewExcelPerson] = useState({
    name: '',
    batch: '',
    year: '',
    course: '',
    regNo: '',
    college: '',
    email: '',
    whatsapp: '',
    fatherName: '',
    parentName: '',
    birthday: '',
    interests: '',
    journey: '',
    support: ''
  });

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

  const loadExcelPersons = async (overrides = {}) => {
    const params = {
      limit: 1000,
      q: overrides.q !== undefined ? overrides.q : excelSearch,
      year: overrides.year !== undefined ? overrides.year : excelYearFilter,
      course: overrides.course !== undefined ? overrides.course : excelCourseFilter
    };
    const res = await api.getExcelPersons(params);
    if (res.success) {
      setExcelPersons(res.data || []);
      setExcelTotal(res.totalAll ?? (res.data ? res.data.length : 0));
      if (Array.isArray(res.years)) setExcelYears(res.years);
      if (Array.isArray(res.courses)) setExcelCourses(res.courses);
    }
    return res;
  };

  const loadOverview = async () => {
    setLoading(true);
    try {
      const [sumRes, excelRes, evRes, notRes, contRes] = await Promise.all([
        api.getAlumniSummary().catch(() => ({ data: {} })),
        api.getExcelPersons({ limit: 1000 }).catch(() => ({ data: [] })),
        api.getEvents().catch(() => ({ data: [] })),
        api.getNotifications().catch(() => ({ data: [] })),
        api.getContacts().catch(() => ({ data: [] }))
      ]);
      setSummary(sumRes.data || {});
      if (excelRes.success) {
        setExcelPersons(excelRes.data || []);
        setExcelTotal(excelRes.totalAll ?? (excelRes.data ? excelRes.data.length : 0));
        if (Array.isArray(excelRes.years)) setExcelYears(excelRes.years);
        if (Array.isArray(excelRes.courses)) setExcelCourses(excelRes.courses);
      }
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
      if (newTab === 'excel-persons') {
        await loadExcelPersons();
      } else if (newTab === 'records') {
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

  const handleAddExcelPerson = async (e) => {
    e.preventDefault();
    setActionMsg('');
    try {
      const res = await api.addExcelPerson(newExcelPerson);
      setActionMsg(res.message || 'Person added to Excel records!');
      setNewExcelPerson({
        name: '', batch: '', year: '', course: '', regNo: '', college: '',
        email: '', whatsapp: '', fatherName: '', parentName: '',
        birthday: '', interests: '', journey: '', support: ''
      });
      await loadExcelPersons({ q: '', year: 'all', course: 'all' });
      setExcelSearch('');
      setExcelYearFilter('all');
      setExcelCourseFilter('all');
    } catch (err) {
      setActionMsg(err.message || 'Failed to add person');
    }
  };

  const handleDeleteExcelPerson = async (id, name) => {
    if (!confirm(`Remove ${name} from Excel records?`)) return;
    try {
      await api.deleteExcelPerson(id);
      setActionMsg(`${name} removed from Excel records.`);
      if (selectedPerson && selectedPerson._id === id) setSelectedPerson(null);
      await loadExcelPersons();
    } catch (err) {
      setActionMsg(err.message || 'Delete failed');
    }
  };

  const handleUploadExcel = async (e) => {
    e.preventDefault();
    if (!excelFile) {
      setActionMsg('Please choose an .xlsx file to upload.');
      return;
    }
    setUploadingExcel(true);
    setActionMsg('');
    try {
      const res = await api.uploadExcelFile(excelFile);
      setActionMsg(res.message || 'Excel file imported successfully!');
      setExcelFile(null);
      await loadExcelPersons({ q: '', year: 'all', course: 'all' });
    } catch (err) {
      setActionMsg(err.message || 'Excel upload failed');
    } finally {
      setUploadingExcel(false);
    }
  };

  const handleDownloadExcel = async () => {
    try {
      await api.downloadExcelFile();
    } catch (err) {
      setActionMsg(err.message || 'Failed to download Excel file');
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
          onClick={handleDownloadExcel}
          className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition shadow-sm"
        >
          ⬇ Download Excel (.xlsx)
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
          { id: 'excel-persons', label: `📋 Excel Persons (${excelTotal})` },
          { id: 'excel-add', label: '📥 Add Data (Excel)' },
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
              <span className="text-xs font-semibold text-slate-500 uppercase">Excel Persons (Total)</span>
              <p className="text-3xl font-extrabold text-brand-navy mt-1">{excelTotal || summary.totalExcelPersons || 0}</p>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={() => handleTabChange('excel-persons')}
                className="p-4 rounded-xl border border-slate-200 hover:border-brand-navy text-left space-y-1 transition"
              >
                <p className="font-bold text-xs text-brand-navy">📋 View All Excel Persons</p>
                <p className="text-[11px] text-slate-500">Browse &amp; search all {excelTotal} alumni from Excel.</p>
              </button>
              <button
                onClick={() => handleTabChange('excel-add')}
                className="p-4 rounded-xl border border-slate-200 hover:border-brand-navy text-left space-y-1 transition"
              >
                <p className="font-bold text-xs text-brand-navy">📥 Add / Upload Excel Data</p>
                <p className="text-[11px] text-slate-500">Add a person or import an .xlsx sheet.</p>
              </button>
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
            </div>
          </div>
        </div>
      )}

      {/* 1b. EXCEL PERSONS TAB (ALL PERSONS FROM EXCEL) */}
      {tab === 'excel-persons' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-brand-navy">
                All Excel Alumni Persons ({excelPersons.length}{excelPersons.length !== excelTotal ? ` of ${excelTotal}` : ''})
              </h3>
              <p className="text-xs text-slate-500">Every person imported from the Excel sheet and added through the Excel section.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleTabChange('excel-add')}
                className="px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition"
              >
                + Add Person / Upload Excel
              </button>
              <button
                onClick={handleDownloadExcel}
                className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-xl hover:bg-emerald-100 transition"
              >
                ⬇ Export .xlsx
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadExcelPersons();
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <input
              type="text"
              value={excelSearch}
              onChange={(e) => setExcelSearch(e.target.value)}
              placeholder="Search name, reg no, course, email, whatsapp, journey..."
              className="sm:col-span-5 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-navy"
            />
            <select
              value={excelYearFilter}
              onChange={(e) => {
                const nextYear = e.target.value;
                setExcelYearFilter(nextYear);
                loadExcelPersons({ year: nextYear });
              }}
              className="sm:col-span-2 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-navy"
            >
              <option value="all">All Years</option>
              {excelYears.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <select
              value={excelCourseFilter}
              onChange={(e) => {
                const nextCourse = e.target.value;
                setExcelCourseFilter(nextCourse);
                loadExcelPersons({ course: nextCourse });
              }}
              className="sm:col-span-3 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-navy"
            >
              <option value="all">All Courses / Streams</option>
              {excelCourses.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <div className="sm:col-span-2 flex gap-2">
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => {
                  setExcelSearch('');
                  setExcelYearFilter('all');
                  setExcelCourseFilter('all');
                  loadExcelPersons({ q: '', year: 'all', course: 'all' });
                }}
                className="px-3 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200 transition"
              >
                Reset
              </button>
            </div>
          </form>

          {loading ? (
            <p className="text-xs text-slate-500 py-8 text-center">Loading Excel records...</p>
          ) : excelPersons.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No matching Excel persons found.</p>
          ) : (
            <div className="overflow-x-auto max-h-[650px] overflow-y-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] border-b border-slate-200 sticky top-0 z-10">
                  <tr>
                    <th className="p-3">#</th>
                    <th className="p-3">Reg No</th>
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Batch / Year</th>
                    <th className="p-3">Course / Stream</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">Career / Journey</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {excelPersons.map((p, idx) => (
                    <tr key={p._id} className="hover:bg-slate-50">
                      <td className="p-3 text-slate-400">{idx + 1}</td>
                      <td className="p-3 font-mono text-[11px] text-slate-600">{p.regNo}</td>
                      <td className="p-3 font-bold text-slate-900">{p.name}</td>
                      <td className="p-3">
                        <span className="font-semibold text-brand-gold">{p.batch || p.year}</span>
                        {p.batch && p.year && p.batch !== p.year && (
                          <span className="block text-[10px] text-slate-400">Year: {p.year}</span>
                        )}
                      </td>
                      <td className="p-3 max-w-[200px]">{p.course}</td>
                      <td className="p-3 text-[11px]">
                        {p.email && <div className="truncate max-w-[180px]">{p.email}</div>}
                        {p.whatsapp && <div className="text-slate-500">{p.whatsapp}</div>}
                        {!p.email && !p.whatsapp && <span className="text-slate-400">-</span>}
                      </td>
                      <td className="p-3 text-[11px] max-w-[220px]">
                        <div className="line-clamp-2 text-slate-600">{p.journey || p.college || '-'}</div>
                      </td>
                      <td className="p-3 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => setSelectedPerson(p)}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 text-brand-blue text-[11px] font-semibold hover:bg-blue-100"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteExcelPerson(p._id, p.name)}
                          className="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 text-[11px] font-semibold hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Person Details Modal */}
          {selectedPerson && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
              <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600">{selectedPerson.regNo}</p>
                    <h4 className="text-lg font-extrabold text-brand-navy">{selectedPerson.name}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPerson(null)}
                    className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200"
                  >
                    Close
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div><span className="font-semibold text-slate-500">Year:</span> {selectedPerson.year || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Batch:</span> {selectedPerson.batch || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Course / Stream:</span> {selectedPerson.course || '-'}</div>
                  <div><span className="font-semibold text-slate-500">College / Campus:</span> {selectedPerson.college || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Email:</span> {selectedPerson.email || '-'}</div>
                  <div><span className="font-semibold text-slate-500">WhatsApp:</span> {selectedPerson.whatsapp || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Father's Name:</span> {selectedPerson.fatherName || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Parent / Spouse:</span> {selectedPerson.parentName || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Birthday:</span> {selectedPerson.birthday || '-'}</div>
                  <div><span className="font-semibold text-slate-500">Support Interest:</span> {selectedPerson.support || '-'}</div>
                </div>
                {selectedPerson.interests && (
                  <div className="text-xs">
                    <p className="font-semibold text-slate-500 mb-1">Interests &amp; Accomplishments</p>
                    <p className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700">{selectedPerson.interests}</p>
                  </div>
                )}
                {selectedPerson.journey && (
                  <div className="text-xs">
                    <p className="font-semibold text-slate-500 mb-1">Career Journey</p>
                    <p className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700">{selectedPerson.journey}</p>
                  </div>
                )}
                {selectedPerson.photoUrl && (
                  <div className="text-xs">
                    <span className="font-semibold text-slate-500">Photograph Link: </span>
                    <a
                      href={selectedPerson.photoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-blue underline break-all"
                    >
                      {selectedPerson.photoUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 1c. ADD DATA IN EXCEL SECTION TAB */}
      {tab === 'excel-add' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Manual Add to Excel Dataset */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
            <div>
              <h3 className="font-bold text-base text-brand-navy">Add Person to Excel Data</h3>
              <p className="text-xs text-slate-500">New entries are added to the Excel alumni dataset and appear immediately in Excel Persons and exports.</p>
            </div>
            <form onSubmit={handleAddExcelPerson} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newExcelPerson.name}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="e.g. Ravi Kumar"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Registration No (optional)</label>
                  <input
                    type="text"
                    value={newExcelPerson.regNo}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, regNo: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="Auto-generated if blank"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Batch *</label>
                  <input
                    type="text"
                    required
                    value={newExcelPerson.batch}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, batch: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="e.g. 2011-2014"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Year (optional)</label>
                  <input
                    type="text"
                    value={newExcelPerson.year}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, year: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="e.g. 2011"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Course / Stream *</label>
                  <input
                    type="text"
                    required
                    value={newExcelPerson.course}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, course: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="e.g. B.Sc Computer Science"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Email Id</label>
                  <input
                    type="email"
                    value={newExcelPerson.email}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="alumni@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">WhatsApp / Mobile Number</label>
                  <input
                    type="text"
                    value={newExcelPerson.whatsapp}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">College / Campus</label>
                  <input
                    type="text"
                    value={newExcelPerson.college}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, college: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                    placeholder="GVP College for Degree & PG Courses"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Father's Name</label>
                  <input
                    type="text"
                    value={newExcelPerson.fatherName}
                    onChange={(e) => setNewExcelPerson({ ...newExcelPerson, fatherName: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Career Journey / Professional Details</label>
                <textarea
                  rows={2}
                  value={newExcelPerson.journey}
                  onChange={(e) => setNewExcelPerson({ ...newExcelPerson, journey: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-navy"
                  placeholder="Current role, organization, milestones..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition shadow-sm"
              >
                + Add Person to Excel Section
              </button>
            </form>
          </div>

          {/* Bulk Import Excel File + Export */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
              <div>
                <h3 className="font-bold text-base text-brand-navy">Upload Excel File (.xlsx)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Import persons in bulk from an <code>.xlsx</code> workbook (supports Souvenir form responses or batch sheets with Year, Course, Regd No, Name).
                </p>
              </div>
              <form onSubmit={handleUploadExcel} className="space-y-3">
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={(e) => setExcelFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-brand-navy hover:file:bg-blue-100"
                />
                <button
                  type="submit"
                  disabled={uploadingExcel || !excelFile}
                  className="w-full py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition disabled:opacity-50"
                >
                  {uploadingExcel ? 'Importing Excel...' : 'Upload & Import Excel Data'}
                </button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3">
              <h3 className="font-bold text-sm text-brand-navy">Export Excel Workbook</h3>
              <p className="text-xs text-slate-500">
                Download all {excelTotal} person records currently stored in the Excel section as a formatted <code>.xlsx</code> file.
              </p>
              <button
                type="button"
                onClick={handleDownloadExcel}
                className="w-full py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
              >
                ⬇ Download Excel (.xlsx)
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
