import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function StoriesPage({ onNavigate }) {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    api.getStories()
      .then((res) => {
        if (res.data) setStories(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">GVP Voices</span>
          <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Alumni Stories & Spotlights</h1>
          <p className="text-xs text-slate-500 mt-1">
            Read inspiring journeys and professional milestones of Gayatri Vidya Parishad alumni around the globe.
          </p>
        </div>
        <div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 bg-brand-gold text-brand-navy text-xs font-bold rounded-lg hover:bg-yellow-400 transition shadow-sm"
          >
            ✍️ Share Your Story
          </button>
        </div>
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm animate-pulse">
          ⚡ Loading alumni journeys...
        </div>
      ) : stories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => {
            const isExpanded = expandedId === story._id;
            return (
              <div
                key={story._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-base uppercase flex-shrink-0">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{story.name}</h3>
                      <p className="text-xs text-slate-500">
                        {story.currentRole} {story.company ? `• ${story.company}` : ''}
                      </p>
                      <p className="text-[10px] text-brand-gold font-bold">
                        Class of {story.batch || 'Alumni'} ({story.branch || 'Engineering'})
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-700 italic bg-slate-50 p-3 rounded-xl border border-slate-100 mb-3">
                    "{story.summary}"
                  </p>

                  <div className={`text-xs text-slate-600 leading-relaxed ${isExpanded ? '' : 'line-clamp-4'}`}>
                    {story.story}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : story._id)}
                    className="text-xs font-semibold text-brand-navy hover:text-brand-gold transition"
                  >
                    {isExpanded ? 'Show Less ↑' : 'Read Full Journey →'}
                  </button>
                  <span className="text-[10px] text-slate-400">
                    {new Date(story.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <p className="text-base font-bold text-slate-700">No stories added yet</p>
          <p className="text-xs text-slate-500">Be the first to share your journey since graduating from GVP.</p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-4 py-2 bg-brand-navy text-white text-xs rounded-lg font-semibold"
          >
            Submit an Alumni Story
          </button>
        </div>
      )}
    </div>
  );
}
