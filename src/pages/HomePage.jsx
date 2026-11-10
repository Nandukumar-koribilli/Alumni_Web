import React, { useState, useEffect } from 'react';
import HomeCarousel from '../components/HomeCarousel';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function HomePage({ onNavigate }) {
  const { user, isAdmin } = useAuth();
  const [summary, setSummary] = useState({ totalAlumni: 1420, totalEvents: 18, activeMembers: 650 });

  useEffect(() => {
    api.getAlumniSummary()
      .then((res) => {
        if (res.data) setSummary(res.data);
      })
      .catch(() => {});
  }, []);

  const dashboardTab = isAdmin ? 'dashboard' : 'user-dashboard';

  return (
    <div className="min-h-screen w-full min-w-0 bg-gradient-to-br from-cyan-50 via-white to-purple-50">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden bg-white border-y border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.35),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(96,165,250,0.2),_transparent_24%),linear-gradient(135deg,_rgba(239,246,255,0.9)_0%,_rgba(255,255,255,0.96)_40%,_rgba(224,242,254,0.91)_100%)]" />
        <div className="absolute -left-10 top-12 h-52 w-52 rounded-full bg-cyan-200/35 blur-3xl pointer-events-none" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-8 left-1/2 h-32 w-[70%] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-200/25 via-blue-100/25 to-indigo-200/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div>
            <div className="mx-auto max-w-6xl rounded-[2rem] bg-white/40 px-4 py-6 backdrop-blur-sm sm:px-8 lg:px-12 lg:py-10">
              <div className="space-y-6 text-center">
                <div className="inline-flex items-center justify-center rounded-full border border-cyan-200 bg-white/70 px-4 py-2 shadow-sm shadow-cyan-100/80 backdrop-blur-sm">
                  <span className="text-[10px] font-black uppercase tracking-[0.34em] text-cyan-700">GVPIHLR</span>
                </div>

                <p className="text-[10px] uppercase tracking-[0.38em] font-black text-cyan-700 sm:text-xs">
                  Gayatri Vidya Parishad &amp; Gayatri Grads Association
                </p>

                <h1 className="mx-auto max-w-5xl text-[clamp(1.35rem,3vw,3rem)] font-black leading-[1.08] tracking-[-0.05em] text-slate-900">
                  Welcome to <span className="bg-gradient-to-r from-blue-700 via-cyan-700 to-indigo-700 bg-clip-text text-transparent">Gayatri Vidya Parishad &amp; Gayatri Grads Association</span>
                </h1>

                <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Empowering students with quality education and fostering lifelong connections through our vibrant alumni community.
                </p>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:justify-center">
                  <button
                    onClick={() => onNavigate(user ? dashboardTab : 'login-selection')}
                    className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/35 sm:w-auto"
                  >
                    Alumni Dashboard →
                  </button>
                  <button
                    onClick={() => onNavigate('about-overview')}
                    className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto"
                  >
                    About Us
                  </button>
                </div>
              </div>
            </div>

            {/* Dual Logos Stamp Section */}
            <div className="mt-8 flex flex-col items-center justify-center gap-8 pt-2 sm:flex-row sm:gap-16">
              <figure className="group flex flex-col items-center gap-3">
                <div className="relative aspect-square w-[clamp(7.5rem,20vw,11rem)] rounded-full bg-gradient-to-br from-cyan-200 via-white to-blue-300 p-[3px] shadow-lg shadow-cyan-200/50 transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-cyan-300/60">
                  <div className="absolute inset-[7%] rounded-full border border-cyan-200/80 transition-transform duration-700 group-hover:rotate-12" />
                  <div className="absolute inset-[13%] flex items-center justify-center rounded-full bg-white/95 shadow-inner">
                    <img 
                      src="/images/logos/img-gga.webp" 
                      alt="Gayatri Grads Association logo" 
                      className="h-[78%] w-[78%] object-contain transition-transform duration-500 group-hover:scale-105" 
                      onError={(e) => { e.target.src = '/images/logos/WhatsApp-Image-2023-11-20-at-2.36.06-PM.webp'; }}
                    />
                  </div>
                </div>
                <figcaption className="text-center">
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-cyan-800">Gayatri Grads</p>
                  <p className="text-[10px] text-slate-500 font-medium">Alumni Association</p>
                </figcaption>
              </figure>

              <figure className="group flex flex-col items-center gap-3">
                <div className="relative aspect-square w-[clamp(7.5rem,20vw,11rem)] rounded-full bg-gradient-to-br from-amber-200 via-white to-blue-300 p-[3px] shadow-lg shadow-amber-200/50 transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-amber-300/60">
                  <div className="absolute inset-[7%] rounded-full border border-amber-200/80 transition-transform duration-700 group-hover:-rotate-12" />
                  <div className="absolute inset-[13%] flex items-center justify-center rounded-full bg-white/95 shadow-inner overflow-hidden">
                    <img 
                      src="/images/logos/gvp-college-seal.jpg" 
                      alt="GVP College seal" 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                  </div>
                </div>
                <figcaption className="text-center">
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-800">GVP Seal</p>
                  <p className="text-[10px] text-slate-500 font-medium">Gayatri Vidya Parishad</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Main Home Content Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        
        {/* Interactive Carousel */}
        <div>
          <div className="text-center mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.26em] text-cyan-600">Moments &amp; Memories</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Life at Gayatri Vidya Parishad</h2>
          </div>
          <HomeCarousel />
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-2xl font-bold">
              🎯
            </div>
            <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To be a beacon of transformative education, fostering academic excellence, ethical integrity, and societal responsibility, empowering students and alumni to lead innovation globally.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl font-bold">
              🚀
            </div>
            <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To build a lifelong community of Gayatri alumni, creating collaborative platforms for knowledge sharing, career mentorship, scholarships, and institutional advancement across worldwide chapters.
            </p>
          </div>
        </div>

        {/* Quick Access Action Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            onClick={() => onNavigate('alumni-stack')}
            className="group bg-gradient-to-br from-white to-cyan-50/50 p-6 rounded-2xl border border-slate-200 hover:border-cyan-400 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">👥</span>
            <h4 className="font-bold text-base text-slate-900 group-hover:text-cyan-700 transition">Alumni Directory</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">Search batchmates by year, branch, company, and location.</p>
          </div>

          <div
            onClick={() => onNavigate('upcoming-events')}
            className="group bg-gradient-to-br from-white to-pink-50/50 p-6 rounded-2xl border border-slate-200 hover:border-pink-400 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">📅</span>
            <h4 className="font-bold text-base text-slate-900 group-hover:text-pink-700 transition">Events & Reunions</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">RSVP to chapter meets in Hyderabad, Bengaluru & campus reunions.</p>
          </div>

          <div
            onClick={() => onNavigate('giving-back')}
            className="group bg-gradient-to-br from-white to-emerald-50/50 p-6 rounded-2xl border border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">💝</span>
            <h4 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition">Giving Back</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">Support student scholarships and university initiatives via UPI QR.</p>
          </div>

          <div
            onClick={() => onNavigate('corporate-connect')}
            className="group bg-gradient-to-br from-white to-purple-50/50 p-6 rounded-2xl border border-slate-200 hover:border-purple-400 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">💼</span>
            <h4 className="font-bold text-base text-slate-900 group-hover:text-purple-700 transition">Corporate Connect</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">Explore alumni ventures, startup founders, and partnerships.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
