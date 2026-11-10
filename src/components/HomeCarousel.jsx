import React, { useState, useEffect } from 'react';

export default function HomeCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    '/home-gallery/10-768x768.webp',
    '/home-gallery/26-768x768.webp',
    '/home-gallery/27-768x768.webp',
    '/home-gallery/28-768x768.webp',
    '/home-gallery/30-768x768.webp',
    '/home-gallery/7.1-768x768.webp'
  ];

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full bg-slate-950 overflow-hidden rounded-2xl shadow-2xl">
      {/* Image Container with full-size uncropped image display */}
      <div className="relative w-full h-[340px] sm:h-[480px] lg:h-[600px] overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 flex items-center justify-center">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center p-3 sm:p-6 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            {/* Ambient subtle blur of the same image to softly fill the widescreen sides */}
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-20 scale-110 pointer-events-none"
              style={{ backgroundImage: `url(${image})` }}
              aria-hidden="true"
            />

            {/* Actual Full-Size Image — strictly object-contain with no cropping */}
            <img
              src={image}
              alt={`Campus Highlights and History slide ${index + 1}`}
              className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl transition-transform duration-500"
              loading={index === 0 ? 'eager' : 'lazy'}
              onError={(e) => { e.target.src = '/images/logos/gvp-college-seal.jpg'; }}
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={goToPrevious}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 backdrop-blur-md rounded-full p-2.5 sm:p-3 transition-all duration-300 hover:scale-110 text-white border border-white/20 cursor-pointer shadow-lg"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goToNext}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 backdrop-blur-md rounded-full p-2.5 sm:p-3 transition-all duration-300 hover:scale-110 text-white border border-white/20 cursor-pointer shadow-lg"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              i === currentSlide ? 'w-8 bg-cyan-400' : 'w-2 bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
