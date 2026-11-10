import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function Header({ currentTab, onNavigate }) {
  const { user, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.getNotifications()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setNotifications(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'directory', label: 'Alumni Directory' },
    { id: 'events', label: 'Events & Reunions' },
    { id: 'stories', label: 'Stories' },
    { id: 'corporate', label: 'Corporate Connect' },
    { id: 'heritage', label: 'Heritage' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
      {/* 1. Top Ticker Bar */}
      <div className="bg-brand-navy text-slate-200 text-xs py-1.5 px-4 overflow-hidden border-b border-blue-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1 overflow-hidden">
            <span className="bg-brand-gold text-brand-navy font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase whitespace-nowrap">
              Announcement
            </span>
            <div className="overflow-hidden whitespace-nowrap flex-1">
              <div className="inline-block animate-ticker">
                {notifications.length > 0 ? (
                  notifications.map((n, i) => (
                    <span key={i} className="mx-6 hover:text-brand-gold cursor-pointer">
                      ★ {n.title}
                    </span>
                  ))
                ) : (
                  <span>
                    ★ Welcome to Gayatri Vidya Parishad Alumni Network! Registrations for Annual Reunion 2026 are now open!
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-300 pl-4 border-l border-slate-700">
            <span>alumni@gvpce.ac.in</span>
            <span>+91 891 2739507</span>
          </div>
        </div>
      </div>

      {/* 2. Main Branding Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
        >
          <img 
            src="/images/logos/gvp-logo.png" 
            alt="GVP Logo" 
            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-brand-navy leading-tight">
              GAYATRI VIDYA PARISHAD
            </h1>
            <p className="text-xs text-brand-gold font-medium tracking-wide">
              COLLEGE OF ENGINEERING (AUTONOMOUS) • ALUMNI PORTAL
            </p>
          </div>
        </div>

        {/* User Auth Actions Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('profile')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                  currentTab === 'profile'
                    ? 'bg-blue-50 border-brand-light text-brand-blue'
                    : 'border-slate-300 text-slate-700 hover:border-brand-navy hover:text-brand-navy'
                }`}
              >
                👤 My Profile ({user.name.split(' ')[0]})
              </button>

              {isAdmin && (
                <button
                  onClick={() => onNavigate('admin')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                    currentTab === 'admin'
                      ? 'bg-amber-50 border-amber-500 text-amber-700'
                      : 'border-amber-300 bg-amber-50/50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  ⚡ Admin Panel
                </button>
              )}

              <button
                onClick={logout}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('login')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-brand-navy hover:bg-slate-100 transition"
              >
                Sign In
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-brand-navy text-white hover:bg-brand-blue shadow-sm transition"
              >
                Join Alumni
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* 3. Navigation Bar (Desktop) */}
      <nav className="hidden lg:block bg-slate-50/80 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3.5 py-2.5 text-xs font-semibold tracking-wide transition border-b-2 ${
                    active
                      ? 'border-brand-navy text-brand-navy bg-white'
                      : 'border-transparent text-slate-600 hover:text-brand-navy hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="text-xs text-brand-gold font-bold tracking-widest uppercase">
            #GayatriansForever
          </div>
        </div>
      </nav>

      {/* 4. Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1 shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { onNavigate(item.id); setMobileMenuOpen(false); }}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                currentTab === item.id ? 'bg-blue-50 text-brand-navy font-bold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-200 space-y-2">
            {user ? (
              <>
                <button
                  onClick={() => { onNavigate('profile'); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-sm font-semibold text-brand-blue"
                >
                  My Profile ({user.name})
                </button>
                {isAdmin && (
                  <button
                    onClick={() => { onNavigate('admin'); setMobileMenuOpen(false); }}
                    className="block w-full text-left px-3 py-2 rounded-md text-sm font-semibold text-amber-700 bg-amber-50"
                  >
                    Admin Dashboard
                  </button>
                )}
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-sm text-red-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                  className="w-full py-2 text-center text-sm font-semibold border border-slate-300 rounded-lg text-brand-navy"
                >
                  Sign In
                </button>
                <button
                  onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }}
                  className="w-full py-2 text-center text-sm font-semibold bg-brand-navy text-white rounded-lg"
                >
                  Join Alumni
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
