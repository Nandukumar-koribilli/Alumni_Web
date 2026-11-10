import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function UserDashboardPage({ onNavigate }) {
  const { user, isAdmin, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAlumni: 0,
    totalEvents: 0,
    totalStories: 0,
    totalDonations: 0
  });
  const [events, setEvents] = useState([]);
  const [recentAlumni, setRecentAlumni] = useState([]);
  const [stories, setStories] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const loadDashboardData = async () => {
      try {
        const [statsRes, eventsRes, stackRes, storiesRes] = await Promise.allSettled([
          api.getAdminStats(),
          api.getEvents(),
          api.getAlumniStack(),
          api.getStories()
        ]);

        if (!isMounted) return;

        if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
          setStats(statsRes.value.data);
        }
        if (eventsRes.status === 'fulfilled' && eventsRes.value?.data) {
          setEvents(Array.isArray(eventsRes.value.data) ? eventsRes.value.data.slice(0, 3) : []);
        }
        if (stackRes.status === 'fulfilled' && stackRes.value?.data) {
          setRecentAlumni(Array.isArray(stackRes.value.data) ? stackRes.value.data.slice(0, 6) : []);
        }
        if (storiesRes.status === 'fulfilled' && storiesRes.value?.data) {
          setStories(Array.isArray(storiesRes.value.data) ? storiesRes.value.data.slice(0, 2) : []);
        }
      } catch (err) {
        console.error('Failed to load user dashboard:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDashboardData();
    return () => { isMounted = false; };
  }, []);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4 text-2xl font-bold">
          🔒
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Sign In Required</h2>
        <p className="text-slate-600 mb-6 max-w-md">Please sign in to view your alumni dashboard and connect with fellow graduates.</p>
        <button
          onClick={() => onNavigate('login-selection')}
          className="px-6 py-3 rounded-xl bg-[#0a192f] text-cyan-400 font-bold hover:bg-[#132743] transition"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0a192f] via-[#0f2d57] to-[#1a365d] p-8 text-white shadow-xl border border-cyan-500/20">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-800">
                GVPIHLR ALUMNI PORTAL
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                Welcome back, {user.name || 'Alumnus'}!
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Stay engaged with the Gayatri Vidya Parishad ecosystem. Discover upcoming reunions, mentor students, explore career openings, and connect with 30,000+ alumni globally.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('alumni-profile')}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 text-[#0a192f] font-bold text-sm hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20"
              >
                Edit Profile
              </button>
              <button
                onClick={() => onNavigate('alumni-stack')}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition"
              >
                Search Alumni
              </button>
            </div>
          </div>
        </div>

        {/* Analytics & Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Network Alumni</span>
              <span className="p-2 rounded-xl bg-blue-50 text-blue-600 text-lg">🎓</span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
              {stats.totalAlumni || recentAlumni.length || '30,000+'}
            </p>
            <p className="mt-1 text-xs text-emerald-600 font-semibold flex items-center gap-1">
              <span>↑ Active across 15+ countries</span>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Upcoming Events</span>
              <span className="p-2 rounded-xl bg-cyan-50 text-cyan-600 text-lg">📅</span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
              {stats.totalEvents || events.length || 4}
            </p>
            <p className="mt-1 text-xs text-cyan-600 font-semibold">
              Reunions &amp; Chapter Meets
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Alumni Chapters</span>
              <span className="p-2 rounded-xl bg-amber-50 text-amber-600 text-lg">🌍</span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">4+</p>
            <p className="mt-1 text-xs text-amber-600 font-semibold">
              Hyd, Blr, Vizag &amp; Global
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Success Stories</span>
              <span className="p-2 rounded-xl bg-rose-50 text-rose-600 text-lg">⭐</span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
              {stats.totalStories || stories.length || 12}
            </p>
            <p className="mt-1 text-xs text-rose-600 font-semibold">
              Innovators &amp; Leaders
            </p>
          </div>
        </div>

        {/* Quick Hub Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => onNavigate('alumni-stack')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-cyan-400 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              👥
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-600 transition">
              Alumni Stack Directory
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Find peers by batch, branch, current company, domain or city. Connect directly with professionals.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-bold text-cyan-600 group-hover:underline">
              Explore Directory →
            </span>
          </div>

          <div
            onClick={() => onNavigate('upcoming-events')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-indigo-400 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎉
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">
              Upcoming Gatherings
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Reserve tickets, RSVP for reunions, and view event schedules for upcoming college meets.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-bold text-indigo-600 group-hover:underline">
              View Events →
            </span>
          </div>

          <div
            onClick={() => onNavigate('giving-back')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-amber-400 transition"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🤝
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition">
              Giving Back &amp; Mentorship
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Support student scholarships, campus innovation labs, and community development programs.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-bold text-amber-600 group-hover:underline">
              Support Initiatives →
            </span>
          </div>
        </div>

        {/* Recent Events & Network Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Events Box */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>📅</span> Upcoming Community Events
              </h3>
              <button
                onClick={() => onNavigate('upcoming-events')}
                className="text-xs font-semibold text-cyan-600 hover:underline"
              >
                View all
              </button>
            </div>
            
            {events.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">No upcoming events scheduled right now.</p>
            ) : (
              <div className="space-y-4">
                {events.map((ev) => (
                  <div key={ev._id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex flex-col items-center justify-center shrink-0 border border-blue-200 font-bold">
                      <span className="text-xs leading-none">
                        {ev.date ? new Date(ev.date).toLocaleDateString('en-US', { month: 'short' }) : 'EVT'}
                      </span>
                      <span className="text-sm leading-tight">
                        {ev.date ? new Date(ev.date).getDate() : '—'}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{ev.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{ev.location || 'Gayatri Campus, Visakhapatnam'}</p>
                    </div>
                    <button
                      onClick={() => onNavigate('upcoming-events')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-cyan-50 hover:text-cyan-700 text-xs font-semibold text-slate-700 transition shrink-0"
                    >
                      RSVP
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Profile Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span>👤</span> Your Alumni Membership
                </h3>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                  Verified Member
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Name</span>
                  <span className="font-semibold text-slate-800">{user.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Registered Email</span>
                  <span className="font-semibold text-slate-800">{user.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Role / Access</span>
                  <span className="font-semibold text-cyan-700 uppercase text-xs tracking-wider">{user.role}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Campus Status</span>
                  <span className="font-semibold text-slate-800">Alumnus (GVPIHLR)</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => onNavigate('alumni-profile')}
                className="text-xs font-bold text-cyan-600 hover:text-cyan-800 transition"
              >
                Complete Detailed Alumni Profile →
              </button>
              <button
                onClick={() => { logout(); onNavigate('login-selection'); }}
                className="text-xs font-semibold text-rose-600 hover:text-rose-800 transition"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
