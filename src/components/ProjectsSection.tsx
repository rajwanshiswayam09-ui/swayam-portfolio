import React, { useState } from 'react';
import { ExternalLink, Eye, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { RECENT_WORKS, WorkProject } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  const categories = ['All', 'UI/UX', 'Web Design', 'Front-End', 'Branding'];

  const filteredProjects =
    activeCategory === 'All'
      ? RECENT_WORKS
      : RECENT_WORKS.filter((p) => p.category === activeCategory);

  const getThemeGradient = (theme: string) => {
    switch (theme) {
      case 'agency':
        return 'from-[#2A1454] via-[#3d197a] to-[#140b24]';
      case 'portal':
        return 'from-[#1e1238] via-[#2A1454] to-[#0f0715]';
      case 'mobile':
        return 'from-[#32125f] via-[#240d47] to-[#140b24]';
      case 'saas':
        return 'from-[#2A1454] via-[#481f8f] to-[#140b24]';
      case 'editorial':
        return 'from-[#190c30] via-[#2A1454] to-[#140b24]';
      default:
        return 'from-[#2A1454] via-[#1c0e3a] to-[#0f0715]';
    }
  };

  return (
    <section id="works" className="py-24 bg-[#0f0715] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#8750F7]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            My Recent <span className="text-purple-gradient">Works</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            We put your ideas and thus your wishes in the form of a unique web project that inspires you and your customers.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                id={`filter-tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'btn-purple-gradient text-white shadow-lg shadow-[#8750F7]/30 scale-105'
                    : 'bg-[#140b24] text-gray-300 border border-[#2A1454] hover:border-[#8750F7]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group rounded-3xl bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] transition-all duration-400 overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-[#8750F7]/20 transform hover:-translate-y-1.5"
            >
              {/* Project Visual Mockup Container */}
              <div
                className={`relative h-60 w-full bg-gradient-to-br ${getThemeGradient(
                  project.imageTheme
                )} p-6 flex flex-col justify-between overflow-hidden border-b border-[#2A1454]`}
              >
                {/* Visual accents inside mockup */}
                <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-[#8750F7]/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                {/* Top badges */}
                <div className="flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full bg-[#0f0715]/80 backdrop-blur-md border border-[#8750F7]/40 text-[#8750F7] text-[11px] font-bold tracking-wider uppercase">
                    {project.category}
                  </span>
                  {project.metrics && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-semibold">
                      {project.metrics}
                    </span>
                  )}
                </div>

                {/* Center visual presentation */}
                <div className="my-auto text-center z-10 px-4">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-[#8750F7]/20 border border-[#8750F7]/50 flex items-center justify-center text-white mb-2 shadow-lg group-hover:scale-110 transition-transform">
                    <Layers className="w-6 h-6 text-[#8750F7]" />
                  </div>
                  <h4 className="font-syne font-bold text-lg text-white group-hover:text-[#8750F7] transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1 line-clamp-1">
                    {project.tagline}
                  </p>
                </div>

                {/* Hover overlay button */}
                <div className="absolute inset-0 bg-[#0f0715]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20 backdrop-blur-xs">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-full bg-[#8750F7] text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-[#8750F7]/40 hover:bg-[#9663f9] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#8750F7]" />
                    <span>Visit Site</span>
                  </a>
                </div>
              </div>

              {/* Card Bottom Meta */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-syne font-bold text-xl text-white group-hover:text-[#8750F7] transition-colors">
                      {project.title}
                    </h3>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#8750F7] transition-colors"
                      title="Open live link"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                  <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#2A1454]/60">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#2A1454]/40 border border-[#2A1454] text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          id="project-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#140b24] border border-[#8750F7] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-scaleUp overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#8750F7]/20 border border-[#8750F7]/40 text-[#8750F7] text-xs font-bold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="font-syne font-bold text-2xl text-white mt-2">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-gray-300 font-medium">
                  {selectedProject.tagline}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-full bg-[#2A1454] hover:bg-[#8750F7] text-white flex items-center justify-center transition-colors text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Key Highlights & Capabilities
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs text-gray-200">
                <div className="p-3 rounded-xl bg-[#0f0715] border border-[#2A1454]">
                  <span className="text-[#8750F7] font-semibold block mb-1">Architecture</span>
                  <span>Responsive layout with modern visual hierarchy</span>
                </div>
                <div className="p-3 rounded-xl bg-[#0f0715] border border-[#2A1454]">
                  <span className="text-[#8750F7] font-semibold block mb-1">Performance</span>
                  <span>{selectedProject.metrics || 'Optimized for speed'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#2A1454]">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((t, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#2A1454] text-gray-300"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-purple-gradient text-white text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-[#8750F7]/30"
              >
                <span>Live Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
