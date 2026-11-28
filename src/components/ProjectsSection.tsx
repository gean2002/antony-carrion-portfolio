import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectItem } from '../content/portfolio-data';
import { playSubtleClick } from '../utils/audio';
import {
  IconArrowUpRight,
  IconArrowRight,
  IconLayers,
  IconChevronDown,
} from './Icons';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterType = 'all' | 'hospitality' | 'food' | 'services';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const { content } = useLanguage();
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const featuredProjects = content.projects.filter((p) => p.featured);
  const allProjects = content.projects;

  const filteredProjects =
    activeFilter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.filterGroup === activeFilter);

  // Smooth 60fps sticky stacking card scale on scroll (desktop, respects reduced motion)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId: number | null = null;
    const updateCards = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 1024;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (!isDesktop) {
          el.style.transform = '';
          return;
        }
        const nextEl = cardRefs.current[idx + 1];
        if (!nextEl) {
          el.style.transform = 'scale(1)';
          return;
        }
        const nextRect = nextEl.getBoundingClientRect();
        const stickyTop = 96 + idx * 20;
        const distance = Math.max(0, Math.min(1, 1 - (nextRect.top - stickyTop) / 420));
        const scale = 1 - distance * 0.05;
        el.style.transform = `scale(${scale.toFixed(4)})`;
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: content.portfolioSection.filters.all },
    { id: 'hospitality', label: content.portfolioSection.filters.hospitality },
    { id: 'food', label: content.portfolioSection.filters.food },
    { id: 'services', label: content.portfolioSection.filters.services },
  ];

  return (
    <section
      id="projects"
      className="bg-[#0A0A0C] text-[#F4F3EE] py-20 sm:py-28 border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#F4F3EE]">
            {content.portfolioSection.featuredTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md">
            {content.portfolioSection.featuredSubtitle}
          </p>
        </div>

        {/* Sticky Stacking Showcase Cards (3 Featured Projects) */}
        <div className="mt-12 space-y-8 lg:space-y-12">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                top: `${96 + idx * 20}px`,
                transformOrigin: 'top center',
                willChange: 'transform',
              }}
              className="lg:sticky rounded-2xl bg-[#121216] border border-white/12 p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Project Metadata & Actions */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-5 order-2 lg:order-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs tracking-[0.06em] text-[#FF632B] uppercase truncate">
                      {project.index} · {project.category}
                    </span>
                    <span className="font-mono-tech text-xs text-[#8E8E93] shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-[#F4F3EE]">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#F4F3EE]/90 border-l-2 border-[#FF4500] pl-3.5 py-0.5">
                    {project.results}
                  </p>

                  {/* Tech / Performance Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono-tech text-[11px] text-[#F4F3EE]/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Live Link + Technical Sheet */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSubtleClick()}
                      className="press-tactile inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-body font-semibold text-sm cursor-pointer"
                    >
                      <span>{content.portfolioSection.viewLive}</span>
                      <IconArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        playSubtleClick();
                        onSelectProject(project);
                      }}
                      className="press-tactile inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-white/20 hover:border-white/40 bg-white/[0.03] hover:bg-white/[0.08] text-[#F4F3EE] font-body font-medium text-sm cursor-pointer"
                    >
                      <span>{content.portfolioSection.openSheet}</span>
                      <IconArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* High-Definition Browser Preview Frame */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${content.portfolioSection.viewLive}: ${project.title}`}
                    className="group block rounded-xl overflow-hidden bg-[#0A0A0C] img-outline-dark"
                  >
                    {/* Minimalist Architectural Top Chrome */}
                    <div className="px-3.5 py-2.5 bg-[#0A0A0C] border-b border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#8E8E93] truncate">
                        {project.liveUrl.replace('https://', '')}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#FF632B] shrink-0">
                        {project.metricBadge}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0C]">
                      <img
                        src={project.image}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        alt={project.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Archive Block · 7 Live Sites */}
        <div className="mt-16 sm:mt-20 rounded-2xl bg-[#121216] border border-white/12 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#FF632B] uppercase tracking-[0.06em]">
                <IconLayers className="w-4 h-4" strokeWidth={1.5} />
                <span>{content.portfolioSection.archiveTitle}</span>
              </div>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {content.portfolioSection.archiveSubtitle}
              </p>
            </div>

            <button
              type="button"
              aria-expanded={archiveOpen}
              aria-controls="full-archive-drawer"
              onClick={() => {
                playSubtleClick();
                setArchiveOpen((v) => !v);
              }}
              className="press-tactile inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F4F3EE] hover:bg-[#FF4500] text-[#0A0A0C] font-body font-semibold text-sm cursor-pointer shrink-0"
            >
              <span>
                {archiveOpen
                  ? content.portfolioSection.archiveToggleClose
                  : content.portfolioSection.archiveToggleOpen}
              </span>
              <IconChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>
          </div>

          {/* Expandable Full 7-Project Archive Drawer */}
          <div
            id="full-archive-drawer"
            data-open={archiveOpen}
            className="accordion-panel"
          >
            <div className="accordion-inner">
              <div className="pt-8 mt-8 border-t border-white/10">
                {/* Category Filters */}
                <div
                  role="tablist"
                  aria-label="Filtra progetti"
                  className="flex flex-wrap gap-2 mb-8"
                >
                  {filterTabs.map((tab) => {
                    const active = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          playSubtleClick();
                          setActiveFilter(tab.id);
                        }}
                        className={`press-tactile px-4 py-2 min-h-[40px] rounded-full font-mono-tech text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FF4500] text-[#0A0A0C] font-bold'
                            : 'bg-white/[0.05] border border-white/10 text-[#A1A1AA] hover:text-[#F4F3EE]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* All 7 Filtered Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between rounded-xl bg-[#0A0A0C] border border-white/10 overflow-hidden"
                    >
                      <div>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block relative aspect-[16/10] bg-[#121216] overflow-hidden group"
                        >
                          <img
                            src={project.image}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </a>

                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] text-[#FF632B] uppercase">
                            <span className="truncate">{project.category}</span>
                            <span className="text-[#8E8E93] shrink-0">{project.year}</span>
                          </div>

                          <h4 className="mt-2 font-display font-bold text-lg tracking-[-0.02em] text-[#F4F3EE]">
                            {project.title}
                          </h4>

                          <p className="mt-1.5 text-sm text-[#A1A1AA] line-clamp-2">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playSubtleClick()}
                          className="press-tactile inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F3EE] hover:text-[#FF632B] min-h-[40px]"
                        >
                          <span>{content.portfolioSection.viewLive}</span>
                          <IconArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            playSubtleClick();
                            onSelectProject(project);
                          }}
                          className="press-tactile inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-full border border-white/15 hover:border-white/35 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F3EE] cursor-pointer"
                        >
                          <span>{content.portfolioSection.openSheet}</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
