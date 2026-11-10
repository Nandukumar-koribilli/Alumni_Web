import React, { useState } from 'react';

const galleryPhotos = [
  { url: '/home-gallery/10-768x768.webp', title: 'Alumni Reunion Gala', category: 'reunion' },
  { url: '/home-gallery/26-768x768.webp', title: 'Annual Alumni Carnival', category: 'carnival' },
  { url: '/home-gallery/27-768x768.webp', title: 'Campus Interactive Forum', category: 'campus' },
  { url: '/home-gallery/28-768x768.webp', title: 'Sports Meet & Track Events', category: 'sports' },
  { url: '/home-gallery/30-768x768.webp', title: 'Gayatri Alumni Honors', category: 'reunion' },
  { url: '/home-gallery/7.1-768x768.webp', title: 'Student & Alumni Mentorship', category: 'campus' },
  { url: '/images/logos/GVP-Hyd-Alumni-meet-June-2024-1024x912.webp', title: 'Hyderabad Alumni Chapter 2024', category: 'reunion' },
  { url: '/images/logos/GVP-Blore-meet-June-2024-1024x828.webp', title: 'Bangalore Chapter Meet 2024', category: 'reunion' },
  { url: '/images/events/meet1.jpg', title: 'Convocation Dinner', category: 'campus' },
  { url: '/images/events/meet2.jpg', title: 'Faculty & Alumni Discussions', category: 'reunion' },
  { url: '/images/Alumni_Carnival_images/1-768x768.webp', title: 'Cultural Night & Celebrations', category: 'carnival' },
  { url: '/images/Alumni_Carnival_images/5-768x768.webp', title: 'Award Presentations', category: 'carnival' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'reunion', label: 'Reunions' },
    { id: 'carnival', label: 'Carnivals' },
    { id: 'sports', label: 'Sports' },
    { id: 'campus', label: 'Campus Memories' },
  ];

  const filtered = activeCategory === 'all'
    ? galleryPhotos
    : galleryPhotos.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">Visual Archives</span>
          <h1 className="text-3xl font-extrabold text-brand-navy mt-1">Photo Gallery & Memories</h1>
          <p className="text-xs text-slate-500 mt-1">
            Revisit cherished moments, chapter summits, cultural festivals, and annual sports events.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeCategory === c.id
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((photo, i) => (
          <div
            key={i}
            onClick={() => setSelectedPhoto(photo)}
            className="group relative h-64 bg-slate-100 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition"
          >
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              onError={(e) => { e.target.src = '/images/logos/gvp-college-seal.jpg'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">{photo.category}</span>
              <p className="font-semibold text-xs mt-0.5">{photo.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl relative flex flex-col"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 text-white hover:text-brand-gold text-2xl font-bold z-10 bg-black/50 w-10 h-10 rounded-full flex items-center justify-center"
            >
              ✕
            </button>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="max-h-[75vh] w-auto object-contain mx-auto"
            />
            <div className="p-4 bg-slate-900 border-t border-slate-800 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">{selectedPhoto.title}</h3>
                <span className="text-xs text-brand-gold uppercase">{selectedPhoto.category}</span>
              </div>
              <span className="text-xs text-slate-400">Click anywhere outside to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
