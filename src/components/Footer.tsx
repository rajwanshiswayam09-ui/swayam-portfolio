import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter, Dribbble, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import profilePhoto from '../assets/images/swayam.jpg';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Works', href: '#works' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#0b0510] border-t border-[#2A1454] pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Brand Logo Monogram */}
        <a href="#" className="flex flex-col items-center gap-3 group mb-8">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#8750F7] to-[#2A1454] p-[2px] shadow-xl shadow-[#8750F7]/30 group-hover:scale-105 transition-transform duration-300">
            <img
              src={profilePhoto}
              alt={PERSONAL_INFO.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <span className="font-syne font-extrabold text-2xl text-white tracking-tight group-hover:text-[#8750F7] transition-colors">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-xs text-gray-400 font-medium">
            Junior UI/UX Designer & Front-End Developer
          </span>
        </a>

        {/* Navigation links */}
        <nav className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-8" aria-label="Footer Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-[#8750F7] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex items-center gap-4 mb-10">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full border border-[#2A1454] bg-[#140b24] flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full border border-[#2A1454] bg-[#140b24] flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className="w-10 h-10 rounded-full border border-[#2A1454] bg-[#140b24] flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all"
          >
            <Dribbble className="w-4 h-4" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter / X"
            className="w-10 h-10 rounded-full border border-[#2A1454] bg-[#140b24] flex items-center justify-center text-[#8750F7] hover:text-white hover:border-[#8750F7] hover:bg-[#8750F7]/20 transition-all"
          >
            <Twitter className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright divider & Back to Top */}
        <div className="w-full pt-8 border-t border-[#2A1454]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} <span className="text-[#8750F7] font-semibold">{PERSONAL_INFO.name}</span>. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-[#8750F7] transition-colors"
          >
            <span>Back to Top</span>
            <div className="w-7 h-7 rounded-full bg-[#140b24] border border-[#2A1454] flex items-center justify-center">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
