import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getLegalContent, LEGAL_LAST_UPDATE } from '../data/legalContent';
import { IconX, IconShieldCheck, IconCookie } from './Icons';

export type LegalTab = 'privacy' | 'cookies';

interface LegalModalProps {
  tab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  tab,
  onChangeTab,
  onClose,
}) => {
  const { language, content } = useLanguage();

  useEffect(() => {
    if (!tab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, onClose]);

  if (!tab) return null;
  const doc = getLegalContent(language)[tab];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0A0A0C] text-[#F4F3EE] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 p-4 sm:p-5 border-b border-white/10">
          <div className="flex gap-1 bg-white/[0.05] p-1 rounded-full border border-white/10">
            {(['privacy', 'cookies'] as LegalTab[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onChangeTab(key)}
                className={`press-tactile flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-full cursor-pointer ${
                  tab === key
                    ? 'bg-[#FF4500] text-[#0A0A0C]'
                    : 'text-[#A1A1AA] hover:text-[#F4F3EE]'
                }`}
              >
                {key === 'privacy' ? (
                  <IconShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <IconCookie className="w-3.5 h-3.5" strokeWidth={1.5} />
                )}
                <span>
                  {key === 'privacy' ? content.footer.privacy : content.footer.cookies}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={content.cookie.close}
            className="w-10 h-10 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-[#A1A1AA] hover:text-[#F4F3EE] cursor-pointer"
          >
            <IconX className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6 text-sm text-[#A1A1AA] leading-relaxed">
          <div>
            <h2
              id="legal-title"
              className="font-display font-bold text-2xl sm:text-3xl text-[#F4F3EE]"
            >
              {doc.title}
            </h2>
            <p className="mt-1 font-mono-tech text-[11px] text-[#8E8E93] uppercase">
              {content.cookie.lastUpdate}: {LEGAL_LAST_UPDATE}
            </p>
            <p className="mt-3 text-[#F4F3EE]/85">{doc.intro}</p>
          </div>

          {doc.sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h3 className="font-display font-bold text-base text-[#FF632B]">
                {section.title}
              </h3>
              <ul className="space-y-1.5">
                {section.body.map((line, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF4500] shrink-0"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
