import React, { useState } from 'react';
import { api } from '../services/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  });
  const [status, setStatus] = useState({ loading: false, msg: '', success: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: '', success: false });
    try {
      const res = await api.sendContact(form);
      setStatus({ loading: false, msg: res.message || 'Your message was delivered!', success: true });
      setForm({ name: '', email: '', phone: '', subject: '', message: '', type: 'general' });
    } catch (err) {
      setStatus({ loading: false, msg: err.message || 'Failed to submit inquiry', success: false });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Title */}
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">Secretariat & Inquiries</span>
        <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Contact Alumni Relations</h1>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl">
          Get in touch with the Gayatri Vidya Parishad Alumni Committee regarding chapter memberships, student mentoring, transcripts, or reunions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-brand-navy mb-4">Send Us a Direct Message</h2>

          {status.msg && (
            <div className={`p-4 rounded-xl text-xs font-semibold mb-5 ${
              status.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {status.msg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / Mobile</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Purpose</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
                >
                  <option value="general">General Inquiry</option>
                  <option value="alumni">Alumni Verification / Membership</option>
                  <option value="events">Reunions & Meetups</option>
                  <option value="careers">Mentorship & Placement</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Topic or issue..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message *</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Please describe how we can assist you..."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-brand-navy"
              />
            </div>

            <button
              type="submit"
              disabled={status.loading}
              className="w-full py-3 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition disabled:opacity-50 shadow-sm"
            >
              {status.loading ? 'Sending Message...' : 'Submit Message to Secretariat'}
            </button>
          </form>
        </div>

        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-brand-navy">Campus Secretariat Office</h3>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <div>
                  <p className="font-semibold text-slate-800">Gayatri Vidya Parishad College of Engineering (A)</p>
                  <p className="text-slate-500 mt-0.5">Madhurawada, Visakhapatnam, Andhra Pradesh, India - 530048</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">📧</span>
                <div>
                  <p className="font-semibold text-slate-800">Direct Email</p>
                  <p className="text-slate-500 mt-0.5">alumni@gvpce.ac.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">☎️</span>
                <div>
                  <p className="font-semibold text-slate-800">Telephone Lines</p>
                  <p className="text-slate-500 mt-0.5">0891-2739507 / 0891-2739508</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-brand-navy to-brand-blue text-white p-6 rounded-3xl shadow-sm space-y-3">
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">Office Hours</span>
            <h4 className="text-sm font-bold">Visiting The Campus?</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Alumni are warmly welcomed on campus. Contact the alumni relations officer at least two working days prior to your visit for priority campus parking and meetings with department heads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
