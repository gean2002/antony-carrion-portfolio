import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { playSubtleClick } from '../utils/audio';
import {
  IconX,
  IconCheckCircle,
  IconGraduationCap,
  IconFileCode2,
  IconTerminal,
  IconAward,
  IconArrowRight,
} from './Icons';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDiscussProject: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  onDiscussProject,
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

  if (!isOpen) return null;

  const principleIcons = [
    <IconFileCode2 key="0" className="w-4 h-4 text-[#FF632B]" strokeWidth={1.5} />,
    <IconTerminal key="1" className="w-4 h-4 text-[#FF632B]" strokeWidth={1.5} />,
    <IconAward key="2" className="w-4 h-4 text-[#FF632B]" strokeWidth={1.5} />,
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0A0A0C] text-[#F4F3EE] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
          <div>
            <span className="font-mono-tech text-[11px] text-[#FF632B] uppercase tracking-wider block">
              {content.about.sectionTitle}
            </span>
            <h2
              id="about-modal-title"
              className="font-display font-bold text-xl sm:text-2xl text-[#F4F3EE]"
            >
              {content.name}
            </h2>
          </div>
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

        <div className="overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-7">
          <div className="space-y-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            {content.about.bio.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'text-[#F4F3EE] font-medium' : ''}>
                {p}
              </p>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#121216] border border-white/12 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#FF4500]/15 text-[#FF632B] flex items-center justify-center shrink-0">
              <IconGraduationCap className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div>
              <div className="font-mono-tech text-[11px] text-[#FF632B] uppercase">
                {content.about.eduTitle}
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#F4F3EE] mt-0.5">
                {content.about.eduName}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                {content.about.eduDesc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {content.about.principles.map((item, idx) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-[#121216] border border-white/10 space-y-2"
              >
                <div>{principleIcons[idx]}</div>
                <h4 className="font-display font-bold text-sm text-[#F4F3EE]">
                  {item.title}
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#121216] border border-white/10">
            <h4 className="font-mono-tech text-xs text-[#FF632B] uppercase mb-3">
              {content.about.whatYouGetTitle}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#F4F3EE]">
              {content.about.guarantees.map((g) => (
                <div key={g} className="flex items-start gap-2">
                  <IconCheckCircle
                    className="w-4 h-4 text-[#FF632B] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>{g}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono-tech text-xs text-[#8E8E93]">
              {content.about.openTo}
            </span>
            <button
              type="button"
              onClick={() => {
                playSubtleClick();
                onClose();
                onDiscussProject();
              }}
              className="press-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-semibold text-sm cursor-pointer"
            >
              <span>{content.about.discussBtn}</span>
              <IconArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
