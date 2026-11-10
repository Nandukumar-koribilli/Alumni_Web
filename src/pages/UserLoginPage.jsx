import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const fieldClassName =
  'mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-[#9a4a31] focus:ring-2 focus:ring-[#9a4a31]/15 text-sm';

export default function UserLoginPage({ onNavigate, initialTab = 'signin' }) {
  const { user, login } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Sign In form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  useEffect(() => {
    if (user) {
      if (['admin', 'editor', 'manager', 'super-admin'].includes(user.role)) {
        onNavigate('dashboard');
      } else {
        onNavigate('user-dashboard');
      }
    }
  }, [user, onNavigate]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login({ email: loginEmail, password: loginPassword });
      if (res.token && res.user) {
        login(res.token, res.user);
        onNavigate('user-dashboard');
      } else {
        setError(res.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError(err.message || 'Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.register({
        name: regName,
        email: regEmail,
        password: regPassword,
      });
      if (res.token && res.user) {
        login(res.token, res.user);
        setSuccess('Registration successful! Redirecting...');
        setTimeout(() => onNavigate('user-dashboard'), 1000);
      } else {
        setError(res.message || 'Registration failed.');
      }
    } catch (err) {
      setError(err.message || 'Registration error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-4 py-8 sm:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_100px_rgba(47,24,20,0.16)] md:min-h-[560px] md:grid-cols-[0.82fr_1.18fr]">
        
        {/* Left Burgundy Banner */}
        <section className="relative flex min-h-56 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#4c111b] via-[#731d2b] to-[#9c4a31] px-6 py-8 text-center text-white md:min-h-full">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full border-[30px] border-white/[0.08]" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white p-2 shadow-xl ring-1 ring-white/50">
            <img
              src="/images/logos/gvp-college-seal.jpg"
              alt="Gayatri Vidya Parishad College seal"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <h2 className="relative mt-5 text-2xl font-bold">Gayatri Vidya Parishad</h2>
          <p className="relative mt-2 text-sm text-rose-100">One community. A lifetime of connection.</p>
          <div className="mt-8">
            <button
              onClick={() => onNavigate('login-selection')}
              className="text-xs font-semibold text-rose-200 hover:text-white transition flex items-center gap-1.5"
            >
              ← Back to portal selection
            </button>
          </div>
        </section>

        {/* Right Form Card */}
        <section className="flex items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-md">
            {/* Tab switchers */}
            <div className="flex border-b border-slate-200 mb-6">
              <button
                type="button"
                onClick={() => { setActiveTab('signin'); setError(''); }}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition ${
                  activeTab === 'signin'
                    ? 'border-[#9a4a31] text-[#9a4a31]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('register'); setError(''); }}
                className={`flex-1 py-3 text-sm font-bold border-b-2 transition ${
                  activeTab === 'register'
                    ? 'border-[#9a4a31] text-[#9a4a31]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Create Account
              </button>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a4a31]">
              {activeTab === 'signin' ? 'Alumni Portal' : 'New Member'}
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-[#281b1a]">
              {activeTab === 'signin' ? 'Welcome Back' : 'Join Gayatri Grads'}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {activeTab === 'signin'
                ? 'Sign in to access your alumni profile, connect with fellow graduates, and explore events.'
                : 'Register your details to stay connected with batchmates, participate in mentoring, and receive updates.'}
            </p>

            {error && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-semibold">
                {error}
              </div>
            )}
            {success && (
              <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700 font-semibold">
                {success}
              </div>
            )}

            {activeTab === 'signin' ? (
              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="alumni@example.com"
                    className={fieldClassName}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className={fieldClassName}
                  />
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-500">Need help? Contact college secretariat</span>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 rounded-xl bg-[#9a4a31] py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-900/20 hover:bg-[#833a23] transition disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Signing in…' : 'Sign In'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Srikar Sharma"
                    className={fieldClassName}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="name@alumni.gvpce.ac.in"
                    className={fieldClassName}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className={fieldClassName}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Confirm Password</label>
                  <input
                    type="password"
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className={fieldClassName}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 rounded-xl bg-[#9a4a31] py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-900/20 hover:bg-[#833a23] transition disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Creating Account…' : 'Register Account'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
