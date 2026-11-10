import React from 'react';

export default function HeritagePage() {
  const invitations = [
    { title: 'Sri Rama Navami Festivities & Program', file: '/images/invetation/GVP-SriRama-Intivation-1.pdf', date: 'Annual Heritage Celebrations' },
    { title: 'Sri Rama Navami Complete Schedule', file: '/images/invetation/GVP-SriRama-Intivation-3-Full-Program.pdf', date: 'Special Programs' }
  ];

  const milestones = [
    { year: '1988', title: 'Founding of Gayatri Vidya Parishad', desc: 'Established by eminent educators, retired vice-chancellors, and professionals with a mission to deliver top-tier education.' },
    { year: '1996', title: 'College of Engineering Established', desc: 'Commenced engineering programs with state-of-the-art laboratory infrastructure in Visakhapatnam.' },
    { year: '2009', title: 'Autonomous Status Conferred', desc: 'Recognized for academic excellence with autonomous status conferred by UGC.' },
    { year: '2016', title: 'NAAC A Grade & NBA Accreditations', desc: 'Consecutive prestigious accreditations validating research quality and high placement ratios.' },
    { year: '2024+', title: 'Global Alumni Chapters Expansion', desc: 'Active international chapters established in North America, Bangalore, and Hyderabad.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">GVP Legacy</span>
        <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Heritage & Institutional Legacy</h1>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl">
          Tracing the journey of Gayatri Vidya Parishad from its founding vision to becoming a premier autonomous technical institution.
        </p>
      </div>

      {/* Vision & Seal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="lg:col-span-4 flex justify-center">
          <img
            src="/images/logos/gvp-college-seal.jpg"
            alt="Gayatri Vidya Parishad Seal"
            className="w-48 h-48 object-contain rounded-2xl p-2 border border-slate-100 shadow-sm"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-xl font-bold text-brand-navy">The Gayatri Vidya Parishad Philosophy</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            The society was founded in 1988 with the guiding motto of synthesizing modern scientific inquiry with traditional Indian ethical principles. The founding members—scholars, retired professors, and philanthropists—believed that quality technical education should be accessible, value-driven, and forward-looking.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-xs text-brand-navy">Our Vision</h3>
              <p className="text-[11px] text-slate-500 mt-1">To evolve into a center of excellence in engineering and management education with societal responsibility.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h3 className="font-bold text-xs text-brand-navy">Our Mission</h3>
              <p className="text-[11px] text-slate-500 mt-1">Produce globally competent engineering professionals through rigorous curriculum, research, and ethics.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Milestones Timeline */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-brand-navy">Historic Milestones</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {milestones.map((m, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xl font-extrabold text-brand-gold">{m.year}</span>
                <h3 className="font-bold text-xs text-slate-900 mt-2">{m.title}</h3>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Heritage Programs & Official Invitations */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-brand-navy">Official Invitations & Heritage Documents</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {invitations.map((inv, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📜</span>
                <div>
                  <h3 className="font-bold text-xs text-slate-900">{inv.title}</h3>
                  <p className="text-[11px] text-slate-400">{inv.date}</p>
                </div>
              </div>
              <a
                href={inv.file}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-slate-100 hover:bg-brand-navy hover:text-white text-brand-navy rounded-lg text-xs font-semibold transition"
              >
                View PDF ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
