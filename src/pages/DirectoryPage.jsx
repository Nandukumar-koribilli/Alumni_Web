import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const branches = [
  'All Branches',
  'Computer Science and Engineering',
  'Artificial Intelligence and Machine Learning',
  'Information Technology',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'MCA',
  'MBA'
];

const statuses = [
  'All Statuses',
  'Employed',
  'Self-Employed',
  'Entrepreneur',
  'Student',
  'Unemployed'
];

export default function DirectoryPage({ onNavigate }) {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [branch, setBranch] = useState('All Branches');
  const [status, setStatus] = useState('All Statuses');
  const [year, setYear] = useState('All Years');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  const fetchAlumni = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 18,
        ...(query ? { q: query } : {}),
        ...(branch !== 'All Branches' ? { branch } : {}),
        ...(status !== 'All Statuses' ? { status } : {}),
        ...(year !== 'All Years' ? { year } : {})
      };
      const res = await api.getAlumniRecords(params);
      if (res.data) {
        setAlumni(res.data);
        if (res.pagination) setPagination(res.pagination);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [query, branch, status, year, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAlumni();
    }, 200); // 200ms debounce
    return () => clearTimeout(timer);
  }, [fetchAlumni]);

  const yearOptions = ['All Years'];
  for (let y = new Date().getFullYear(); y >= 1990; y--) {
    yearOptions.push(String(y));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">GVP Network</span>
          <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Alumni Directory</h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse and connect with registered Gayatri graduates across disciplines and global chapters.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('profile')}
            className="px-4 py-2 bg-brand-navy text-white text-xs font-semibold rounded-lg hover:bg-brand-blue transition shadow-sm"
          >
            + Update My Alumni Entry
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search box */}
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search by name, company, or role..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-navy focus:bg-white"
            />
          </div>

          {/* Branch filter */}
          <div>
            <select
              value={branch}
              onChange={(e) => { setBranch(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
            >
              {branches.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Year filter */}
          <div>
            <select
              value={year}
              onChange={(e) => { setYear(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>{y === 'All Years' ? 'All Graduating Years' : `Class of ${y}`}</option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div>
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s === 'All Statuses' ? 'All Employment Statuses' : s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Found <strong>{pagination.total}</strong> alumni entries</span>
          {(query || branch !== 'All Branches' || year !== 'All Years' || status !== 'All Statuses') && (
            <button
              onClick={() => { setQuery(''); setBranch('All Branches'); setYear('All Years'); setStatus('All Statuses'); setPage(1); }}
              className="text-brand-gold font-bold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Directory Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm animate-pulse">
          ⚡ Loading verified alumni records...
        </div>
      ) : alumni.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumni.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-brand-navy transition flex flex-col justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center font-bold text-sm text-brand-navy overflow-hidden">
                  {item.profilePhoto ? (
                    <img src={item.profilePhoto} alt={item.fullName} className="w-full h-full object-cover" />
                  ) : (
                    <span>{item.fullName.charAt(0)}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-slate-900 truncate">
                    {item.fullName}
                  </h3>
                  <p className="text-[11px] text-brand-gold font-medium">
                    Class of {item.graduationYear} • {item.degree} ({item.branch ? item.branch.split(' ')[0] : 'Engg'})
                  </p>
                  <p className="text-xs text-slate-600 font-medium mt-1 truncate">
                    {item.jobTitle || 'Alumni'} {item.companyName ? `at ${item.companyName}` : ''}
                  </p>
                  {item.workLocation && (
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      📍 {item.workLocation}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                  {item.employmentStatus || 'Alumni'}
                </span>
                {item.linkedinUrl ? (
                  <a
                    href={item.linkedinUrl.startsWith('http') ? item.linkedinUrl : `https://${item.linkedinUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    LinkedIn ↗
                  </a>
                ) : (
                  <span className="text-[11px] text-slate-400">Verified Member</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-base font-bold text-slate-700">No matching alumni found</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search criteria or clear your branch/year filters to view all entries.
          </p>
        </div>
      )}

      {/* Pagination Bar */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
          >
            ← Previous
          </button>
          <span className="text-xs font-medium text-slate-600 px-3">
            Page {page} of {pagination.pages}
          </span>
          <button
            disabled={page >= pagination.pages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
