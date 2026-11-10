import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const defaultSponsors = [
  { _id: 'sp-1', title: 'State Bank of India', category: 'Platinum Partner', imageUrl: '/images/logos/gvp-college-seal.jpg' },
  { _id: 'sp-2', title: 'Infosys BPM', category: 'Corporate Sponsor', imageUrl: '/images/logos/gayatri-grads-seal.jpg' },
  { _id: 'sp-3', title: 'Tata Consultancy Services', category: 'Technology Partner', imageUrl: '/images/logos/gvp-college-seal.jpg' },
  { _id: 'sp-4', title: 'Wipro Technologies', category: 'Innovation Sponsor', imageUrl: '/images/logos/gayatri-grads-seal.jpg' },
];

export default function EventsSponsorsPage({ onNavigate }) {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    api.getSponsors()
      .then((res) => {
        if (!isMounted) return;
        const data = res.data || [];
        setSponsors(Array.isArray(data) && data.length > 0 ? data : defaultSponsors);
      })
      .catch(() => {
        setSponsors(defaultSponsors);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-600">Partnership &amp; Support</p>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Our Event Sponsors &amp; Benefactors
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            We are deeply grateful to our esteemed industry partners and alumni enterprises for empowering college events, technical symposiums, research hackathons, and scholarship endowments.
          </p>
        </div>

        {/* Sponsor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sponsors.map((s, idx) => (
            <div
              key={s._id || idx}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition text-center flex flex-col items-center justify-between"
            >
              <div className="w-24 h-24 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 mb-4">
                <img
                  src={s.imageUrl || '/images/logos/gvp-college-seal.jpg'}
                  alt={s.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 text-[10px] font-bold border border-cyan-200">
                  {s.category || 'Event Partner'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-2">{s.title}</h3>
                {s.description && (
                  <p className="text-xs text-slate-500 mt-1">{s.description}</p>
                )}
              </div>
              {s.url && (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs font-semibold text-cyan-600 hover:underline"
                >
                  Visit Website ↗
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Sponsorship CTA Card */}
        <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-[#0a192f] via-[#0f2d57] to-[#1a365d] p-8 sm:p-12 text-white shadow-xl text-center max-w-4xl mx-auto space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-800">
              COLLABORATION OPPORTUNITY
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              Become a Corporate or Event Sponsor
            </h2>
            <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
              Showcase your enterprise to 30,000+ engineers, researchers, and campus graduates. Partner with Gayatri Vidya Parishad for recruitment drives and flagship events.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-cyan-500 text-[#0a192f] font-bold text-sm hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20"
            >
              Contact Secretariat
            </button>
            <button
              onClick={() => onNavigate('corporate-connect')}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition"
            >
              Explore Corporate Connect
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
