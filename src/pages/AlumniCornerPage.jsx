import React from 'react';

export default function AlumniCornerPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2 p-8 sm:p-12 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">
                Alumni Hub
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Alumni Corner
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Connect with our distinguished alumni network, explore opportunities for collaboration, mentorship, and institutional advancement.
              </p>

              <div className="prose max-w-none text-slate-700 leading-relaxed space-y-4 text-sm sm:text-base border-t border-slate-100 pt-6">
                <h2 className="text-2xl font-bold text-slate-900">Welcome to Alumni Corner</h2>
                <p>
                  Connect with our distinguished alumni network and explore endless opportunities for collaboration and professional growth. Our alumni are spread across the globe in Fortune 500 tech companies, aerospace research centers, entrepreneurial ventures, and public administration.
                </p>
                <p>
                  Stay connected with your alma mater and fellow classmates through our regional chapters, annual convocations, sports carnivals, and mentorship initiatives.
                </p>
                <p className="font-semibold text-cyan-800">
                  Join us in building a stronger and more vibrant Gayatri alumni community!
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('alumni-stack')}
                  className="px-6 py-3 bg-gradient-to-r from-blue-700 to-cyan-700 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition"
                >
                  Browse Alumni Directory →
                </button>
                <button
                  onClick={() => onNavigate('alumni-registration')}
                  className="px-6 py-3 bg-slate-100 text-slate-800 font-bold text-xs rounded-xl hover:bg-slate-200 transition"
                >
                  Register / Update Profile
                </button>
              </div>
            </div>

            {/* Sidebar widgets */}
            <aside className="p-8 bg-gradient-to-b from-cyan-50/60 to-white border-l border-slate-100 space-y-6">
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 space-y-3">
                <h3 className="text-lg font-bold text-slate-900">Alumni Network</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Connect with thousands of successful alumni worldwide across 35 graduating batches.
                </p>
                <button
                  onClick={() => onNavigate('alumni-connect')}
                  className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-xs transition shadow-sm"
                >
                  Explore Alumni Connect
                </button>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 space-y-3">
                <h4 className="text-lg font-bold text-slate-900">Global Chapters</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Join active chapters in Hyderabad, Bangalore, Chennai, and the United States.
                </p>
                <button
                  onClick={() => onNavigate('alumni-chapters')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-xs transition shadow-sm"
                >
                  View Chapters
                </button>
              </div>
            </aside>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => onNavigate('alumni-chapters')}
            className="group bg-blue-50/70 border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl text-white shadow-md">
              🤝
            </div>
            <h3 className="text-lg font-bold text-slate-900 text-center">Networking Chapters</h3>
            <p className="text-center text-xs text-slate-600 mt-2">Connect with fellow graduates in your area.</p>
          </div>

          <div
            onClick={() => onNavigate('alumni-stories')}
            className="group bg-emerald-50/70 border border-emerald-100 rounded-2xl p-6 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl text-white shadow-md">
              ✍️
            </div>
            <h3 className="text-lg font-bold text-slate-900 text-center">Alumni Stories</h3>
            <p className="text-center text-xs text-slate-600 mt-2">Read inspiring career milestones of Gayatrians.</p>
          </div>

          <div
            onClick={() => onNavigate('alumni-gallery')}
            className="group bg-purple-50/70 border border-purple-100 rounded-2xl p-6 shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl text-white shadow-md">
              📷
            </div>
            <h3 className="text-lg font-bold text-slate-900 text-center">Photo Archives</h3>
            <p className="text-center text-xs text-slate-600 mt-2">Relive reunions, convocation, and sports carnivals.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
