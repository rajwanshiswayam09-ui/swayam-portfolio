import React from 'react';
import { ArrowDownToLine, Github, Linkedin, Twitter, Dribbble, Sparkles, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, HERO_STATS } from '../data/portfolioData';
import profilePhoto from '../assets/images/swayam.jpg';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-[#0f0715]"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8750F7]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#2A1454]/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#8750F7]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Intro Text & Call-to-Actions */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            {/* Greeting badge / Subhead */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#140b24] border border-[#2A1454] text-[#8750F7] text-sm font-semibold tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-[#8750F7] animate-pulse" />
              <span>I am {PERSONAL_INFO.firstName}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-6xl text-white tracking-tight leading-[1.1]">
              UI/UX Designer + <br />
              <span className="text-purple-gradient">Web Developer</span>
            </h1>

            {/* Pitch / Bio */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              {PERSONAL_INFO.aboutBrief}
            </p>

            {/* CTA Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 w-full">
              {/* Download CV Button */}
              <button
                onClick={onOpenResume}
                id="btn-hero-download-cv"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#8750F7] text-[#8750F7] hover:text-white text-sm font-semibold tracking-wide transition-all duration-300 overflow-hidden hover:shadow-lg hover:shadow-[#8750F7]/30"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#8750F7] to-[#2A1454] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
                <span className="relative z-10 flex items-center gap-2">
                  <span>Download CV</span>
                  <ArrowDownToLine className="w-4 h-4 transform group-hover:translate-y-0.5 transition-transform duration-200" />
                </span>
              </button>

              {/* Social Icon Links */}
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full border border-[#2A1454] bg-[#140b24]/80 flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all duration-300 group"
                >
                  <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full border border-[#2A1454] bg-[#140b24]/80 flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all duration-300 group"
                >
                  <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble"
                  className="w-11 h-11 rounded-full border border-[#2A1454] bg-[#140b24]/80 flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all duration-300 group"
                >
                  <Dribbble className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                  className="w-11 h-11 rounded-full border border-[#2A1454] bg-[#140b24]/80 flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all duration-300 group"
                >
                  <Twitter className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* Quick status badge */}
            <div className="flex items-center gap-3 pt-2 text-xs text-gray-400 font-medium">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>Available for Freelance Projects & Full-Time Roles</span>
            </div>
          </div>

          {/* Right Column: Hero Visual with angled frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer Glow Backdrop */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#8750F7] to-[#2A1454] rounded-[40px] opacity-40 blur-2xl group-hover:opacity-60 transition duration-700 -rotate-3" />

              {/* Angled Purple Frame */}
              <div className="relative w-[300px] sm:w-[360px] md:w-[400px] h-[380px] sm:h-[450px] md:h-[490px] rounded-[38px] border-2 border-[#8750F7]/50 bg-[#140b24] p-3 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] rotate-2 hover:rotate-0">
                <div className="w-full h-full rounded-[30px] overflow-hidden bg-gradient-to-b from-[#2A1454] to-[#0f0715] relative flex items-center justify-center">
                  {/* Swayam's profile photo */}
                  <img
                    src={profilePhoto}
                    alt={PERSONAL_INFO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />

                  {/* Subtle gradient overlay at bottom for smooth contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0f0715] via-[#0f0715]/60 to-transparent" />

                  {/* Floating floating skill badge on hero card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#140b24]/90 backdrop-blur-md border border-[#8750F7]/40 rounded-2xl p-3.5 flex items-center justify-between shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white font-bold text-xs shadow-md">
                        SR
                      </div>
                      <div>
                        <h4 className="text-white text-xs font-syne font-bold leading-tight">
                          {PERSONAL_INFO.name}
                        </h4>
                        <p className="text-[#8750F7] text-[10px] font-semibold">
                          Figma & Front-End Specialist
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <span>★</span>
                      <span className="text-white text-[11px]">5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Metric Counters */}
        <div className="mt-16 pt-10 border-t border-[#2A1454]/60 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={idx}
              id={`hero-stat-${idx}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-[#140b24]/40 border border-[#2A1454]/40 hover:border-[#8750F7]/40 transition-colors group"
            >
              <span className="font-syne font-extrabold text-4xl sm:text-5xl text-white group-hover:text-[#8750F7] transition-colors">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-gray-300 font-medium leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
