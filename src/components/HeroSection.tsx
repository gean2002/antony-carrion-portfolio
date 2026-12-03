import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../content/portfolio-data';
import { playSubtleClick } from '../utils/audio';
import { IconArrowRight, IconArrowDown } from './Icons';

interface HeroSectionProps {
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onPrimaryCta,
  onSecondaryCta,
}) => {
  const { content } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const exitFadeRef = useRef<HTMLDivElement>(null);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Ensure muted autoplay reliability on mounted <video>
  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});
  }, [reducedMotion]);

  // GPU-only scroll-linked exit: slower background parallax (+16%, scale 1.06), cinema fade-to-black scrim (0 -> 0.85), faster foreground lift (-36px, 1 -> 0)
  useEffect(() => {
    if (reducedMotion) {
      if (bgParallaxRef.current) bgParallaxRef.current.style.transform = '';
      if (exitFadeRef.current) exitFadeRef.current.style.opacity = '0';
      if (contentParallaxRef.current) {
        contentParallaxRef.current.style.transform = '';
        contentParallaxRef.current.style.opacity = '';
      }
      return;
    }

    let rafId: number | null = null;
    const updateScroll = () => {
      rafId = null;
      const sec = sectionRef.current;
      const bg = bgParallaxRef.current;
      const scrim = exitFadeRef.current;
      const fg = contentParallaxRef.current;
      if (!sec || !bg || !fg) return;

      const heroHeight = Math.max(1, sec.offsetHeight || window.innerHeight);
      const scrollY = Math.max(0, window.scrollY);
      const progress = Math.min(1, scrollY / heroHeight);

      const bgTranslatePct = progress * 16;
      const bgScale = 1 + progress * 0.06;
      bg.style.transform = `translate3d(0, ${bgTranslatePct.toFixed(2)}%, 0) scale(${bgScale.toFixed(4)})`;

      if (scrim) {
        scrim.style.opacity = (progress * 0.85).toFixed(3);
      }

      const fgTranslateY = -progress * 36;
      const fgOpacity = Math.max(0, 1 - progress * 1.15);
      fg.style.transform = `translate3d(0, ${fgTranslateY.toFixed(1)}px, 0)`;
      fg.style.opacity = fgOpacity.toFixed(3);
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Subtle magnetic pull on primary CTA (desktop fine pointers only, direct DOM transform for 60fps)
  const handlePrimaryPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const btn = primaryBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(1.02)`;
  };

  const handlePrimaryPointerLeave = () => {
    const btn = primaryBtnRef.current;
    if (btn) btn.style.transform = '';
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#0A0A0C] text-[#F4F3EE] pt-[64px] sm:pt-24 lg:pt-28 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Opening 1px Cinema Horizon Sweep (#FF4500) */}
      <div
        aria-hidden="true"
        className="hero-opening-beam pointer-events-none absolute top-[72px] sm:top-[76px] inset-x-0 h-px z-20"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,69,0,0) 0%, #FF4500 22%, #FF632B 50%, #FF4500 78%, rgba(255,69,0,0) 100%)',
        }}
      />
      {/* 1. FULL-BLEED CINEMATIC BACKGROUND (VIDEO + INSTANT POSTER / REDUCED-MOTION STATIC FALLBACK) */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="w-full h-[64%] sm:h-[72%] lg:h-full lg:translate-x-[15%]">
          {reducedMotion ? (
            <img
              src={ASSETS.heroPortrait.src}
              width={ASSETS.heroPortrait.width}
              height={ASSETS.heroPortrait.height}
              alt="Antony Carrion — Web Designer & Vibe Coder"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-[center_20%] lg:object-[72%_24%]"
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={ASSETS.heroPortrait.src}
              width={1920}
              height={1080}
              className="hero-opening-zoom w-full h-full object-cover object-[center_20%] lg:object-[72%_24%]"
            >
              <source src="/video/hero-bg.webm" type="video/webm" />
              <source src="/video/hero-bg-opt.mp4" type="video/mp4" />
            </video>
          )}
        </div>

        {/* Multi-Layer Vignetting for seamless #0A0A0C fusion & WCAG AA legibility */}
        {/* Desktop left-to-right vignette: solid #0A0A0C 0%-28%, smooth fade to 62%, transparent over Antony */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0A0A0C 0%, #0A0A0C 28%, rgba(10,10,12,0.78) 46%, rgba(10,10,12,0.22) 62%, rgba(10,10,12,0) 78%)',
          }}
        />

        {/* Mobile bottom-heavy readable scrim keeping Antony's face & sunglasses unobstructed in upper half */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,12,0.72) 0%, rgba(10,10,12,0.08) 20%, rgba(10,10,12,0.22) 38%, rgba(10,10,12,0.88) 54%, #0A0A0C 66%)',
          }}
        />

        {/* Top subtle vignette for floating header legibility */}
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,12,0.55) 0%, rgba(10,10,12,0) 100%)',
          }}
        />

        {/* Bottom 25% vertical vignette dissolving seamlessly into <VibeMonolithScrubber /> */}
        <div
          className="absolute inset-x-0 bottom-0 h-[28%]"
          style={{
            background:
              'linear-gradient(0deg, #0A0A0C 0%, rgba(10,10,12,0.78) 45%, rgba(10,10,12,0) 100%)',
          }}
        />
      </div>

      {/* Scroll-linked Cinema Fade-to-Black Overlay (opacity 0 -> 0.85 into Monolith) */}
      <div
        ref={exitFadeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A0A0C] z-[1]"
        style={{ opacity: 0 }}
      />

      {/* 2. SUBTLE ANALOG FILM GRAIN OVERLAY (SVG fractalNoise, opacity 0.04, mix-blend-overlay) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04] mix-blend-overlay z-[1]"
      >
        <filter id="hero-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-film-grain)" />
      </svg>

      {/* 3. FOREGROUND FILM TITLE TYPOGRAPHY & CINEMATIC CONTROLS */}
      <div
        ref={contentParallaxRef}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex-1 flex flex-col justify-between"
      >
        {/* Top Margin Row: Live Availability Pill (Left) + Viewfinder Coordinates (Desktop Right) */}
        <div className="flex items-center justify-between gap-4">
          <div
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="hero-fade-up inline-flex max-w-full items-center gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/12 bg-[#0A0A0C]/65 backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] shrink-0"
            />
            <span className="font-mono-tech text-[9.5px] sm:text-xs tracking-[0.03em] sm:tracking-[0.08em] text-[#F4F3EE] uppercase whitespace-nowrap truncate">
              {content.hero.pill}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden lg:inline-block font-mono-tech text-xs tracking-[0.2em] text-[#F4F3EE] opacity-50 uppercase select-none"
          >
            45°04&apos;N 07°41&apos;E · TORINO
          </span>
        </div>

        {/* Main Poster Title Composition (Bottom-anchored on mobile below sunglasses/portrait, vertically balanced on desktop) */}
        <div className="mt-auto pt-[clamp(4.5rem,17svh,10rem)] sm:pt-36 lg:pt-12 lg:my-auto max-w-3xl">
          <h1
            style={{
              fontSize: 'clamp(2.85rem, 10.8vw, 7.2rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
            }}
            className="font-display font-bold uppercase text-[#F4F3EE] break-words"
          >
            <span className="block overflow-hidden pb-1">
              <span
                style={{ '--reveal-delay': '195ms' } as React.CSSProperties}
                className="hero-mask-line block"
              >
                {content.firstName}
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                style={{ '--reveal-delay': '270ms' } as React.CSSProperties}
                className="hero-mask-line block"
              >
                {content.lastName}
              </span>
            </span>
          </h1>

          {/* Editorial Subtitle: Space Grotesk + Instrument Serif Italic #FF4500 */}
          <p className="mt-2.5 sm:mt-5 font-display font-medium text-lg sm:text-2xl lg:text-[2rem] tracking-[-0.02em] text-[#F4F3EE] overflow-hidden">
            <span
              style={{ '--reveal-delay': '350ms' } as React.CSSProperties}
              className="hero-mask-line flex flex-wrap items-baseline gap-x-2"
            >
              <span>{content.hero.roleLead}</span>{' '}
              <span className="font-editorial italic font-normal text-[1.28em] text-[#FF4500]">
                {content.hero.roleItalic}
              </span>
            </span>
          </p>

          {/* Short Crisp Copy (max 44ch) + Dual CTAs */}
          <div
            style={{ '--reveal-delay': '440ms' } as React.CSSProperties}
            className="hero-fade-up"
          >
            <p className="mt-2 sm:mt-3.5 text-[13px] sm:text-base text-[#F4F3EE]/75 max-w-[44ch] leading-[1.5] sm:leading-relaxed font-body">
              {content.hero.subtitle}
            </p>

            <div className="mt-4 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                ref={primaryBtnRef}
                type="button"
                onPointerMove={handlePrimaryPointerMove}
                onPointerLeave={handlePrimaryPointerLeave}
                onPointerDown={handlePrimaryPointerLeave}
                onClick={() => {
                  playSubtleClick();
                  onPrimaryCta();
                }}
                className="press-tactile group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-body font-semibold text-sm cursor-pointer"
              >
                <span className="cta-roll-track">
                  <span className="cta-roll-primary">{content.hero.primaryCta}</span>
                  <span aria-hidden="true" className="cta-roll-clone">
                    {content.hero.primaryCta}
                  </span>
                </span>
                <IconArrowRight
                  className="w-4 h-4 transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  playSubtleClick();
                  onSecondaryCta();
                }}
                className="press-tactile group inline-flex items-center gap-2 px-5 py-3 sm:py-3.5 min-h-[44px] sm:min-h-[48px] rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 hover:border-[#F4F3EE]/40 text-[#F4F3EE] font-body font-medium text-sm cursor-pointer"
              >
                <span>{content.hero.secondaryCta}</span>
                <IconArrowDown
                  className="w-4 h-4 text-[#FF4500] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[3px]"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Technical Hairline Strip (spaced clear of floating WhatsApp button) */}
        <div
          style={{ '--reveal-delay': '540ms' } as React.CSSProperties}
          className="hero-fade-up pt-3 sm:pt-6 mt-4 sm:mt-8 border-t border-white/12 flex items-center justify-between gap-2.5 text-[10.5px] sm:text-xs font-mono-tech text-[#8E8E93] pr-16 sm:pr-20 lg:pr-14"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-6 gap-y-1">
            {content.hero.trustMetrics.map((metric, idx) => (
              <div key={metric} className="inline-flex items-center gap-2.5 sm:gap-4">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                )}
                <span className="text-[#F4F3EE] whitespace-nowrap">{metric}</span>
              </div>
            ))}
          </div>
          <span className="inline-flex items-center gap-2.5 text-[#F4F3EE]/80 tracking-[0.12em] whitespace-nowrap shrink-0">
            <span>SCROLL</span>
            <span
              aria-hidden="true"
              className="scroll-indicator-line inline-block w-px h-4 bg-gradient-to-b from-transparent via-[#FF4500] to-[#F4F3EE]"
            />
          </span>
        </div>
      </div>
    </section>
  );
};
