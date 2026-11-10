import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const gradients = {
  blue: 'from-blue-600 to-indigo-900',
  purple: 'from-purple-600 to-indigo-900',
  green: 'from-emerald-600 to-teal-900',
  orange: 'from-amber-600 to-orange-900'
};

export default function CorporatePage({ onNavigate }) {
  const [entrepreneurs, setEntrepreneurs] = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getEntrepreneurs().catch(() => ({ data: [] })),
      api.getSponsors().catch(() => ({ data: [] }))
    ]).then(([entRes, sponRes]) => {
      if (entRes.data) setEntrepreneurs(entRes.data);
      if (sponRes.data) setSponsors(sponRes.data);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">GVP Innovation & Industry</span>
          <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Corporate Connect & Startups</h1>
          <p className="text-xs text-slate-500 mt-1">
            Fostering enterprise partnerships, alumni ventures, and campus placements with Gayatri-founded enterprises.
          </p>
        </div>
        <div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-lg hover:bg-brand-blue transition shadow-sm"
          >
            Register Your Enterprise
          </button>
        </div>
      </div>

      {/* Entrepreneurs Showcase */}
      <div>
        <h2 className="text-xl font-bold text-brand-navy mb-6">Alumni-Founded Enterprises & Ventures</h2>
        {loading ? (
          <div className="py-12 text-center text-slate-400 text-sm animate-pulse">
            ⚡ Loading enterprise network...
          </div>
        ) : entrepreneurs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {entrepreneurs.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-brand-navy transition flex flex-col justify-between"
              >
                <div>
                  <div className={`h-28 rounded-xl bg-gradient-to-br ${gradients[item.gradient] || gradients.blue} p-4 flex items-center justify-center text-white mb-4 shadow-inner`}>
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="max-h-16 max-w-full object-contain filter drop-shadow"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    ) : (
                      <span className="font-bold text-base text-center px-2">{item.name}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">Gayatri Graduate Founded Venture</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  {item.websiteUrl ? (
                    <a
                      href={item.websiteUrl.startsWith('http') ? item.websiteUrl : `https://${item.websiteUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
                    >
                      Visit Website ↗
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">Official Partner</span>
                  )}
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold">
                    Alumni Founder
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl text-center">
            <p className="text-sm font-bold text-slate-700">Explore Alumni Ventures</p>
            <p className="text-xs text-slate-500 mt-1">Contact the association to feature your company or startup here.</p>
          </div>
        )}
      </div>

      {/* Corporate Sponsors & Industry Partners */}
      <div>
        <h2 className="text-xl font-bold text-brand-navy mb-6">Annual Sponsors & Campus Partners</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {sponsors.length > 0 ? (
            sponsors.map((sponsor) => (
              <div key={sponsor._id} className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center hover:shadow-sm">
                <img
                  src={sponsor.imageUrl}
                  alt={sponsor.title}
                  className="h-12 w-auto object-contain mb-2"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <span className="text-[11px] font-semibold text-slate-700 truncate w-full">{sponsor.title || 'Partner'}</span>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-white p-8 rounded-xl border border-slate-200 text-center text-xs text-slate-500">
              Corporate partners supporting student scholarships and industry workshops at Gayatri Vidya Parishad.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
