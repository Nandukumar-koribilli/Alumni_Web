import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const samplePastEvents = [
  {
    _id: 'past-1',
    title: 'Hyderabad Alumni Chapter Grand Reunion 2024',
    date: '2024-03-10',
    location: 'Novotel HICC, Hyderabad',
    summary: 'Over 250 alumni gathered in Hyderabad for an evening of networking, panel discussions on GenAI in Enterprise, and sharing fond college memories.',
    images: ['/images/alumni-chapter/hyderabad-1.webp', '/images/alumni-chapter/hyderabad-2.webp'],
  },
  {
    _id: 'past-2',
    title: 'Bengaluru Tech Meet & Founders Circle 2023',
    date: '2023-11-18',
    location: 'Indiranagar Club, Bengaluru',
    summary: 'A vibrant gathering of engineers, product managers, and entrepreneurs discussing mentorship for fresh GVP graduates and startup incubation.',
    images: ['/images/alumni-chapter/banglore-1.webp', '/images/alumni-chapter/banglore-2.webp'],
  },
  {
    _id: 'past-3',
    title: 'Silver Jubilee Annual Alumni Day 2023',
    date: '2023-12-23',
    location: 'Main Auditorium, GVP Campus, Visakhapatnam',
    summary: 'Celebrating 25 years of excellence with cultural performances, honoring distinguished alumni, and establishing the student scholarship fund.',
    images: ['/home-gallery/home-1.webp', '/home-gallery/home-2.webp'],
  },
];

export default function PreviousEventsPage({ onNavigate }) {
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api.getEvents()
      .then((res) => {
        if (!isMounted) return;
        const data = res.data || [];
        const past = Array.isArray(data)
          ? data.filter(e => e.status === 'completed' || new Date(e.date) < new Date())
          : [];
        setPastEvents(past.length > 0 ? past : samplePastEvents);
      })
      .catch(() => {
        setPastEvents(samplePastEvents);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0a192f] via-[#0f2d57] to-[#1a365d] p-8 sm:p-10 text-white shadow-xl border border-cyan-500/20">
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-800">
              COMMUNITY ARCHIVE
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Previous Events &amp; Chapter Meets
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore photo galleries, keynote highlights, and memorable moments from past Gayatri Vidya Parishad alumni conventions, chapter meetups, and celebrations.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('upcoming-events')}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-[#0a192f] text-xs font-bold hover:bg-cyan-400 transition"
            >
              Upcoming Events Calendar →
            </button>
            <button
              onClick={() => onNavigate('alumni-gallery')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition"
            >
              Browse Photo Gallery
            </button>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="space-y-8">
          {pastEvents.map((evt) => (
            <div
              key={evt._id}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Images preview strip */}
                <div className="w-full lg:w-72 shrink-0 grid grid-cols-2 gap-2 rounded-2xl overflow-hidden bg-slate-900">
                  {(evt.images && evt.images.length > 0 ? evt.images : ['/home-gallery/home-1.webp']).slice(0, 2).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={evt.title}
                      className="w-full h-36 object-cover hover:scale-105 transition-transform"
                    />
                  ))}
                </div>

                {/* Event Details */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                      {evt.date ? new Date(evt.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Archive'}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <span>📍</span> {evt.location || 'Visakhapatnam'}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {evt.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {evt.summary || evt.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      onClick={() => onNavigate('alumni-gallery')}
                      className="text-xs font-bold text-cyan-600 hover:text-cyan-800 transition flex items-center gap-1"
                    >
                      View Full Photo Album →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
