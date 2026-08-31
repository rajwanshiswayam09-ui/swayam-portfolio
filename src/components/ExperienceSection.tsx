import React from 'react';
import { Briefcase, GraduationCap, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#0f0715] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#8750F7]/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 2-Column Grid: Experience on Left, Education on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Left Column: My Experience */}
          <div className="space-y-8">
            {/* Header with Briefcase Icon */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white shadow-lg shadow-[#8750F7]/25">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                My <span className="text-purple-gradient">Experience</span>
              </h2>
            </div>

            {/* Experience Cards Stack */}
            <div className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={exp.id}
                  id={`experience-card-${idx}`}
                  className="group relative rounded-3xl bg-[#140b24] border border-[#2A1454] p-7 transition-all duration-300 hover:border-[#8750F7] hover:bg-gradient-to-br hover:from-[#1c0d38] hover:to-[#140b24] hover:shadow-xl hover:shadow-[#8750F7]/15"
                >
                  {/* Period Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#8750F7] font-bold text-sm sm:text-base tracking-wide font-syne">
                      {exp.period}
                    </span>
                    {exp.isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold tracking-wide uppercase">
                        Current Role
                      </span>
                    )}
                  </div>

                  {/* Job Title */}
                  <h3 className="font-syne font-bold text-lg sm:text-xl text-white uppercase tracking-tight group-hover:text-[#8750F7] transition-colors">
                    {exp.role}
                  </h3>

                  {/* Company */}
                  <div className="flex items-center gap-2 mt-1 mb-3 text-xs text-gray-300 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#8750F7]" />
                    <span>{exp.company}</span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: My Education */}
          <div className="space-y-8">
            {/* Header with Graduation Cap Icon */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8750F7] to-[#2A1454] flex items-center justify-center text-white shadow-lg shadow-[#8750F7]/25">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                My <span className="text-purple-gradient">Education</span>
              </h2>
            </div>

            {/* Education Cards Stack */}
            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.id}
                  id={`education-card-${idx}`}
                  className="group relative rounded-3xl bg-[#140b24] border border-[#2A1454] p-7 transition-all duration-300 hover:border-[#8750F7] hover:bg-gradient-to-br hover:from-[#1c0d38] hover:to-[#140b24] hover:shadow-xl hover:shadow-[#8750F7]/15"
                >
                  {/* Period Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#8750F7] font-bold text-sm sm:text-base tracking-wide font-syne">
                      {edu.period}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#8750F7]" />
                  </div>

                  {/* Degree / Course Title */}
                  <h3 className="font-syne font-bold text-lg sm:text-xl text-white uppercase tracking-tight group-hover:text-[#8750F7] transition-colors">
                    {edu.role}
                  </h3>

                  {/* Institution */}
                  <div className="flex items-center gap-2 mt-1 mb-3 text-xs text-gray-300 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#8750F7]" />
                    <span>{edu.company}</span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
