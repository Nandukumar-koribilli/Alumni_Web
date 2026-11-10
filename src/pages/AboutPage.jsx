import React, { useState, useEffect } from 'react';
import HomeCarousel from '../components/HomeCarousel';

const aboutTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'messages', label: "Messages by GVP's Chief Patrons" },
  { id: 'governing-body', label: 'Governing body' },
  { id: 'heritage-center', label: 'GVP Heritage Center' },
];

const defaultHeritageEvents = [
  {
    _id: 'default-1',
    campusName: 'Gayatri Vidya Parishad College for Degree and PG Courses (A)',
    location: 'Rushikonda, Visakhapatnam.',
    documentUrl: '/images/invetation/GVP-SriRama-Intivation-1.pdf',
    subEvents: [
      { title: 'Sundarakanda Parayanam and Havanam', dateString: '05/04/2025 at 8.00 AM' },
      { title: 'Sri Seetarama Kalyanam', dateString: '06/04/2025 at 8.00 AM' }
    ]
  },
  {
    _id: 'default-2',
    campusName: 'Gayatri Vidya Parishad College of Engineering (A)',
    location: 'Kommadi, Visakhapatnam.',
    documentUrl: '/images/invetation/GVP-SriRama-Intivation-1.pdf',
    subEvents: [
      { title: 'Ramayana Parayanam and Havanam', dateString: '07/04/2025 to 13/04/2025 from 8 AM' },
      { title: 'Sri Seetarama Kalyanam', dateString: '14/04/2025 at 8.00 AM' }
    ]
  }
];

export default function AboutPage({ initialSection = 'overview', onNavigate }) {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 pb-20 relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 mb-4 drop-shadow-sm tracking-tight">
            About Us
          </h1>
          <p className="mt-2 text-lg text-indigo-900/80 max-w-2xl mx-auto font-medium">
            Learn more about the Gayatri Grads Association, our heritage, and our mission to unite alumni worldwide.
          </p>

          {/* Section Selector Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {aboutTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition shadow-sm ${
                  activeSection === tab.id
                    ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-indigo-500/25'
                    : 'bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white hover:text-indigo-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          
          {/* TAB 1: OVERVIEW */}
          {activeSection === 'overview' && (
            <div className="space-y-10">
              <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl space-y-6">
                <h2 className="text-3xl font-extrabold text-slate-900">Gayatri Vidya Parishad Overview</h2>
                <div className="prose max-w-none text-slate-700 leading-relaxed space-y-4 text-sm sm:text-base">
                  <p>
                    <strong>Gayatri Vidya Parishad (GVP)</strong> was established in 1988 as a pioneering educational society by a collective of visionary academicians, retired vice-chancellors, professors, and professionals dedicated to holistic higher education.
                  </p>
                  <p>
                    Over three decades, GVP has grown into one of Andhra Pradesh's most respected educational clusters, imparting top-flight technical, management, computer applications, and scientific degree courses across multiple autonomous campuses in Visakhapatnam.
                  </p>
                  <p>
                    The <strong>Gayatri Grads Association (GGA)</strong> serves as the official worldwide alumni network, bridging generations of Gayatrians across technology, engineering, enterprise, governance, and academia.
                  </p>
                </div>
              </div>

              {/* Campus Moments Carousel */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-4 text-center">Campus Highlights &amp; History</h3>
                <HomeCarousel />
              </div>
            </div>
          )}

          {/* TAB 2: MESSAGES BY CHIEF PATRONS */}
          {activeSection === 'messages' && (
            <div className="space-y-8">
              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-700 text-white font-black text-2xl flex items-center justify-center">
                    G
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Message from the President</h3>
                    <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">Gayatri Vidya Parishad</p>
                  </div>
                </div>
                <blockquote className="text-slate-700 text-base leading-relaxed italic">
                  &quot;The greatness of an institution is reflected in the integrity, competence, and service of its alumni. Our graduates carry forward the ethos of Gayatri Vidya Parishad across corporations, laboratories, and universities worldwide. We welcome each of you to actively stay connected and guide future generations.&quot;
                </blockquote>
              </div>

              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 text-white font-black text-2xl flex items-center justify-center">
                    S
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Message from the Secretary</h3>
                    <p className="text-xs text-cyan-600 font-semibold uppercase tracking-wider">Gayatri Grads Association</p>
                  </div>
                </div>
                <blockquote className="text-slate-700 text-base leading-relaxed italic">
                  &quot;Gayatri Grads Association is designed as an interactive conduit between our alumni and the institution. Whether you graduated thirty years ago or last year, your voice, expertise, and guidance are invaluable to our student body.&quot;
                </blockquote>
              </div>
            </div>
          )}

          {/* TAB 3: GOVERNING BODY */}
          {activeSection === 'governing-body' && (
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl space-y-8">
              <h2 className="text-3xl font-extrabold text-slate-900 text-center">Governing Body &amp; Leadership</h2>
              <p className="text-sm text-slate-600 text-center max-w-2xl mx-auto">
                Distinguished educators, administrators, and alumni trustees who guide the strategic growth and mission of Gayatri Vidya Parishad.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4">
                {[
                  { name: 'Dr. P. Soma Raju', role: 'Chief Patron & Secretary', org: 'Gayatri Vidya Parishad' },
                  { name: 'Prof. P.S. Rao', role: 'President', org: 'GVP Society' },
                  { name: 'Prof. A.B. Koteswara Rao', role: 'Principal & Director', org: 'GVP College of Engineering' },
                  { name: 'Executive Member', role: 'Alumni Representative', org: 'Gayatri Grads Association' },
                  { name: 'Dean of Student Affairs', role: 'Faculty Coordinator', org: 'Alumni Relations Cell' },
                  { name: 'Treasurer', role: 'Financial Trustee', org: 'Gayatri Grads Association' },
                ].map((member, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 font-bold mx-auto flex items-center justify-center text-sm">
                      {member.name.charAt(0)}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">{member.name}</h4>
                    <p className="text-xs font-semibold text-indigo-600">{member.role}</p>
                    <p className="text-[11px] text-slate-500">{member.org}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GVP HERITAGE CENTER */}
          {activeSection === 'heritage-center' && (
            <div className="space-y-8">
              <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/60 shadow-xl space-y-6">
                <h2 className="text-3xl font-extrabold text-slate-900">GVP Heritage Center &amp; Annual Celebrations</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Preserving cultural milestones, annual campus traditions, and the historical records of the founding fathers of Gayatri Vidya Parishad.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {defaultHeritageEvents.map((event) => (
                    <div key={event._id} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Campus Heritage Event</span>
                        <h3 className="font-bold text-base text-slate-900 mt-1">{event.campusName}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">📍 {event.location}</p>
                      </div>

                      <div className="space-y-2 border-t border-slate-200 pt-3">
                        {event.subEvents.map((sub, idx) => (
                          <div key={idx} className="text-xs flex items-start gap-2">
                            <span className="text-amber-500">✦</span>
                            <div>
                              <p className="font-semibold text-slate-800">{sub.title}</p>
                              <p className="text-slate-500 text-[11px]">{sub.dateString}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <a
                        href={event.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-xs font-bold rounded-xl hover:shadow-md transition"
                      >
                        <span>Download Official Program PDF</span>
                        <span>↗</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
