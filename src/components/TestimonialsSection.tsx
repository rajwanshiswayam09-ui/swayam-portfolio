import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-[#0f0715] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#8750F7]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
              My Client's <span className="text-purple-gradient">Stories</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl">
              Empowering agencies, founders, and enterprises with clean user experiences and high-performance front-end architecture.
            </p>
          </div>

          {/* Navigation arrow buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-[#2A1454] bg-[#140b24] text-white hover:border-[#8750F7] hover:bg-[#8750F7] transition-all flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-[#2A1454] bg-[#140b24] text-white hover:border-[#8750F7] hover:bg-[#8750F7] transition-all flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              id={`testimonial-card-${idx}`}
              className="rounded-3xl bg-[#140b24] border border-[#2A1454] p-8 flex flex-col justify-between hover:border-[#8750F7] transition-all duration-300 relative group hover:shadow-xl hover:shadow-[#8750F7]/15"
            >
              <div>
                {/* Header: Rating & Quote icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#8750F7]/30 group-hover:text-[#8750F7]/60 transition-colors" />
                </div>

                {/* Quote Text */}
                <p className="text-gray-300 text-sm sm:text-base italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#2A1454]">
                <img
                  src={t.avatarUrl}
                  alt={t.clientName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#8750F7]"
                />
                <div>
                  <h4 className="font-syne font-bold text-base text-white">
                    {t.clientName}
                  </h4>
                  <p className="text-xs text-gray-400">
                    {t.role}, <span className="text-[#8750F7]">{t.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
