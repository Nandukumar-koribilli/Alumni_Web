import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AdminLoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.login({ email, password });
      if (!res.token || !res.user) {
        setError(res.message || 'Unable to sign in. Please verify your credentials.');
        return;
      }

      if (!['admin', 'editor', 'manager', 'super-admin'].includes(res.user.role)) {
        setError('Only accounts authorized by an administrator can access this portal.');
        return;
      }

      login(res.token, res.user);
      onNavigate('dashboard');
    } catch (err) {
      setError(err.message || 'Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f4ef] px-4 py-8 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-36 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-rose-200/40 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_100px_rgba(47,24,20,0.16)] lg:min-h-[600px] lg:grid-cols-[1.02fr_0.98fr]">
        
        {/* Left Dark Maroon Brand Banner */}
        <section className="relative isolate flex min-h-[330px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#4c111b] via-[#731d2b] to-[#9c4a31] p-7 text-white sm:p-10 lg:p-12">
          <div aria-hidden="true" className="absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full border-[46px] border-white/[0.07]" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-amber-400/10 blur-2xl" />

          <div className="flex items-center gap-4">
            <div className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-lg ring-1 ring-white/40 sm:h-20 sm:w-20">
              <img
                src="/images/logos/gvp-college-seal.jpg"
                alt="GVPIHLR seal"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-amber-200">Administration Portal</p>
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Gayatri Vidya Parishad</h2>
            </div>
          </div>

          <div className="my-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/20 px-3.5 py-1.5 text-xs font-semibold text-amber-200 border border-amber-300/20">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Secured Administrative Gateway
            </div>
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl text-white">
              Institutional Records &amp; Content Management
            </h3>
            <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed max-w-sm">
              Authorize alumni registrations, review event RSVPs, manage community stories, publish notifications and curate gallery content.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-rose-200/80">
            <span>GVPIHLR Secretariat</span>
            <button
              onClick={() => onNavigate('login-selection')}
              className="hover:text-white transition font-semibold"
            >
              ← Switch Portal
            </button>
          </div>
        </section>

        {/* Right Form Card */}
        <section className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-12">
          <div className="w-full max-w-md mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a4a31]">Authorized Access</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900">Sign in to Console</h1>
            <p className="mt-2 text-sm text-slate-500">
              Enter your institutional credentials to open the administrative dashboard.
            </p>

            {error && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">Administrator Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gvpce.ac.in"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9a4a31] focus:ring-2 focus:ring-[#9a4a31]/15"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="text-xs font-medium text-[#9a4a31] hover:underline"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#9a4a31] focus:ring-2 focus:ring-[#9a4a31]/15"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#1a3558] to-[#2d4f7d] py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Authenticating…' : 'Access Administration Console'}
              </button>
            </form>

            <div className="mt-8 text-center text-xs text-slate-400">
              Protected by Gayatri Vidya Parishad Information Security Policy
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
