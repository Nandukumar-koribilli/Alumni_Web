import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AppLayout from './components/AppLayout';

// Landing (pre-login)
import LandingPage from './pages/LandingPage';

// Pages (post-login)
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AlumniCornerPage from './pages/AlumniCornerPage';
import AlumniConnectPage from './pages/AlumniConnectPage';
import AlumniStackPage from './pages/AlumniStackPage';
import AlumniRegistrationPage from './pages/AlumniRegistrationPage';
import AlumniChaptersPage from './pages/AlumniChaptersPage';
import StoriesPage from './pages/StoriesPage';
import GalleryPage from './pages/GalleryPage';
import AlumniMessagesPage from './pages/AlumniMessagesPage';
import AlumniNewsPage from './pages/AlumniNewsPage';
import ProfilePage from './pages/ProfilePage';
import EventsPage from './pages/EventsPage';
import UpcomingEventsPage from './pages/UpcomingEventsPage';
import PreviousEventsPage from './pages/PreviousEventsPage';
import EventsSponsorsPage from './pages/EventsSponsorsPage';
import GivingBackPage from './pages/GivingBackPage';
import CorporatePage from './pages/CorporatePage';
import CareersPage from './pages/CareersPage';
import NoticesPage from './pages/NoticesPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import UserDashboardPage from './pages/UserDashboardPage';

// Standalone Auth Pages
import LoginSelectionPage from './pages/LoginSelectionPage';
import UserLoginPage from './pages/UserLoginPage';
import AdminLoginPage from './pages/AdminLoginPage';

/* ─── Inner router that has access to useAuth() ─── */
function AppRouter() {
  const { user, loading, isAdmin } = useAuth();

  const [currentTab, setCurrentTab] = useState(() => {
    const hash = window.location.hash.replace('#', '').replace(/^\//, '');
    return hash || 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').replace(/^\//, '');
      if (hash) setCurrentTab(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (tab) => {
    const cleanTab = tab.replace(/^\//, '');
    setCurrentTab(cleanTab);
    window.location.hash = cleanTab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // When user is authenticated and lands on "home" or auth pages, automatically move to dashboard
  useEffect(() => {
    if (user && !loading) {
      const redirectTriggers = ['home', '', 'login-selection', 'user-login', 'user-register', 'admin-login', 'login'];
      if (redirectTriggers.includes(currentTab)) {
        // First-time alumni must complete their profile before accessing the dashboard
        if (!isAdmin && !user.profileCompleted) {
          navigateTo('profile');
        } else {
          const dest = isAdmin ? 'dashboard' : 'user-dashboard';
          navigateTo(dest);
        }
      }
      // In Admin Panel, keep admin users strictly inside the Admin Dashboard section
      if (isAdmin && currentTab !== 'dashboard' && currentTab !== 'admin') {
        navigateTo('dashboard');
      }
      // Block non-admin users who haven't completed their profile from accessing anything except profile
      if (!isAdmin && !user.profileCompleted && currentTab !== 'profile') {
        navigateTo('profile');
      }
    }
  }, [user, loading, currentTab, isAdmin]);

  // While checking stored token, show a brief loader
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600" />
          <p className="mt-4 text-xs font-semibold text-slate-500">Connecting to Gayatri Grads…</p>
        </div>
      </div>
    );
  }

  // ── Auth pages (accessible when not logged in) ──
  const authPages = ['login-selection', 'user-login', 'user-register', 'admin-login', 'login'];
  if (!user && authPages.includes(currentTab)) {
    switch (currentTab) {
      case 'login-selection':
        return <LoginSelectionPage onNavigate={navigateTo} />;
      case 'user-login':
        return <UserLoginPage onNavigate={navigateTo} initialTab="signin" />;
      case 'user-register':
        return <UserLoginPage onNavigate={navigateTo} initialTab="register" />;
      case 'admin-login':
      case 'login':
        return <AdminLoginPage onNavigate={navigateTo} />;
      default:
        return <LoginSelectionPage onNavigate={navigateTo} />;
    }
  }

  // ── NOT logged in → show ONLY Landing Page ──
  if (!user) {
    return <LandingPage onNavigate={navigateTo} />;
  }

  // ── LOGGED IN → Show EVERYTHING inside AppLayout (Sidebar + Header + Content + Footer) ──
  const renderPage = () => {
    if (isAdmin) {
      return <AdminPage onNavigate={navigateTo} />;
    }
    switch (currentTab) {
      // Direct dashboard routes
      case 'user-dashboard':
        return <UserDashboardPage onNavigate={navigateTo} />;
      case 'dashboard':
      case 'admin':
        return <AdminPage onNavigate={navigateTo} />;

      // Core Home & About
      case 'home':
        return <UserDashboardPage onNavigate={navigateTo} />;
      case 'about':
      case 'about-overview':
        return <AboutPage onNavigate={navigateTo} initialSection="overview" />;
      case 'about-messages':
        return <AboutPage onNavigate={navigateTo} initialSection="messages" />;
      case 'about-governing':
        return <AboutPage onNavigate={navigateTo} initialSection="governing-body" />;
      case 'about-heritage':
        return <AboutPage onNavigate={navigateTo} initialSection="heritage-center" />;

      // Alumni Corner
      case 'alumni-corner':
        return <AlumniCornerPage onNavigate={navigateTo} />;
      case 'alumni-connect':
        return <AlumniConnectPage onNavigate={navigateTo} />;
      case 'alumni-registration':
        return <AlumniRegistrationPage onNavigate={navigateTo} />;
      case 'alumni-chapters':
        return <AlumniChaptersPage onNavigate={navigateTo} />;
      case 'alumni-stories':
        return <StoriesPage onNavigate={navigateTo} />;
      case 'alumni-gallery':
        return <GalleryPage onNavigate={navigateTo} />;
      case 'alumni-messages':
        return <AlumniMessagesPage onNavigate={navigateTo} />;
      case 'alumni-news':
        return <AlumniNewsPage onNavigate={navigateTo} />;
      case 'alumni-stack':
      case 'directory':
        return <AlumniStackPage onNavigate={navigateTo} />;
      case 'alumni-profile':
      case 'profile':
        return <ProfilePage onNavigate={navigateTo} />;

      // Events
      case 'events':
        return <EventsPage onNavigate={navigateTo} />;
      case 'upcoming-events':
        return <UpcomingEventsPage onNavigate={navigateTo} />;
      case 'previous-events':
        return <PreviousEventsPage onNavigate={navigateTo} />;
      case 'events-sponsors':
        return <EventsSponsorsPage onNavigate={navigateTo} />;

      // Engagement & Giving Back
      case 'giving-back':
        return <GivingBackPage onNavigate={navigateTo} />;
      case 'corporate-connect':
      case 'corporate':
        return <CorporatePage onNavigate={navigateTo} />;
      case 'careers':
        return <CareersPage onNavigate={navigateTo} />;
      case 'notices':
        return <NoticesPage onNavigate={navigateTo} />;
      case 'contact-us':
      case 'contact':
        return <ContactPage onNavigate={navigateTo} />;

      default:
        return isAdmin ? <AdminPage onNavigate={navigateTo} /> : <UserDashboardPage onNavigate={navigateTo} />;
    }
  };

  return (
    <AppLayout currentTab={currentTab} onNavigate={navigateTo}>
      {renderPage()}
    </AppLayout>
  );
}

/* ─── Root App wraps AuthProvider around the router ─── */
export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
