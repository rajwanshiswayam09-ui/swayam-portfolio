import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Eye } from 'lucide-react';
import { WorkProject } from '../data/portfolioData';

export interface ProjectCardProps {
  name: string;
  url: string;
  coverImage: string;
  description: string;
  category: string;
  skills: string[];
  metrics?: string;
  onQuickView?: (project: WorkProject) => void;
  fullProject?: WorkProject;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  name,
  url,
  coverImage,
  description,
  category,
  skills,
  metrics,
  onQuickView,
  fullProject
}) => {
  const [imgSrc, setImgSrc] = useState<string>(coverImage);
  const [imgError, setImgError] = useState<boolean>(false);

  const handleImageError = () => {
    // If webp fails, try jpg
    if (imgSrc.endsWith('.webp')) {
      setImgSrc(imgSrc.replace('.webp', '.jpg'));
    } else if (!imgSrc.startsWith('https://image.thum.io') && url) {
      // Try live dynamic screenshot as graceful fallback
      setImgSrc(`https://image.thum.io/get/width/1000/crop/560/noanimate/${url}`);
    } else {
      setImgError(true);
    }
  };

  return (
    <div
      id={`project-card-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      className="group rounded-3xl bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] transition-all duration-300 overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#8750F7]/15 transform hover:-translate-y-1"
    >
      {/* Top Visual Area: Real Project Screenshot (16:9 Aspect Ratio) */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#0f0715] border-b border-[#2A1454]">
        {!imgError ? (
          <img
            src={imgSrc}
            alt={`${name} Website Screenshot`}
            loading="lazy"
            onError={handleImageError}
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#2A1454] via-[#1c0e3a] to-[#0f0715]">
            <span className="text-white font-syne font-bold text-lg mb-1">{name}</span>
            <span className="text-xs text-gray-400">{url.replace('https://', '')}</span>
          </div>
        )}

        {/* Very subtle gradient overlay to ensure top badges legibility without competing with the screenshot */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#140b24]/40 via-transparent to-black/35 pointer-events-none" />

        {/* Top Badges: Category & Live Indicator */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-[#0f0715]/85 backdrop-blur-md border border-[#8750F7]/40 text-[#8750F7] text-[11px] font-bold tracking-wider uppercase shadow-sm">
            {category}
          </span>

          <div className="flex items-center gap-2">
            {metrics && (
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#0f0715]/80 backdrop-blur-md border border-gray-700/50 text-gray-300 text-[10px] font-mono">
                {metrics}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0f0715]/85 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-[11px] font-semibold shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live</span>
            </span>
          </div>
        </div>

        {/* Subtle Quick Hover Action Strip */}
        <div className="absolute inset-0 bg-[#0f0715]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20 backdrop-blur-[2px]">
          {onQuickView && fullProject && (
            <button
              onClick={() => onQuickView(fullProject)}
              className="px-4 py-2 rounded-full bg-[#8750F7] text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-[#8750F7]/40 hover:bg-[#9663f9] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#140b24] border border-[#2A1454] hover:border-[#8750F7] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#8750F7]" />
            <span>Visit Site</span>
          </a>
        </div>
      </div>

      {/* Card Content Structure */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        {/* Project Name & Outlink */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-syne font-bold text-xl text-white group-hover:text-[#8750F7] transition-colors flex-1"
            >
              {name}
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${name} in a new tab`}
              className="text-gray-400 group-hover:text-[#8750F7] transition-colors p-1"
            >
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>
          </div>

          {/* Short Project Description */}
          <p className="text-xs sm:text-sm text-gray-300 mt-2 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Category & Skills Row: UI/UX Design · Front-End · SEO */}
        <div className="pt-3 border-t border-[#2A1454]/70 flex items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-gray-300 font-medium">
            {skills.map((skill, index) => (
              <React.Fragment key={skill}>
                <span className="text-gray-300 hover:text-white transition-colors">
                  {skill}
                </span>
                {index < skills.length - 1 && (
                  <span className="text-[#8750F7] font-bold">·</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-semibold text-[#8750F7] hover:text-white transition-colors flex items-center gap-1 shrink-0 ml-auto"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
