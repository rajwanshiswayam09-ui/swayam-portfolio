import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Code2, ExternalLink, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, SKILLS_LIST } from '../data/portfolioData';
import profilePhoto from '../assets/images/swayam.jpg';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="resume-modal-content"
        className="bg-[#140b24] border border-[#8750F7] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A1454] bg-[#0f0715]">
          <div className="flex items-center gap-3">
            <img
              src={profilePhoto}
              alt={PERSONAL_INFO.name}
              className="w-9 h-9 rounded-full object-cover border border-[#8750F7]/60"
            />
            <div>
              <h3 className="font-syne font-bold text-white text-base">
                {PERSONAL_INFO.name} — Curriculum Vitae
              </h3>
              <p className="text-[11px] text-gray-400">
                UI/UX Designer & Front-End Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-[#140b24] border border-[#2A1454] text-gray-300 hover:text-white hover:border-[#8750F7] transition-all flex items-center gap-1.5 text-xs font-medium"
              title="Print CV"
            >
              <Printer className="w-4 h-4 text-[#8750F7]" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#140b24] border border-[#2A1454] text-gray-300 hover:text-white hover:border-[#8750F7] transition-all"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body (Scrollable CV) */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 bg-[#140b24] text-gray-200">
          {/* Header Info */}
          <div className="p-6 rounded-2xl bg-[#0f0715] border border-[#2A1454] flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-center">
            <div className="flex items-start sm:items-center gap-5">
              <img
                src={profilePhoto}
                alt={PERSONAL_INFO.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#8750F7]/70 shadow-lg shadow-[#8750F7]/20 flex-shrink-0"
              />
              <div>
                <h1 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm text-[#8750F7] font-semibold tracking-wide mt-1">
                  JUNIOR UI/UX DESIGNER & FRONT-END DEVELOPER
                </p>
                <p className="text-xs text-gray-400 mt-2 max-w-xl">
                  {PERSONAL_INFO.aboutBrief}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-gray-300 font-mono">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#8750F7]" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8750F7]" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8750F7]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#2A1454]">
              <Briefcase className="w-5 h-5 text-[#8750F7]" />
              <h3 className="font-syne font-bold text-lg text-white">
                Work Experience
              </h3>
            </div>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl bg-[#0f0715]/80 border border-[#2A1454] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between">
                    <h4 className="font-syne font-bold text-white text-sm sm:text-base">
                      {exp.role}
                    </h4>
                    <span className="text-[#8750F7] text-xs font-mono font-semibold">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">{exp.company}</p>
                  <p className="text-xs text-gray-300 leading-relaxed pt-1">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#2A1454]">
              <GraduationCap className="w-5 h-5 text-[#8750F7]" />
              <h3 className="font-syne font-bold text-lg text-white">
                Education & Credentials
              </h3>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl bg-[#0f0715]/80 border border-[#2A1454] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between">
                    <h4 className="font-syne font-bold text-white text-sm sm:text-base">
                      {edu.role}
                    </h4>
                    <span className="text-[#8750F7] text-xs font-mono font-semibold">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">{edu.company}</p>
                  <p className="text-xs text-gray-300 leading-relaxed pt-1">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#2A1454]">
              <Code2 className="w-5 h-5 text-[#8750F7]" />
              <h3 className="font-syne font-bold text-lg text-white">
                Core Skills & Competencies
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SKILLS_LIST.map((s) => (
                <div
                  key={s.name}
                  className="p-3 rounded-xl bg-[#0f0715] border border-[#2A1454] flex items-center justify-between"
                >
                  <span className="text-xs font-medium text-white">{s.name}</span>
                  <span className="text-xs font-mono font-bold text-[#8750F7]">
                    {s.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 border-t border-[#2A1454] bg-[#0f0715] flex items-center justify-between">
          <span className="text-xs text-gray-400 hidden sm:inline">
            PDF Export & Print Friendly Layout
          </span>
          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-[#2A1454] text-xs font-medium text-gray-300 hover:text-white"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="btn-purple-gradient text-white text-xs font-semibold px-6 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-[#8750F7]/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
