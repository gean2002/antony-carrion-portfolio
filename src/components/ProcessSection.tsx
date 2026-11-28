import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  IconMessageSquare,
  IconCompass,
  IconTerminal,
  IconShieldCheck,
  IconRocket,
} from './Icons';

export const ProcessSection: React.FC = () => {
  const { content } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const line = pathRef.current;
    if (!line) return;

    const totalLength = 1000;
    line.style.strokeDasharray = `${totalLength}`;

    if (mq.matches) {
      line.style.strokeDashoffset = '0';
      return;
    }

    let rafId: number | null = null;
    const updateLine = () => {
      rafId = null;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.78;
      const end = window.innerHeight * 0.22;
      const span = rect.height - (start - end);
      const raw = (start - rect.top) / Math.max(1, rect.height * 0.85);
      const progress = Math.min(1, Math.max(0, raw));
      line.style.strokeDashoffset = `${(totalLength * (1 - progress)).toFixed(1)}`;
      void span;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateLine);
    };

    updateLine();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const renderStepIcon = (idx: number) => {
    const cls = 'w-5 h-5 text-[#0A0A0C]';
    switch (idx) {
      case 0:
        return <IconMessageSquare className={cls} strokeWidth={1.5} />;
      case 1:
        return <IconCompass className={cls} strokeWidth={1.5} />;
      case 2:
        return <IconTerminal className={cls} strokeWidth={1.5} />;
      case 3:
        return <IconShieldCheck className={cls} strokeWidth={1.5} />;
      case 4:
        return <IconRocket className={cls} strokeWidth={1.5} />;
      default:
        return <IconTerminal className={cls} strokeWidth={1.5} />;
    }
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#F4F3EE] text-[#0A0A0C] py-20 sm:py-28 border-t border-[#0A0A0C]/12 scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: Sticky Heading Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.06] text-[#0A0A0C]">
              {content.processSection.sectionTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-sm">
              {content.processSection.subtitle}
            </p>
          </div>

          {/* RIGHT: Vertical Timeline with Scroll-Drawn SVG Line */}
          <div className="lg:col-span-8 relative pl-8 sm:pl-12">
            {/* Background track + active #FF4500 SVG stroke-dashoffset line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 2 1000"
              preserveAspectRatio="none"
              className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] h-[calc(100%-16px)] overflow-visible"
            >
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="1000"
                stroke="rgba(10,10,12,0.12)"
                strokeWidth="2"
              />
              <line
                ref={pathRef}
                x1="1"
                y1="0"
                x2="1"
                y2="1000"
                stroke="#FF4500"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
            </svg>

            <ol className="divide-y divide-[#0A0A0C]/12 border-t border-b border-[#0A0A0C]/12">
              {content.processSection.steps.map((step, idx) => (
                <li key={step.step} className="relative py-7 sm:py-8">
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] sm:-left-[37px] top-9 w-3 h-3 rounded-full bg-[#F4F3EE] border-2 border-[#FF4500]"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#EAE8E1] border border-[#0A0A0C]/10 flex items-center justify-center shrink-0 mt-0.5">
                        {renderStepIcon(idx)}
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tech text-xs font-bold text-[#C83400]">
                            {step.step}
                          </span>
                          <h4 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A0A0C]">
                            {step.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                          {step.description}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#52525B] leading-relaxed">
                          {step.details}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[#EAE8E1] text-[#0A0A0C] shrink-0 self-start">
                      {step.duration}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
