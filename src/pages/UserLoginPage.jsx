import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const selectClassName =
  'mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-[#9a4a31] focus:ring-2 focus:ring-[#9a4a31]/15 text-sm bg-white appearance-none cursor-pointer disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed';

export default function UserLoginPage({ onNavigate }) {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Dropdown data
  const [years, setYears] = useState([]);
  const [courses, setCourses] = useState([]);
  const [regNos, setRegNos] = useState([]);
  const [names, setNames] = useState([]);

  // Selected values
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedRegNo, setSelectedRegNo] = useState('');
  const [selectedName, setSelectedName] = useState('');

  // Loading states for each dropdown
  const [loadingYears, setLoadingYears] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingRegNos, setLoadingRegNos] = useState(false);
  const [loadingNames, setLoadingNames] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (['admin', 'editor', 'manager', 'super-admin'].includes(user.role)) {
        onNavigate('dashboard');
      } else {
        onNavigate('user-dashboard');
      }
    }
  }, [user, onNavigate]);

  // Load years on mount
  const fetchYears = () => {
    setLoadingYears(true);
    setError('');
    api.getLoginYears()
      .then(res => {
        if (res.success && Array.isArray(res.data)) {
          setYears(res.data);
        } else {
          setError(res.message || 'Failed to load years');
        }
      })
      .catch((err) => setError(err.message || 'Failed to load years'))
      .finally(() => setLoadingYears(false));
  };

  useEffect(() => {
    fetchYears();
  }, []);

  // When year changes → load courses
  useEffect(() => {
    setCourses([]);
    setRegNos([]);
    setNames([]);
    setSelectedCourse('');
    setSelectedRegNo('');
    setSelectedName('');

    if (!selectedYear) return;

    setLoadingCourses(true);
    api.getLoginCourses(selectedYear)
      .then(res => {
        if (res.success) setCourses(res.data || []);
      })
      .catch(() => setError('Failed to load courses'))
      .finally(() => setLoadingCourses(false));
  }, [selectedYear]);

  // When course changes → load reg numbers
  useEffect(() => {
    setRegNos([]);
    setNames([]);
    setSelectedRegNo('');
    setSelectedName('');

    if (!selectedYear || !selectedCourse) return;

    setLoadingRegNos(true);
    api.getLoginRegNos(selectedYear, selectedCourse)
      .then(res => {
        if (res.success) setRegNos(res.data || []);
      })
      .catch(() => setError('Failed to load registration numbers'))
      .finally(() => setLoadingRegNos(false));
  }, [selectedYear, selectedCourse]);

  // When regNo changes → load names
  useEffect(() => {
    setNames([]);
    setSelectedName('');

    if (!selectedYear || !selectedCourse || !selectedRegNo) return;

    setLoadingNames(true);
    api.getLoginNames(selectedYear, selectedCourse, selectedRegNo)
      .then(res => {
        if (res.success) {
          setNames(res.data || []);
          // Auto-select if only one name
          if (res.data && res.data.length === 1) {
            setSelectedName(res.data[0]);
          }
        }
      })
      .catch(() => setError('Failed to load names'))
      .finally(() => setLoadingNames(false));
  }, [selectedYear, selectedCourse, selectedRegNo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedYear || !selectedCourse || !selectedRegNo || !selectedName) {
      setError('Please select all fields to continue.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.alumniLogin({
        year: selectedYear,
        course: selectedCourse,
        regNo: selectedRegNo,
        name: selectedName
      });

      if (res.success && res.token && res.user) {
        login(res.token, res.user);
        setSuccess('Login successful! Redirecting...');
        // First-time login → go to profile completion; returning user → dashboard
        const dest = res.user.profileCompleted ? 'user-dashboard' : 'profile';
        setTimeout(() => onNavigate(dest), 800);
      } else {
        setError(res.message || 'Login failed. Please check your details.');
      }
    } catch (err) {
      setError(err.message || 'Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const allSelected = selectedYear && selectedCourse && selectedRegNo && selectedName;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f4ef] px-4 py-8 sm:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_100px_rgba(47,24,20,0.16)] md:min-h-[600px] md:grid-cols-[0.82fr_1.18fr]">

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

          <div className="relative mt-6 rounded-xl bg-white/10 backdrop-blur-sm px-4 py-3 text-xs text-rose-100 leading-5 max-w-xs">
            <span className="font-bold text-white">How to login:</span><br/>
            Select your Year of Joining → Course → Registration No → Name from the dropdowns to verify your identity.
          </div>

          <div className="mt-6">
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
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a4a31]">
              Alumni Portal
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-[#281b1a]">
              Welcome Back
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Verify your identity by selecting your batch details from the dropdowns below.
            </p>

            {error && (
              <div className="mt-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-semibold flex items-center justify-between">
                <span>{error}</span>
                {error.includes('Failed to load') && (
                  <button
                    type="button"
                    onClick={fetchYears}
                    className="ml-2 font-bold underline hover:text-rose-950 cursor-pointer"
                  >
                    Retry
                  </button>
                )}
              </div>
            )}
            {success && (
              <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700 font-semibold">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Year Dropdown */}
              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  Year of Joining
                  {loadingYears && <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-[#9a4a31] border-t-transparent" />}
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className={selectClassName}
                  disabled={loadingYears || years.length === 0}
                >
                  <option value="">— Select Year —</option>
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              {/* Course Dropdown */}
              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  Course / Degree
                  {loadingCourses && <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-[#9a4a31] border-t-transparent" />}
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className={selectClassName}
                  disabled={!selectedYear || loadingCourses || courses.length === 0}
                >
                  <option value="">{selectedYear ? '— Select Course —' : '— Select Year first —'}</option>
                  {courses.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Registration No Dropdown */}
              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  Registration No
                  {loadingRegNos && <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-[#9a4a31] border-t-transparent" />}
                </label>
                <select
                  value={selectedRegNo}
                  onChange={(e) => setSelectedRegNo(e.target.value)}
                  className={selectClassName}
                  disabled={!selectedCourse || loadingRegNos || regNos.length === 0}
                >
                  <option value="">{selectedCourse ? '— Select Reg No —' : '— Select Course first —'}</option>
                  {regNos.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              {/* Name Dropdown */}
              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                  Name
                  {loadingNames && <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-[#9a4a31] border-t-transparent" />}
                </label>
                <select
                  value={selectedName}
                  onChange={(e) => setSelectedName(e.target.value)}
                  className={selectClassName}
                  disabled={!selectedRegNo || loadingNames || names.length === 0}
                >
                  <option value="">{selectedRegNo ? '— Select Name —' : '— Select Reg No first —'}</option>
                  {names.map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !allSelected}
                className="w-full mt-2 rounded-xl bg-[#9a4a31] py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-900/20 hover:bg-[#833a23] transition disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Verifying…' : 'Sign In'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-slate-400">
                Your identity is verified against college records. No password needed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
