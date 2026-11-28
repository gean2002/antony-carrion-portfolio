import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { playSubtleClick } from '../utils/audio';
import { IconPlus, IconMinus } from './Icons';

export const FaqSection: React.FC = () => {
  const { content } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#F4F3EE] text-[#0A0A0C] py-20 sm:py-24 border-t border-[#0A0A0C]/12 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0A0A0C]">
              {content.faqSection.sectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-sm">
              {content.faqSection.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#0A0A0C]/12">
            {content.faqSection.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.index} className="border-b border-[#0A0A0C]/12">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      playSubtleClick();
                      setOpenIndex(isOpen ? null : idx);
                    }}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono-tech text-xs shrink-0 ${
                          isOpen ? 'text-[#C83400] font-bold' : 'text-[#52525B]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="font-display font-bold text-base sm:text-lg text-[#0A0A0C] group-hover:text-[#C83400] transition-colors">
                        {item.q}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#0A0A0C] border-[#0A0A0C] text-[#F4F3EE]'
                          : 'border-[#0A0A0C]/20 text-[#0A0A0C]'
                      }`}
                    >
                      {isOpen ? (
                        <IconMinus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <IconPlus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pl-8 sm:pl-9 pr-4 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
