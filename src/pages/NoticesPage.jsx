import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function NoticesPage({ onNavigate }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api.getNotifications()
      .then((res) => {
        if (!isMounted) return;
        const data = res.data || [];
        setItems(Array.isArray(data) ? data.filter(item => item.visible !== false) : []);
      })
      .catch((err) => {
        console.error('Failed to load notices:', err);
        setItems([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Banner Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex flex-col gap-8 lg:gap-0 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.28em] text-indigo-600 font-semibold">Notices &amp; Circulars</p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
                Important Announcements, Exam Notices &amp; Event Alerts
              </h1>
              <p className="mt-4 text-slate-500 text-base sm:text-lg leading-relaxed">
                Stay updated with the latest college announcements, exam schedules, result alerts and event notices for the Gayatri Vidya Parishad alumni and student community.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('upcoming-events')}
                className="inline-flex items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition"
              >
                View Upcoming Events →
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-indigo-700 font-semibold">Main Updates</p>
              <h2 className="mt-2 text-base font-bold text-slate-900">Campus-wide alerts</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">General announcements for alumni, college circulars, and institutional notifications.</p>
            </div>
            <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-rose-700 font-semibold">Exam Notices</p>
              <h2 className="mt-2 text-base font-bold text-slate-900">Results &amp; schedules</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">Exam dates, result announcements, revaluation deadlines and degree issuance updates.</p>
            </div>
            <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-teal-700 font-semibold">Event Alerts</p>
              <h2 className="mt-2 text-base font-bold text-slate-900">Meetups &amp; seminars</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">Event registrations, annual alumni day, workshop invitations and chapter meets.</p>
            </div>
          </div>
        </div>

        {/* Notices Feed */}
        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-12 text-center text-slate-500">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600 mb-3" />
            Loading notices…
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-12 text-center text-slate-500">
            No official notices are currently published. Please check back later.
          </div>
        ) : (
          <div className="grid gap-5">
            {items.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.important
                          ? 'bg-rose-100 text-rose-700 border border-rose-200'
                          : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                      }`}>
                        {item.important ? 'Important Notice' : 'Notice'}
                      </span>
                      {item.createdAt && (
                        <span className="text-xs text-slate-400">
                          {new Date(item.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 hover:text-indigo-600 transition">
                      {item.title}
                    </h2>
                    {item.message && (
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                        {item.message}
                      </p>
                    )}
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-bold transition shrink-0"
                    >
                      Open Link ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
