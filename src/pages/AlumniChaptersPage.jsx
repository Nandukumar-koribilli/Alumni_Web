import React, { useState } from 'react';

export default function AlumniChaptersPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    country: '',
    graduationYear: '',
    department: '',
    chapterType: 'regional',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setSubmitMessage('Thank you for your interest! The Alumni Secretariat will contact you to initiate the chapter charter.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        city: '',
        state: '',
        country: '',
        graduationYear: '',
        department: '',
        chapterType: 'regional',
        message: ''
      });
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pb-20">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-3 tracking-tight">Alumni Chapters</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-medium">
            Connect, Network, and Grow with Fellow Gayatri Graduates Worldwide
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-b from-transparent to-blue-50 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 space-y-12">
        {/* Intro Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">What are Alumni Chapters?</h2>
          <div className="text-slate-700 space-y-4 text-base leading-relaxed">
            <p>
              Alumni chapters unite graduates residing in the same city or country. Chapters organize regular networking dinners, career mentorship summits for recent graduates relocating to the city, family outings, and technical workshops.
            </p>
            <p>
              Whether you are in Bangalore, Hyderabad, Chennai, Dallas, or London, your chapter ensures you are never far from the warmth and support of your Gayatri alma mater.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-md">
                🤝
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Regional Networking</h3>
              <p className="text-xs text-slate-600">Connect with fellow graduates in your area across tech and corporate industries.</p>
            </div>

            <div className="text-center p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
              <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-md">
                🎓
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Student Mentorship</h3>
              <p className="text-xs text-slate-600">Mentor students arriving for internships and entry-level positions in your city.</p>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-2xl border border-purple-100">
              <div className="w-14 h-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-md">
                🎉
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Chapter Gatherings</h3>
              <p className="text-xs text-slate-600">Participate in annual meets, family banquets, and regional celebrations.</p>
            </div>
          </div>
        </div>

        {/* Established Chapters Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Active Chapters in Action</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="/images/logos/GVP-Hyd-Alumni-meet-June-2024-1024x912.webp"
                  alt="Hyderabad Chapter Meet"
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  onError={(e) => { e.target.src = '/images/logos/gvp-college-seal.jpg'; }}
                />
                <span className="absolute top-4 right-4 bg-cyan-900/90 text-cyan-300 text-xs font-bold px-3 py-1 rounded-full uppercase">
                  Hyderabad Chapter
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">Hyderabad Alumni Chapter</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Home to over 1,500 Gayatri graduates in HITEC City and Gachibowli. Hosts bi-annual leadership dinners and professional summits.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-cyan-600">Convener: Alumni Chapter Team</span>
                  <span className="text-slate-400">June 2024 Meetup</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between">
              <div className="h-64 overflow-hidden relative">
                <img
                  src="/images/logos/GVP-Blore-meet-June-2024-1024x828.webp"
                  alt="Bengaluru Chapter Meet"
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  onError={(e) => { e.target.src = '/images/logos/gvp-college-seal.jpg'; }}
                />
                <span className="absolute top-4 right-4 bg-indigo-900/90 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full uppercase">
                  Bengaluru Chapter
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">Bengaluru Alumni Chapter</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Vibrant network of software architects, startup founders, and research engineers in India's silicon hub.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-indigo-600">Convener: Regional Committee</span>
                  <span className="text-slate-400">June 2024 Meetup</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Start a Chapter Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">New Regional Chapter</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Start an Alumni Chapter in Your City</h2>
              <p className="text-xs text-slate-500 mt-2">
                Want to organize Gayatri alumni in your metropolitan area? Fill out the form below and the association will provide the alumni directory and sponsorship support.
              </p>
            </div>

            {submitMessage && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold mb-6">
                {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                    placeholder="email@domain.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City Proposed *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                    placeholder="e.g. Chennai / Pune / London"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">State / Province</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                    placeholder="India / USA"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message / Alumni Count in your area</label>
                <textarea
                  rows={3}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-indigo-600"
                  placeholder="Tell us about the alumni group and plans..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-xs font-bold rounded-xl hover:shadow-lg transition disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting Application...' : 'Submit Chapter Formation Proposal'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
