import React, { useEffect } from 'react';
import { ProjectItem } from '../content/portfolio-data';
import { useLanguage } from '../context/LanguageContext';
import { playSubtleClick } from '../utils/audio';
import {
  IconX,
  IconExternalLink,
  IconTrendingUp,
  IconLayers,
  IconClock,
  IconShieldCheck,
  IconCheckCircle,
  IconArrowRight,
} from './Icons';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
  onRequestSimilar,
}) => {
  const { content } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;
  const m = content.portfolioSection.modal;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0A0A0C] text-[#F4F3EE] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 p-4 sm:p-5 border-b border-white/10">
          <div className="min-w-0">
            <div className="font-mono-tech text-[11px] text-[#FF632B] uppercase truncate">
              {project.category} · {project.year}
            </div>
            <h2
              id="project-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-[#F4F3EE] truncate"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press-tactile inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-semibold text-xs"
            >
              <span>{content.portfolioSection.viewLive}</span>
              <IconExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={() => {
                playSubtleClick();
                onClose();
              }}
              aria-label={content.cookie.close}
              className="w-10 h-10 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F3EE] cursor-pointer"
            >
              <IconX className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6">
          <div className="rounded-xl overflow-hidden bg-[#121216] img-outline-dark aspect-[16/10]">
            <img
              src={project.image}
              width={project.imageWidth}
              height={project.imageHeight}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 rounded-xl bg-[#121216] border border-white/12 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#FF4500]/15 text-[#FF632B] flex items-center justify-center shrink-0">
              <IconTrendingUp className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div>
              <div className="font-mono-tech text-[11px] text-[#FF632B] uppercase">
                {m.resultLabel}
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-[#F4F3EE] mt-0.5">
                {project.results}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#F4F3EE]">
              {project.subtitle}
            </h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#121216] border border-white/10">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E8E93] uppercase">
                <IconLayers className="w-3.5 h-3.5 text-[#FF632B]" strokeWidth={1.5} />
                <span>{m.clientLabel}</span>
              </div>
              <div className="text-xs font-semibold text-[#F4F3EE] mt-1">
                {project.client}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#121216] border border-white/10">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E8E93] uppercase">
                <IconClock className="w-3.5 h-3.5 text-[#FF632B]" strokeWidth={1.5} />
                <span>{m.durationLabel}</span>
              </div>
              <div className="text-xs font-semibold text-[#F4F3EE] mt-1 font-mono-tech">
                {project.duration}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#121216] border border-white/10">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E8E93] uppercase">
                <IconShieldCheck className="w-3.5 h-3.5 text-[#FF632B]" strokeWidth={1.5} />
                <span>{m.warrantyLabel}</span>
              </div>
              <div className="text-xs font-semibold text-[#F4F3EE] mt-1">
                {m.warrantyValue}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#121216] border border-white/10">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E8E93] uppercase">
                <IconCheckCircle className="w-3.5 h-3.5 text-[#FF632B]" strokeWidth={1.5} />
                <span>{m.pagespeedLabel}</span>
              </div>
              <div className="text-xs font-semibold text-[#10B981] mt-1 font-mono-tech">
                {project.metricBadge}
              </div>
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[11px] text-[#8E8E93] uppercase mb-2">
              {m.stackLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono-tech text-xs text-[#F4F3EE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-sm text-[#F4F3EE]">
                {m.ctaTitle}
              </div>
              <div className="text-xs text-[#A1A1AA]">{m.ctaSub}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press-tactile flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] rounded-full border border-white/20 text-xs font-semibold text-[#F4F3EE]"
              >
                <span>{m.openLive}</span>
                <IconExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={() => {
                  playSubtleClick();
                  onClose();
                  onRequestSimilar(project);
                }}
                className="press-tactile flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[44px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] text-xs font-semibold cursor-pointer"
              >
                <span>{m.requestSimilar}</span>
                <IconArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
