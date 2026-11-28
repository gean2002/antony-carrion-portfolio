import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS, ServiceItem } from '../content/portfolio-data';
import { playSubtleClick } from '../utils/audio';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCode2,
  IconLayoutTemplate,
  IconShoppingBag,
  IconHeadphones,
  IconPlus,
  IconMinus,
  IconCheck,
} from './Icons';

interface AboutAndServicesProps {
  onOpenAboutModal: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export const AboutAndServices: React.FC<AboutAndServicesProps> = ({
  onOpenAboutModal,
  onSelectService,
}) => {
  const { content } = useLanguage();
  const [expandedServiceId, setExpandedServiceId] = useState<string>('web-dev');
  const mediaWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Subtle passive vertical parallax on the portrait media frame (desktop + reduced-motion safe)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId: number | null = null;
    const updateParallax = () => {
      rafId = null;
      const el = mediaWrapperRef.current;
      if (!el || window.innerWidth < 1024) {
        if (el) el.style.transform = '';
        return;
      }
      const rect = el.getBoundingClientRect();
      const viewCenter = window.innerHeight * 0.5;
      const elCenter = rect.top + rect.height * 0.5;
      const delta = (elCenter - viewCenter) * -0.05;
      const clamped = Math.max(-24, Math.min(24, delta));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  const renderServiceIcon = (icon: ServiceItem['icon']) => {
    const cls = 'w-5 h-5 shrink-0';
    switch (icon) {
      case 'code':
        return <IconCode2 className={cls} strokeWidth={1.5} />;
      case 'layout':
        return <IconLayoutTemplate className={cls} strokeWidth={1.5} />;
      case 'cart':
        return <IconShoppingBag className={cls} strokeWidth={1.5} />;
      case 'support':
        return <IconHeadphones className={cls} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="bg-[#F4F3EE] text-[#0A0A0C]">
      {/* ACT 3A — CHI SONO (Asymmetric Editorial Layout) */}
      <section
        id="about"
        className="py-20 sm:py-28 border-t border-[#0A0A0C]/12 scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* LEFT: Clean Portrait Video Frame with subtle vertical parallax */}
            <div className="lg:col-span-5">
              <div
                ref={mediaWrapperRef}
                className="relative rounded-2xl overflow-hidden bg-[#0A0A0C] img-outline-light aspect-[4/5] max-w-md lg:max-w-none mx-auto"
              >
                <video
                  ref={videoRef}
                  src={ASSETS.aboutVideo.src}
                  poster={ASSETS.heroPortrait.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Antony Carrion portrait"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-4 left-4 right-4 px-3.5 py-2.5 rounded-xl bg-[#0A0A0C]/85 backdrop-blur-sm text-[#F4F3EE] flex items-center justify-between text-xs font-mono-tech">
                  <span>{content.name}</span>
                  <span className="text-[#FF632B]">{content.locationLabel}</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Story, School Credential, Stats */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.06] text-[#0A0A0C]">
                {content.about.headline}
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#3F3F46] leading-relaxed max-w-2xl">
                {content.about.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Clean Metric Hairline Strip */}
              <div className="mt-8 pt-6 border-t border-[#0A0A0C]/12 grid grid-cols-3 gap-4 sm:gap-8">
                {content.about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono-tech font-bold text-2xl sm:text-3xl text-[#0A0A0C]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-medium text-[#0A0A0C]">
                      {stat.label}
                    </div>
                    <div className="text-xs text-[#52525B] hidden sm:block">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    playSubtleClick();
                    onOpenAboutModal();
                  }}
                  className="press-tactile group inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-full border border-[#0A0A0C]/20 hover:border-[#0A0A0C] bg-white/60 hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-[#F4F3EE] font-body font-semibold text-sm cursor-pointer"
                >
                  <span>{content.about.storyCta}</span>
                  <IconArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 3B — SERVIZI INTERATTIVI (4 Full-Width Editorial Hairline Rows) */}
      <section
        id="services"
        className="py-20 sm:py-24 border-t border-[#0A0A0C]/12 scroll-mt-20"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0A0A0C]">
              {content.servicesSection.sectionTitle}
            </h2>
            <p className="text-sm text-[#52525B] max-w-md">
              {content.servicesSection.subtitle}
            </p>
          </div>

          <div className="border-t border-[#0A0A0C]/12">
            {content.services.map((service) => {
              const isOpen = expandedServiceId === service.id;
              const panelId = `service-panel-${service.id}`;
              return (
                <div
                  key={service.id}
                  className="border-b border-[#0A0A0C]/12 transition-colors duration-150"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      playSubtleClick();
                      setExpandedServiceId(isOpen ? '' : service.id);
                    }}
                    className="w-full py-6 sm:py-7 px-2 sm:px-3 flex items-center justify-between gap-4 text-left cursor-pointer group hover:bg-black/[0.025] transition-colors duration-150"
                  >
                    <div className="flex items-baseline sm:items-center gap-4 sm:gap-8 min-w-0 flex-1">
                      <span
                        className={`font-mono-tech text-xs sm:text-sm shrink-0 transition-colors ${
                          isOpen ? 'text-[#C83400] font-bold' : 'text-[#52525B]'
                        }`}
                      >
                        {service.index}
                      </span>

                      <span
                        className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-colors ${
                          isOpen
                            ? 'border-[#FF4500] bg-[#FF4500]/10 text-[#C83400]'
                            : 'border-[#0A0A0C]/12 text-[#0A0A0C]'
                        }`}
                      >
                        {renderServiceIcon(service.icon)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="font-display font-bold text-xl sm:text-2xl lg:text-3xl tracking-[-0.02em] text-[#0A0A0C] group-hover:text-[#C83400] transition-colors">
                          {service.title}
                        </div>
                        <p className="mt-1 text-sm text-[#52525B] line-clamp-2 sm:line-clamp-1">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#0A0A0C] border-[#0A0A0C] text-[#F4F3EE]'
                          : 'border-[#0A0A0C]/20 text-[#0A0A0C] group-hover:border-[#0A0A0C]'
                      }`}
                    >
                      {isOpen ? (
                        <IconMinus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <IconPlus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {/* Smooth CSS grid-template-rows expand */}
                  <div
                    id={panelId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <div className="pb-7 pt-2 px-2 sm:px-3 sm:pl-[7.5rem] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-6 space-y-4">
                          <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                            {service.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 rounded-full bg-[#EAE8E1] border border-[#0A0A0C]/10 font-mono-tech text-xs text-[#0A0A0C]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-start xl:items-end justify-between gap-4">
                          <ul className="space-y-2 text-sm text-[#0A0A0C]">
                            {service.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <IconCheck
                                  className="w-4 h-4 text-[#C83400] shrink-0 mt-1"
                                  strokeWidth={1.75}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={() => {
                              playSubtleClick();
                              onSelectService(service);
                            }}
                            className="press-tactile inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#0A0A0C] hover:bg-[#FF4500] text-[#F4F3EE] hover:text-[#0A0A0C] font-body font-semibold text-xs sm:text-sm shrink-0 cursor-pointer"
                          >
                            <span>{content.servicesSection.requestServiceLabel}</span>
                            <IconArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
