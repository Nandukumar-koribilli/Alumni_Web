import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function UnifiedSidebar({ isOpen, onClose, currentTab, onNavigate }) {
  const { user, isAdmin } = useAuth();
  const dashboardTab = isAdmin ? 'dashboard' : 'user-dashboard';

  // Expandable submenu states
  const [expanded, setExpanded] = useState({
    about: false,
    alumniCorner: false,
    events: false,
    adminConsole: false,
  });

  useEffect(() => {
    if (['about', 'about-overview', 'about-messages', 'about-governing', 'about-heritage'].includes(currentTab)) {
      setExpanded(prev => ({ ...prev, about: true }));
    }
    if (['alumni-connect', 'alumni-registration', 'alumni-chapters', 'alumni-stories', 'alumni-gallery', 'alumni-messages', 'alumni-stack', 'alumni-corner'].includes(currentTab)) {
      setExpanded(prev => ({ ...prev, alumniCorner: true }));
    }
    if (['events', 'upcoming-events', 'previous-events', 'events-sponsors'].includes(currentTab)) {
      setExpanded(prev => ({ ...prev, events: true }));
    }
    if (['admin', 'admin-records', 'admin-events', 'admin-stories', 'admin-notices', 'admin-contacts', 'admin-subscribers', 'admin-users'].includes(currentTab)) {
      setExpanded(prev => ({ ...prev, adminConsole: true }));
    }
  }, [currentTab]);

  const toggleExpand = (section) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const navItemClass = (active) =>
    `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group cursor-pointer ${
      active
        ? 'bg-gradient-to-r from-[#0284c7]/20 to-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400 pl-2.5 shadow-sm shadow-cyan-900/20'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  const subItemClass = (active) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer ${
      active
        ? 'text-cyan-400 font-semibold bg-cyan-950/40 border-l-2 border-cyan-400 pl-2'
        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
    }`;

  const handleClick = (tab) => {
    onNavigate(tab);
    onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Unified Vertical Sidebar */}
      <aside
        id="unified-left-sidebar"
        aria-label="Main Navigation Sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 shrink-0 bg-[#091528] text-slate-200 border-r border-[#1e3458] flex flex-col shadow-2xl transition-transform duration-300 ease-in-out lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:self-start lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Brand Header (Visible mainly on mobile drawer) */}
        <div className="flex items-center justify-between p-4 border-b border-[#1e3458] lg:hidden">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/logos/gvp-college-seal.jpg"
              alt="GVPIHLR Seal"
              className="w-9 h-9 rounded-full border border-[#d4af37] object-cover"
            />
            <div>
              <p className="text-xs font-black tracking-widest text-cyan-400 uppercase">GVPIHLR</p>
              <p className="text-xs font-semibold text-slate-200">Gayatri Grads</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Sidebar Navigation Items List */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
          {/* SECTION 1 & 2: REGULAR USER NAVIGATION (HIDDEN IN ADMIN PANEL) */}
          {!isAdmin && (
            <>
              {/* SECTION 1: DASHBOARD */}
              <div>
            <div className="px-3 pb-2 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.24em] text-cyan-400/90">
                Dashboard
              </span>
              <span className="h-1 w-1 rounded-full bg-cyan-400" />
            </div>

            <div className="space-y-1">
              {/* 1. Dashboard */}
              <div
                onClick={() => handleClick(dashboardTab)}
                className={navItemClass(currentTab === dashboardTab || currentTab === 'home')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </span>
                  <span>Dashboard</span>
                </div>
                {(currentTab === dashboardTab || currentTab === 'home') && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                )}
              </div>

              {/* 2. Career Opportunities */}
              <div
                onClick={() => handleClick('careers')}
                className={navItemClass(currentTab === 'careers')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <span>Career Opportunities</span>
                </div>
                {currentTab === 'careers' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>

              {/* 3. Settings */}
              <div
                onClick={() => handleClick('settings')}
                className={navItemClass(currentTab === 'settings')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <span>Settings</span>
                </div>
                {currentTab === 'settings' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>
            </div>
          </div>

          {/* SECTION 2: EXPLORE (MAIN WEBSITE NAVIGATION) */}
          <div>
            <div className="px-3 pb-2 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">
                Explore
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
            </div>

            <div className="space-y-1">
              {/* 5. About Us (Expandable Submenu) */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleExpand('about')}
                  aria-expanded={expanded.about}
                  className={`w-full ${navItemClass(currentTab.startsWith('about'))}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span>About Us</span>
                  </div>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      expanded.about ? 'rotate-180 text-cyan-400' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expanded.about && (
                  <div className="mt-1 ml-4 pl-3.5 border-l border-[#1e3458] space-y-1">
                    <div
                      onClick={() => handleClick('about-overview')}
                      className={subItemClass(currentTab === 'about-overview' || currentTab === 'about')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      <span>Overview</span>
                    </div>
                    <div
                      onClick={() => handleClick('about-messages')}
                      className={subItemClass(currentTab === 'about-messages')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      <span>Patrons' Messages</span>
                    </div>
                    <div
                      onClick={() => handleClick('about-governing')}
                      className={subItemClass(currentTab === 'about-governing')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      <span>Governing Body</span>
                    </div>
                    <div
                      onClick={() => handleClick('about-heritage')}
                      className={subItemClass(currentTab === 'about-heritage')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      <span>GVP Heritage Center</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 6. Alumni Corner (Expandable Submenu) */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleExpand('alumniCorner')}
                  aria-expanded={expanded.alumniCorner}
                  className={`w-full ${navItemClass(
                    currentTab.includes('alumni-') && currentTab !== 'alumni-profile'
                  )}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 group-hover:bg-sky-500/20 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </span>
                    <span>Alumni Corner</span>
                  </div>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      expanded.alumniCorner ? 'rotate-180 text-cyan-400' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expanded.alumniCorner && (
                  <div className="mt-1 ml-4 pl-3.5 border-l border-[#1e3458] space-y-1">
                    <div
                      onClick={() => handleClick('alumni-corner')}
                      className={subItemClass(currentTab === 'alumni-corner')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Corner Home</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-stack')}
                      className={subItemClass(currentTab === 'alumni-stack')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Stack / Directory</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-connect')}
                      className={subItemClass(currentTab === 'alumni-connect')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Connect</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-registration')}
                      className={subItemClass(currentTab === 'alumni-registration')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Registration</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-chapters')}
                      className={subItemClass(currentTab === 'alumni-chapters')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Chapters</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-stories')}
                      className={subItemClass(currentTab === 'alumni-stories')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Stories</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-gallery')}
                      className={subItemClass(currentTab === 'alumni-gallery')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Gallery</span>
                    </div>
                    <div
                      onClick={() => handleClick('alumni-messages')}
                      className={subItemClass(currentTab === 'alumni-messages')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Alumni Messages</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 7. Events & Reunions (Expandable Submenu) */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleExpand('events')}
                  aria-expanded={expanded.events}
                  className={`w-full ${navItemClass(
                    ['events', 'upcoming-events', 'previous-events', 'events-sponsors'].includes(currentTab)
                  )}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-pink-500/10 text-pink-400 group-hover:bg-pink-500/20 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </span>
                    <span>Events & Reunions</span>
                  </div>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      expanded.events ? 'rotate-180 text-cyan-400' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expanded.events && (
                  <div className="mt-1 ml-4 pl-3.5 border-l border-[#1e3458] space-y-1">
                    <div
                      onClick={() => handleClick('upcoming-events')}
                      className={subItemClass(currentTab === 'upcoming-events' || currentTab === 'events')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                      <span>Upcoming Events</span>
                    </div>
                    <div
                      onClick={() => handleClick('previous-events')}
                      className={subItemClass(currentTab === 'previous-events')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                      <span>Previous Events</span>
                    </div>
                    <div
                      onClick={() => handleClick('events-sponsors')}
                      className={subItemClass(currentTab === 'events-sponsors')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                      <span>Events & Sponsors</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 8. Giving Back */}
              <div
                onClick={() => handleClick('giving-back')}
                className={navItemClass(currentTab === 'giving-back')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <span>Giving Back</span>
                </div>
                {currentTab === 'giving-back' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>

              {/* 9. Corporate Connect */}
              <div
                onClick={() => handleClick('corporate-connect')}
                className={navItemClass(currentTab === 'corporate-connect')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </span>
                  <span>Corporate Connect</span>
                </div>
                {currentTab === 'corporate-connect' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>

              {/* 10. Notices */}
              <div
                onClick={() => handleClick('notices')}
                className={navItemClass(currentTab === 'notices')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </span>
                  <span>Notices</span>
                </div>
                {currentTab === 'notices' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>

              {/* 11. Contact Us */}
              <div
                onClick={() => handleClick('contact-us')}
                className={navItemClass(currentTab === 'contact-us')}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <span>Contact Us</span>
                </div>
                {currentTab === 'contact-us' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </div>
            </div>
          </div>
            </>
          )}

          {/* SECTION 3: ADMIN CONSOLE (ONLY FOR ADMIN USERS) */}
          {isAdmin && (
            <div>
              <div className="px-3 pb-2 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-amber-400">
                  Admin Console
                </span>
                <span className="h-1 w-1 rounded-full bg-amber-400" />
              </div>

              <div className="space-y-1">
                <div
                  onClick={() => handleClick('dashboard')}
                  className={navItemClass(currentTab === 'dashboard')}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </span>
                    <span>Admin Dashboard</span>
                  </div>
                  {currentTab === 'dashboard' && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </div>
              </div>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}
