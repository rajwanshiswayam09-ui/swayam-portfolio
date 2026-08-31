import React from 'react';
import { SKILLS_LIST } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  // Render clean, vector logos matching the reference style
  const renderSkillIcon = (iconType: string) => {
    switch (iconType) {
      case 'figma':
        return (
          <svg className="w-10 h-10" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
          </svg>
        );
      case 'html':
        return (
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 flex items-center justify-center text-orange-500 font-syne font-black text-xl border border-orange-500/40">
            &lt;/&gt;
          </div>
        );
      case 'js':
        return (
          <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center text-amber-300 font-syne font-black text-xl border border-amber-400/40">
            JS
          </div>
        );
      case 'wordpress':
        return (
          <svg className="w-10 h-10 text-[#21759B]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312L4.62 10.74a7.96 7.96 0 011.898-4.908A7.95 7.95 0 0112 3.996c1.868 0 3.58.643 4.935 1.722L12 2zm7.42 5.093c.732 1.433 1.144 3.056 1.144 4.774 0 3.25-1.554 6.136-3.957 7.957l2.813-8.127a7.98 7.98 0 000-4.604zM12 20.004c-1.393 0-2.695-.36-3.83-1L12.5 6.463l3.655 10.597A7.953 7.953 0 0112 20.004zM3.435 9.772l4.894 10.528A8.026 8.026 0 013.435 9.772z" />
          </svg>
        );
      case 'bootstrap':
        return (
          <div className="w-10 h-10 rounded-xl bg-purple-700/20 flex items-center justify-center text-purple-400 font-syne font-black text-2xl border border-purple-600/40">
            B
          </div>
        );
      case 'photoshop':
        return (
          <div className="w-10 h-10 rounded-xl bg-sky-600/20 flex items-center justify-center text-sky-400 font-syne font-black text-xl border border-sky-500/40">
            Ps
          </div>
        );
      case 'react':
        return (
          <svg className="w-10 h-10 text-[#61DAFB] animate-spin-slow" viewBox="0 0 115.3 100" fill="currentColor">
            <path d="M57.6,0A57.6,57.6,0,1,0,115.3,57.6,57.6,57.6,0,0,0,57.6,0Zm0,92.8A35.2,35.2,0,1,1,92.8,57.6,35.2,35.2,0,0,1,57.6,92.8Z" opacity="0.1"/>
            <ellipse cx="57.6" cy="50" rx="14" ry="46" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(30 57.6 50)"/>
            <ellipse cx="57.6" cy="50" rx="14" ry="46" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(90 57.6 50)"/>
            <ellipse cx="57.6" cy="50" rx="14" ry="46" fill="none" stroke="#61DAFB" strokeWidth="4" transform="rotate(150 57.6 50)"/>
            <circle cx="57.6" cy="50" r="7" fill="#61DAFB"/>
          </svg>
        );
      case 'seo':
        return (
          <div className="w-10 h-10 rounded-xl bg-emerald-600/20 flex items-center justify-center text-emerald-400 font-syne font-black text-xl border border-emerald-500/40">
            99+
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-xl bg-[#8750F7]/20 flex items-center justify-center text-[#8750F7] font-syne font-black text-xl border border-[#8750F7]/40">
            ★
          </div>
        );
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#0f0715] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#8750F7]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            My <span className="text-purple-gradient">Skills</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            We put your ideas and thus your wishes in the form of a unique web project that inspires you and your customers.
          </p>
        </div>

        {/* Skills Cards Grid matching reference layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {SKILLS_LIST.map((skill, index) => (
            <div
              key={skill.name}
              id={`skill-card-${index}`}
              className="group rounded-3xl bg-[#140b24] border border-[#2A1454] p-6 sm:p-8 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#8750F7] hover:bg-gradient-to-b hover:from-[#1c0d38] hover:to-[#140b24] hover:shadow-xl hover:shadow-[#8750F7]/20 transform hover:-translate-y-1.5"
            >
              {/* Icon Container with subtle circle pad */}
              <div className="w-16 h-16 rounded-2xl bg-[#0f0715] border border-[#2A1454] group-hover:border-[#8750F7]/50 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                {renderSkillIcon(skill.iconType)}
              </div>

              {/* Percentage */}
              <span className="font-syne font-extrabold text-2xl sm:text-3xl text-white group-hover:text-[#8750F7] transition-colors mb-1">
                {skill.percentage}%
              </span>

              {/* Skill Name */}
              <span className="text-xs sm:text-sm text-gray-300 font-medium tracking-wide text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
