import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../content/portfolio-data';
import { TechLogo } from './TechLogos';
import { playSubtleClick } from '../utils/audio';
import { IconArrowRight } from './Icons';

interface TechAndCtaSectionProps {
  onOpenContact: () => void;
}

export const TechAndCtaSection: React.FC<TechAndCtaSectionProps> = ({
  onOpenContact,
}) => {
  const { content } = useLanguage();

  return (
    <section
      id="tech"
      className="bg-[#F4F3EE] text-[#0A0A0C] py-16 sm:py-24 border-t border-[#0A0A0C]/12"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-20">
        {/* Minimalist Monochrome Technologies Grid (No Marquee) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0A0A0C]">
              {content.techAndCta.techTitle}
            </h2>
            <p className="text-sm text-[#52525B] max-w-md">
              {content.techAndCta.techSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-t border-l border-[#0A0A0C]/12">
            {content.technologies.map((tech) => (
              <div
                key={tech.id}
                className="p-4 sm:p-5 border-r border-b border-[#0A0A0C]/12 bg-[#F4F3EE] hover:bg-[#EAE8E1] transition-colors duration-150 flex flex-col justify-between gap-4"
              >
                <div className="text-[#0A0A0C]">
                  <TechLogo type={tech.iconType} className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0A0A0C]">
                    {tech.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#52525B] leading-snug">
                    {tech.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High-Impact Volcanic Landscape CTA Banner */}
        <div className="rounded-2xl overflow-hidden bg-[#0A0A0C] text-[#F4F3EE] img-outline-light grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono-tech text-xs text-[#FF632B] uppercase tracking-[0.08em]">
                {content.techAndCta.ctaGuarantee}
              </span>
              <h3 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.02] text-[#F4F3EE]">
                {content.techAndCta.ctaTitleLead}{' '}
                <span className="font-editorial italic font-normal text-[#FF632B]">
                  {content.techAndCta.ctaTitleAccent}
                </span>
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-md">
                {content.techAndCta.ctaDesc}
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  playSubtleClick();
                  onOpenContact();
                }}
                className="press-tactile group inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-body font-semibold text-sm cursor-pointer"
              >
                <span>{content.techAndCta.ctaButton}</span>
                <IconArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px]">
            <img
              src={ASSETS.ctaVolcanic.src}
              width={ASSETS.ctaVolcanic.width}
              height={ASSETS.ctaVolcanic.height}
              alt={content.techAndCta.ctaImageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[50%_25%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
