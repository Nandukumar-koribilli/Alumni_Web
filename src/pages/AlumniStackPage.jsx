import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function AlumniStackPage() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', batch: '', year: '', company: '', position: '', location: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.getAlumniRecords({ limit: 50, ...filters });
      setAlumni(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (e) => {
    e.preventDefault();
    fetchData();
  };

  const handleClear = () => {
    setFilters({ search: '', batch: '', year: '', company: '', position: '', location: '' });
    api.getAlumniRecords({ limit: 50 }).then((res) => setAlumni(res.data || []));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900">Alumni Stack</h1>
          <p className="mt-2 text-slate-600">Meet our successful alumni who are making waves in their respective fields.</p>
        </div>

        {/* Alumni Stack Description: We gather, We Connect, We Give */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="prose max-w-none space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">We gather</h2>
              <p>
                The building of relationships is a critical part of what it means to be a GVPian. From the first day on the Hill to 60th Decades, GVP is an integral part of maintaining relationships for alumni and friends of the College.
              </p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">We Connect</h2>
              <p>
                A connection to GVP and the resources offered by the College and College Alumni is a critical part of navigating the world after time on the Hill. GVP is committed to connecting graduates old and new so that they may fully utilize the College and the resources it offers.
              </p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">We Give</h2>
              <p>
                The gift of a GVP experience is made possible through the time, talents, and resources of the Gayatrians community. Financial gifts ensure student access to the finest faculty and opportunities the College can provide.
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filter Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Search Alumni</h2>
              <p className="text-xs text-slate-500">Filter by name, batch, year, company, role or location.</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleApply}
                className="rounded-full bg-slate-900 text-white py-2 px-5 text-xs font-semibold hover:bg-slate-800 transition"
              >
                Apply Filters
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="rounded-full bg-slate-100 text-slate-700 py-2 px-4 text-xs font-semibold hover:bg-slate-200 transition"
              >
                Clear
              </button>
            </div>
          </div>

          <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            <input
              type="text"
              placeholder="Search by name..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-600"
            />
            <input
              type="text"
              placeholder="Company name..."
              value={filters.company}
              onChange={(e) => setFilters({ ...filters, company: e.target.value })}
              className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-600"
            />
            <input
              type="text"
              placeholder="Location (e.g. Hyderabad)..."
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-600"
            />
          </form>
        </div>

        {/* Alumni List Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-400 text-sm animate-pulse">
            Loading alumni records...
          </div>
        ) : alumni.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumni.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-lg text-slate-700 overflow-hidden flex-shrink-0">
                      {item.profilePhoto ? (
                        <img src={item.profilePhoto} alt={item.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <span>{item.fullName.charAt(0)}</span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-base text-slate-900 truncate">{item.fullName}</h3>
                      <p className="text-xs text-amber-600 font-semibold">
                        Class of {item.graduationYear} • {item.degree} ({item.branch ? item.branch.split(' ')[0] : 'Engg'})
                      </p>
                      <p className="text-xs text-slate-600 truncate mt-0.5">
                        {item.jobTitle || 'Alumni'} {item.companyName ? `at ${item.companyName}` : ''}
                      </p>
                    </div>
                  </div>

                  {item.workLocation && (
                    <p className="text-xs text-slate-500 mb-3">📍 {item.workLocation}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                    {item.employmentStatus || 'Alumni'}
                  </span>
                  {item.linkedinUrl && (
                    <a
                      href={item.linkedinUrl.startsWith('http') ? item.linkedinUrl : `https://${item.linkedinUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-cyan-600 hover:text-cyan-800"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-500 text-sm">
            No alumni found matching the filters.
          </div>
        )}
      </div>
    </div>
  );
}
