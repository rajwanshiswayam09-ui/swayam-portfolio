import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { RECENT_WORKS, WorkProject } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  const categories = ['All', 'UI/UX', 'Web Design', 'Front-End', 'Branding'];

  const filteredProjects =
    activeCategory === 'All'
      ? RECENT_WORKS
      : RECENT_WORKS.filter((p) => p.category === activeCategory);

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

        {/* Projects Grid: 2-column desktop grid & single-column mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              name={project.title}
              url={project.liveUrl}
              coverImage={project.coverImage}
              description={project.description}
              category={project.category}
              skills={project.tags}
              metrics={project.metrics}
              fullProject={project}
              onQuickView={(proj) => setSelectedProject(proj)}
            />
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
            {/* Modal Image Header */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-6 border border-[#2A1454] bg-[#0f0715]">
              <img
                src={selectedProject.coverImage}
                alt={`${selectedProject.title} Preview`}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-[#0f0715]/85 backdrop-blur-md border border-[#8750F7]/40 text-[#8750F7] text-xs font-bold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
              </div>
            </div>

            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-syne font-bold text-2xl text-white">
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
