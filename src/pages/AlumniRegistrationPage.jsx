import React from 'react';

export default function AlumniRegistrationPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Alumni Registration and Membership
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8 font-medium">
            Welcome to the registration page for Gayatri Grads Association. Please take a moment to review our membership opportunities.
          </p>
          <button
            onClick={() => onNavigate('user-login')}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-900 bg-white rounded-full shadow-lg hover:bg-blue-50 transition-all transform hover:-translate-y-1 hover:shadow-xl cursor-pointer"
          >
            Click here to Register
            <svg className="ml-3 w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Membership Categories */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center border-b border-slate-100 pb-4">
                <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </span>
                Membership Categories
              </h2>
              
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-r-lg">
                <p className="text-amber-800 font-bold text-sm">
                  Note: Whoever opts for the below membership category have to pay the Registration Fee in addition to the Membership Fee.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-700 bg-slate-100 py-2 px-4 rounded-lg inline-block mb-3">
                    One-Time Registration Fee
                  </h3>
                  <p className="text-sm text-slate-600 mb-2">Any alumni from the Gayatri Vidya Parishad institutions (UG and PG) are eligible to register.</p>
                  <ul className="space-y-3 mt-4 text-sm">
                    <li className="flex items-center p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                      <span className="text-slate-700"><strong>Above Five years</strong> (Passed out before 2020) — <span className="font-bold text-indigo-700">₹500/-</span> (Rupees Five hundred only)</span>
                    </li>
                    <li className="flex items-center p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                      <span className="text-slate-700"><strong>Below Five years</strong> (Passed from 2020 onwards) — <span className="font-bold text-indigo-700">₹300/-</span> (Rupees Three hundred only)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-base font-bold text-slate-700 bg-slate-100 py-2 px-4 rounded-lg inline-block mb-3">
                    Annual &amp; Life Memberships
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                      <h4 className="font-bold text-slate-800">Annual Membership</h4>
                      <p className="text-xs text-slate-500 mt-1">Renewed annually</p>
                      <p className="text-lg font-black text-indigo-700 mt-2">₹1,000 / year</p>
                    </div>
                    <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50">
                      <h4 className="font-bold text-slate-800">Life Membership</h4>
                      <p className="text-xs text-slate-500 mt-1">Lifetime benefits &amp; voting rights</p>
                      <p className="text-lg font-black text-indigo-700 mt-2">₹5,000 one-time</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>

          {/* Right Info Box */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Why Join?</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">✓</span>
                  Access global chapter directories and alumni circles
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">✓</span>
                  Career mentoring and startup advisory network
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">✓</span>
                  Invitations to college annual meets &amp; summits
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-600 font-bold">✓</span>
                  Library and campus facility privileges
                </li>
              </ul>
              <button
                onClick={() => onNavigate('user-login')}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700 transition"
              >
                Register Online Now
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm text-center">
              <h4 className="text-sm font-bold text-slate-900">Need Assistance?</h4>
              <p className="text-xs text-slate-500 mt-1">Contact the Alumni Relations Cell at Rushikonda</p>
              <button
                onClick={() => onNavigate('contact')}
                className="mt-3 text-xs font-bold text-indigo-600 hover:underline"
              >
                Contact Secretariat →
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
