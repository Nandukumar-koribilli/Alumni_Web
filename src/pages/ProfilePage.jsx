import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

const degrees = ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'BSc', 'MSc', 'PhD', 'Other'];
const engineeringBranches = [
  'Computer Science and Engineering',
  'Artificial Intelligence and Machine Learning',
  'Information Technology',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Other'
];
const employmentStatuses = ['Employed', 'Self-Employed', 'Entrepreneur', 'Student', 'Unemployed'];
const contributionOptions = [
  'Guest Lectures & Technical Webinars',
  'Student Career Mentoring',
  'Internship & Placement Referrals',
  'Financial Contributions & Scholarships',
  'Curriculum Feedback & Advisory',
  'Organizing Chapter Reunions'
];

const sanitizeEmail = (email) => {
  if (!email || String(email).endsWith('@gvp-alumni.local')) return '';
  return String(email);
};

export default function ProfilePage({ onNavigate }) {
  const { user, updateUser } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ text: '', success: false });
  const isFirstTime = user && !user.profileCompleted;

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: sanitizeEmail(user?.email),
    mobile: '',
    graduationYear: user?.passingYear || 2020,
    degree: user?.course || 'B.Tech',
    branch: user?.course || 'Computer Science and Engineering',
    graduationName: user?.name || '',
    regdNo: user?.regdNo || '',
    linkedinUrl: '',
    employmentStatus: 'Employed',
    companyName: '',
    jobTitle: '',
    industry: 'IT / Software',
    workLocation: 'Visakhapatnam',
    country: 'India',
    contributions: [],
    otherContribution: ''
  });

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    api.getMyRecord()
      .then((res) => {
        if (res.data) {
          setFormData((prev) => ({
            ...prev,
            ...res.data,
            email: sanitizeEmail(res.data.email || user?.email)
          }));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleContribution = (opt) => {
    setFormData((prev) => {
      const exists = prev.contributions.includes(opt);
      const updated = exists ? prev.contributions.filter((c) => c !== opt) : [...prev.contributions, opt];
      return { ...prev, contributions: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ text: '', success: false });

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMsg({ text: 'Please enter a valid email address.', success: false });
      setSaving(false);
      return;
    }

    try {
      await api.saveMyRecord(formData);
      // Also update auth profile to mark profileCompleted and save email
      await api.updateProfile({
        email: formData.email,
        passingYear: formData.graduationYear,
        regdNo: formData.regdNo || user?.regdNo || '',
        course: formData.degree,
        mobileNo: formData.mobile
      });
      // Update the user context so the app knows profile is now complete
      if (updateUser) {
        updateUser({ email: formData.email, profileCompleted: true });
      }
      setMsg({ text: 'Your alumni profile was saved successfully!', success: true });
      // If first-time profile, redirect to dashboard after a moment
      if (isFirstTime) {
        setTimeout(() => onNavigate('user-dashboard'), 1200);
      }
    } catch (err) {
      setMsg({ text: err.message || 'Profile save failed', success: false });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4">
        <h2 className="text-lg font-bold text-brand-navy">Sign In Required</h2>
        <p className="text-xs text-slate-500">Please sign in to view and update your alumni profile record.</p>
        <button
          onClick={() => onNavigate('login')}
          className="px-5 py-2.5 bg-brand-navy text-white text-xs font-semibold rounded-xl"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">
            {isFirstTime ? 'Complete Your Profile' : 'Member Account'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">
            {isFirstTime ? 'Welcome to GVP Alumni!' : 'My Alumni Profile'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isFirstTime
              ? 'Please fill in your details below to complete your registration. This is a one-time setup.'
              : 'Keep your contact and professional achievements updated for the GVP community.'}
          </p>
          {isFirstTime && user?.regdNo && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-lg bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700">
                Year: {user.passingYear}
              </span>
              <span className="inline-flex items-center rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                Course: {user.course}
              </span>
              <span className="inline-flex items-center rounded-lg bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-700">
                Reg No: {user.regdNo}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Step {step} of 3</span>
        </div>
      </div>

      {msg.text && (
        <div className={`p-4 rounded-xl text-xs font-bold ${
          msg.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {msg.text}
        </div>
      )}

      {/* Progress tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`py-3 px-2 rounded-xl text-xs font-bold text-center border transition ${
            step === 1 ? 'bg-brand-navy text-white border-brand-navy shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          1. Academic & Personal
        </button>
        <button
          type="button"
          onClick={() => setStep(2)}
          className={`py-3 px-2 rounded-xl text-xs font-bold text-center border transition ${
            step === 2 ? 'bg-brand-navy text-white border-brand-navy shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          2. Employment Information
        </button>
        <button
          type="button"
          onClick={() => setStep(3)}
          className={`py-3 px-2 rounded-xl text-xs font-bold text-center border transition ${
            step === 3 ? 'bg-brand-navy text-white border-brand-navy shadow-sm' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          3. Contributions & Interests
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-navy border-b border-slate-100 pb-2">Academic & Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your personal or work email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Graduation Year *</label>
                <input
                  type="number"
                  min="1990"
                  max="2030"
                  required
                  value={formData.graduationYear}
                  onChange={(e) => handleChange('graduationYear', Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Degree *</label>
                <select
                  value={formData.degree}
                  onChange={(e) => handleChange('degree', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                >
                  {degrees.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Contact *</label>
                <input
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) => handleChange('mobile', e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Department / Branch *</label>
              <select
                value={formData.branch}
                onChange={(e) => handleChange('branch', e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
              >
                {engineeringBranches.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl"
              >
                Proceed to Career Details →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-navy border-b border-slate-100 pb-2">Employment Information</h3>
            
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Employment Status <span className="text-red-600">*</span>
              </label>
              <select
                value={formData.employmentStatus}
                onChange={(e) => handleChange('employmentStatus', e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
              >
                <option value="">Select status</option>
                {employmentStatuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* 1. Employed Fields */}
            {formData.employmentStatus === 'Employed' && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Name of the Company</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Company Name"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Role / Job Title</label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => handleChange('jobTitle', e.target.value)}
                      placeholder="Role / Job Title"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Company Location</label>
                    <input
                      type="text"
                      value={formData.workLocation}
                      onChange={(e) => handleChange('workLocation', e.target.value)}
                      placeholder="Company Location / City"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      placeholder="Country"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    value={formData.linkedinUrl}
                    onChange={(e) => handleChange('linkedinUrl', e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                  />
                </div>
              </div>
            )}

            {/* 2. Self-Employed & Entrepreneur Fields */}
            {(formData.employmentStatus === 'Self-Employed' || formData.employmentStatus === 'Entrepreneur') && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Industry</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => handleChange('industry', e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    >
                      <option value="">Select industry</option>
                      <option value="Private Sector">Private Sector</option>
                      <option value="Public Sector">Public Sector</option>
                      <option value="Information Technology & Services">Information Technology & Services</option>
                      <option value="Manufacturing & Engineering">Manufacturing & Engineering</option>
                      <option value="Financial Services & Banking">Financial Services & Banking</option>
                      <option value="Healthcare & Pharmaceuticals">Healthcare & Pharmaceuticals</option>
                      <option value="Consulting & Advisory">Consulting & Advisory</option>
                      <option value="Education & Training">Education & Training</option>
                      <option value="Retail & E-commerce">Retail & E-commerce</option>
                      <option value="Construction & Real Estate">Construction & Real Estate</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Name of the Company</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder="Company / Enterprise Name"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title / Designation</label>
                    <input
                      type="text"
                      value={formData.jobTitle}
                      onChange={(e) => handleChange('jobTitle', e.target.value)}
                      placeholder="Job Title / Designation"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Address of the Company</label>
                    <input
                      type="text"
                      value={formData.workLocation}
                      onChange={(e) => handleChange('workLocation', e.target.value)}
                      placeholder="Company Address"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      placeholder="Country"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="text"
                      value={formData.linkedinUrl}
                      onChange={(e) => handleChange('linkedinUrl', e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. Student or Unemployed: Show nothing */}
            {(formData.employmentStatus === 'Student' || formData.employmentStatus === 'Unemployed') && null}

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-5 py-2.5 bg-brand-navy text-white text-xs font-bold rounded-xl"
              >
                Proceed to Engagement →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-brand-navy border-b border-slate-100 pb-2">Association Engagement & Contributions</h3>
            <p className="text-xs text-slate-500">How would you like to contribute to Gayatri Vidya Parishad and current students?</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {contributionOptions.map((opt) => {
                const checked = formData.contributions.includes(opt);
                return (
                  <label
                    key={opt}
                    onClick={() => handleToggleContribution(opt)}
                    className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition select-none ${
                      checked ? 'bg-blue-50/70 border-brand-navy text-brand-navy font-semibold' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {}}
                      className="mt-0.5"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Other Areas of Interest / Notes</label>
              <textarea
                rows={3}
                value={formData.otherContribution}
                onChange={(e) => handleChange('otherContribution', e.target.value)}
                placeholder="Any special remarks or ideas for Gayatri Vidya Parishad..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-navy"
              />
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-bold rounded-xl"
              >
                ← Back
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-brand-gold text-brand-navy text-xs font-extrabold rounded-xl hover:bg-yellow-400 transition shadow-sm disabled:opacity-50"
              >
                {saving ? 'Saving Profile...' : 'Save Profile Record ✓'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
