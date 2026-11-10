import React from 'react';
import HomeCarousel from '../components/HomeCarousel';

const socialLinks = [
  { label: 'Facebook', shortLabel: 'f', href: 'https://www.facebook.com/people/Gayatri-Gradsassociation/pfbid0by9Ut2stFfGxLDQoa1DQXi2rid75rMXJPW5J7YaUw9XRPN9eVpjyd4RkXnh9CWwXl/' },
  { label: 'LinkedIn', shortLabel: 'in', href: 'https://www.linkedin.com/company/gayatri-grads-association/' },
  { label: 'YouTube', shortLabel: '▶', href: 'https://www.youtube.com/@GayatriGradsAssociation' },
  { label: 'X', shortLabel: '𝕏', href: 'https://x.com/gayatrigrads' },
  { label: 'Instagram', shortLabel: '◎', href: 'https://www.instagram.com/gayatrigradsassociation' },
];

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800 antialiased selection:bg-cyan-500 selection:text-white">

      {/* ─── Compact Top Header ─── */}
      <header className="sticky top-0 z-50 w-full bg-[#0a192f] text-white border-b border-[#1e3458] shadow-lg backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left: Brand */}
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/images/logos/gvp-college-seal.jpg"
                alt="GVPIHLR Seal"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#d4af37] object-cover shadow-md"
              />
              <div className="hidden sm:block">
                <p className="text-[10px] font-black tracking-[0.28em] text-cyan-400 uppercase leading-none">GVPIHLR</p>
                <p className="text-xs font-semibold text-slate-200 mt-0.5">Gayatri Grads Association</p>
              </div>
              <p className="sm:hidden text-xs font-black tracking-widest text-cyan-400 uppercase">GVPIHLR</p>
            </div>

            {/* Right: Sign In / Register */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => onNavigate('user-login')}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => onNavigate('login-selection')}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#0a192f] text-xs sm:text-sm font-bold transition shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Hero Banner ─── */}
      <div className="relative overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.35),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(96,165,250,0.2),_transparent_24%),linear-gradient(135deg,_rgba(239,246,255,0.9)_0%,_rgba(255,255,255,0.96)_40%,_rgba(224,242,254,0.91)_100%)]" />
        <div className="absolute -left-10 top-12 h-52 w-52 rounded-full bg-cyan-200/35 blur-3xl pointer-events-none" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-white/40 px-4 py-8 backdrop-blur-sm sm:px-8 lg:px-12 lg:py-12">
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center justify-center rounded-full border border-cyan-200 bg-white/70 px-4 py-2 shadow-sm shadow-cyan-100/80 backdrop-blur-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.34em] text-cyan-700">GVPIHLR</span>
              </div>

              <p className="text-[10px] uppercase tracking-[0.38em] font-black text-cyan-700 sm:text-xs">
                Gayatri Vidya Parishad &amp; Gayatri Grads Association
              </p>

              <h1 className="mx-auto max-w-5xl text-[clamp(1.5rem,3.5vw,3.2rem)] font-black leading-[1.08] tracking-[-0.05em] text-slate-900">
                Welcome to <span className="bg-gradient-to-r from-blue-700 via-cyan-700 to-indigo-700 bg-clip-text text-transparent"> GVPIHLR</span>
              </h1>

              <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Empowering students with quality education and fostering lifelong connections through our vibrant alumni community of 30,000+ graduates across the globe.
              </p>

              <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
                <button
                  onClick={() => onNavigate('login-selection')}
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/35 sm:w-auto cursor-pointer"
                >
                  Join Alumni Network →
                </button>
                <button
                  onClick={() => onNavigate('user-login')}
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-8 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto cursor-pointer"
                >
                  Sign In to Dashboard
                </button>
              </div>
            </div>
          </div>

          {/* Dual Logos */}
          <div className="mt-10 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16">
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
                <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-800">GVPIHLR</p>
                <p className="text-[10px] text-slate-500 font-medium">Gayatri Vidya Parishad</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* ─── Main Landing Content ─── */}
      <div className="flex-1 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">

        {/* Carousel */}
        <div>
          <div className="text-center mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.26em] text-cyan-600">Moments &amp; Memories</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">Life at Gayatri Vidya Parishad</h2>
          </div>
          <HomeCarousel />
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-2xl font-bold">🎯</div>
            <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To be a beacon of transformative education, fostering academic excellence, ethical integrity, and societal responsibility, empowering students and alumni to lead innovation globally.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl font-bold">🚀</div>
            <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To build a lifelong community of Gayatri alumni, creating collaborative platforms for knowledge sharing, career mentorship, scholarships, and institutional advancement across worldwide chapters.
            </p>
          </div>
        </div>

        {/* Why Join CTA */}
        <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-[#0a192f] via-[#0f2d57] to-[#1a365d] p-8 sm:p-12 text-white shadow-xl text-center space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-800">
            JOIN OUR ALUMNI COMMUNITY
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Connect with 30,000+ Alumni Worldwide
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Access your alumni dashboard, search batchmates, RSVP for chapter meetups, explore career referrals, support scholarships, and stay connected with Gayatri Vidya Parishad.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('login-selection')}
              className="px-8 py-3.5 rounded-full bg-cyan-500 text-[#0a192f] font-bold text-sm hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              Get Started 
            </button>
            <button
              onClick={() => onNavigate('user-login')}
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition cursor-pointer"
            >
              Already a member? Sign In
            </button>
          </div>
        </div>

        {/* Quick Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '👥', title: 'Alumni Directory', desc: 'Search batchmates by year, branch, company, and location.', color: 'cyan' },
            { icon: '📅', title: 'Events & Reunions', desc: 'RSVP to chapter meets in Hyderabad, Bengaluru & campus reunions.', color: 'pink' },
            { icon: '💝', title: 'Giving Back', desc: 'Support student scholarships and university initiatives via UPI QR.', color: 'emerald' },
            { icon: '💼', title: 'Corporate Connect', desc: 'Explore alumni ventures, startup founders, and partnerships.', color: 'purple' },
          ].map((card) => (
            <div
              key={card.title}
              className={`group bg-gradient-to-br from-white to-${card.color}-50/50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition`}
            >
              <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">{card.icon}</span>
              <h4 className="font-bold text-base text-slate-900">{card.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Landing Footer ─── */}
      <footer className="gvp-footer relative isolate overflow-hidden border-t border-indigo-300/20 text-white shadow-[0_-8px_40px_rgba(79,70,229,0.18)]">
        <div aria-hidden="true" className="h-1 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-600" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 items-start">

            {/* Col 1: Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/images/logos/gvp-college-seal.jpg" alt="GVP Seal" className="w-12 h-12 rounded-full border-2 border-[#d4af37] object-cover" />
                <div>
                  <p className="text-sm font-black text-white tracking-wide">Gayatri Vidya Parishad</p>
                  <p className="text-[10px] font-semibold text-violet-300/80 tracking-wider uppercase">Gayatri Grads Alumni Association</p>
                </div>
              </div>
              <p className="text-xs text-indigo-200/70 leading-relaxed max-w-xs">
                Uniting generations of Gayatri graduates through mentorship, community events, and lifelong professional support.
              </p>
              <div className="flex gap-2 pt-1">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-indigo-200 hover:bg-white/20 hover:text-white transition"
                  >
                    {s.shortLabel}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Address */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-violet-300">Campus Address</h4>
              <p className="text-xs text-indigo-200/70 leading-relaxed">
                Gayatri Vidya Parishad College for Degree &amp; PG Courses (A)<br />
                Rushikonda, Visakhapatnam — 530045,<br />
                Andhra Pradesh, India
              </p>
            </div>

            {/* Col 3: Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <iframe
                title="GVP Rushikonda Campus Map"
                src="https://www.google.com/maps?q=17.7775896,83.376192&z=15&output=embed"
                className="w-full h-40"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-indigo-300/60">
            <p>© {new Date().getFullYear()} Gayatri Grads Association. All rights reserved.</p>
            <button
              onClick={() => onNavigate('login-selection')}
              className="text-cyan-400 hover:text-cyan-300 font-bold transition cursor-pointer"
            >
              Sign In to Access Full Portal →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
