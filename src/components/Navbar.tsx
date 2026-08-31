import React, { useState, useEffect } from 'react';
import { Mail, ArrowDownToLine, Menu, X, Sparkles, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import profilePhoto from '../assets/images/swayam.jpg';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenDesignSystem?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenDesignSystem }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['works', 'experience', 'skills', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Works', href: '#works', id: 'works' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0f0715]/90 backdrop-blur-md py-4 border-b border-[#2A1454]'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            id="brand-logo"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#8750F7] to-[#2A1454] p-[2px] shadow-lg shadow-[#8750F7]/20 group-hover:scale-105 transition-transform duration-300">
              <img
                src={profilePhoto}
                alt={PERSONAL_INFO.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-syne font-bold text-lg text-white group-hover:text-[#8750F7] transition-colors leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[11px] text-gray-400 font-medium tracking-wide">
                UI/UX & Front-End
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                id={`nav-link-${link.id}`}
                className={`text-sm font-medium tracking-wide transition-all duration-200 relative py-1 ${
                  activeSection === link.id
                    ? 'text-[#8750F7] font-semibold'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#8750F7] to-[#2A1454] rounded-full animate-pulse" />
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden md:flex items-center gap-4">
            {/* Email link quick indicator */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              id="header-email-link"
              className="flex items-center gap-2 text-xs text-gray-300 hover:text-[#8750F7] transition-colors px-3 py-2 rounded-lg bg-[#140b24] border border-[#2A1454]/60"
            >
              <Mail className="w-3.5 h-3.5 text-[#8750F7]" />
              <span className="font-mono text-[11px] hidden xl:inline">{PERSONAL_INFO.email}</span>
            </a>

            {/* Resume / Hire Button */}
            <button
              onClick={onOpenResume}
              id="btn-hire-me"
              className="btn-purple-gradient text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-[#8750F7]/25 hover:shadow-[#8750F7]/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <span>Hire Me!</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              id="btn-hire-me-mobile"
              className="btn-purple-gradient text-white text-[11px] font-semibold px-3 py-1.5 rounded-full"
            >
              Hire Me
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg bg-[#140b24] border border-[#2A1454] text-white hover:text-[#8750F7] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#0f0715]/98 border-b border-[#2A1454] px-6 py-6 mt-2 space-y-4 backdrop-blur-xl animate-fadeIn"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-2 px-3 rounded-lg transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#2A1454]/60 text-[#8750F7] font-semibold'
                    : 'text-gray-300 hover:bg-[#140b24] hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[#2A1454] space-y-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-2 text-xs text-gray-300 py-2"
            >
              <Mail className="w-4 h-4 text-[#8750F7]" />
              <span className="font-mono">{PERSONAL_INFO.email}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full btn-purple-gradient text-white text-xs font-semibold py-3 rounded-full flex items-center justify-center gap-2"
            >
              <ArrowDownToLine className="w-4 h-4" />
              <span>Download CV / Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
