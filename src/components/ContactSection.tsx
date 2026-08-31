import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: 'UI/UX & Interface Design',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: 'UI/UX & Interface Design',
        message: '',
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0f0715] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8750F7]/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2A1454]/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7 bg-[#140b24] border border-[#2A1454] rounded-3xl p-8 sm:p-10 shadow-2xl relative">
            {/* Header */}
            <div className="mb-8">
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-3">
                Let’s work <span className="text-purple-gradient">together!</span>
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                I design and code beautifully simple things and I love what I do. Just simple like that!
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#0f0715] border border-emerald-500/40 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-syne font-bold text-xl text-white">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-gray-300">
                  Thank you for reaching out, Swayam will review your inquiry and get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-purple-gradient text-white text-xs font-semibold px-6 py-2.5 rounded-full mt-2"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      First Name <span className="text-[#8750F7]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all"
                    />
                  </div>
                </div>

                {/* Row 2: Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Email Address <span className="text-[#8750F7]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98161 88083"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all"
                    />
                  </div>
                </div>

                {/* Row 3: Select Service Dropdown */}
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Select a Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all"
                  >
                    <option value="UI/UX & Interface Design">UI/UX & Interface Design</option>
                    <option value="Web Design">Web Design</option>
                    <option value="Front-End Development">Front-End Development</option>
                    <option value="Website & SEO Optimization">Website & SEO Optimization</option>
                    <option value="Design System & Prototyping">Design System & Prototyping</option>
                  </select>
                </div>

                {/* Row 4: Message Textarea */}
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Message <span className="text-[#8750F7]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your product timeline, goals, and scope..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0f0715] border border-[#2A1454] text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#8750F7] focus:ring-1 focus:ring-[#8750F7] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  id="btn-submit-contact"
                  className="btn-purple-gradient text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-[#8750F7]/30 hover:shadow-[#8750F7]/50 transition-all flex items-center gap-2"
                >
                  {submitting ? (
                    <span>Sending inquiry...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details Cards matching reference image */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone Card */}
            <div className="flex items-center gap-5 p-6 rounded-3xl bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white shadow-lg shadow-[#8750F7]/25 shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-medium block">Phone</span>
                <a
                  href={`tel:${PERSONAL_INFO.phoneRaw}`}
                  className="font-syne font-bold text-base sm:text-lg text-white hover:text-[#8750F7] transition-colors"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="flex items-center gap-5 p-6 rounded-3xl bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white shadow-lg shadow-[#8750F7]/25 shrink-0 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <span className="text-xs text-gray-400 font-medium block">Email</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-syne font-bold text-base text-white hover:text-[#8750F7] transition-colors truncate block"
                >
                  {PERSONAL_INFO.email}
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.altEmail}`}
                  className="text-xs text-gray-400 hover:text-white transition-colors truncate block"
                >
                  {PERSONAL_INFO.altEmail}
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="flex items-center gap-5 p-6 rounded-3xl bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white shadow-lg shadow-[#8750F7]/25 shrink-0 group-hover:scale-105 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-medium block">Address</span>
                <h4 className="font-syne font-bold text-base sm:text-lg text-white">
                  {PERSONAL_INFO.location}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  Office: {PERSONAL_INFO.officeLocation}
                </p>
              </div>
            </div>

            {/* Availability pill box */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#2A1454]/40 to-[#140b24] border border-[#8750F7]/30">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#8750F7]" />
                <span className="text-white text-sm font-syne font-bold">
                  Quick Turnaround Guarantee
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                Response within 24 hours for project scoping, design consultations, and front-end feasibility discussions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
