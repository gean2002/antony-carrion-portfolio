import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../content/portfolio-data';
import { playSubtleClick } from '../utils/audio';
import { IconMenu, IconX, IconArrowUpRight } from './Icons';

interface NavbarProps {
  onQuoteClick: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onQuoteClick, onNavigateSection }) => {
  const { language, setLanguage, content } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'about', label: content.nav.about },
    { id: 'services', label: content.nav.services },
    { id: 'projects', label: content.nav.projects },
    { id: 'process', label: content.nav.process },
    { id: 'faq', label: content.nav.faq },
    { id: 'contacts', label: content.nav.contact },
  ];

  useEffect(() => {
    const ids = ['hero', ...navLinks.map((l) => l.id)];
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 120) {
        setActiveSection('hero');
        return;
      }
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    playSubtleClick();
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] pt-[env(safe-area-inset-top)] ${
        scrolled || mobileMenuOpen
          ? 'bg-[rgba(10,10,12,0.72)] backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div
        className={`max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled ? 'translate-y-[-1px] lg:scale-[0.985]' : 'translate-y-0 lg:scale-100'
        }`}
      >
        {/* Left: Monolith Brand Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          aria-label={content.nav.homeAria}
          className="press-tactile inline-flex items-center min-h-[44px] pr-2 text-left cursor-pointer shrink-0"
        >
          <img
            src={ASSETS.logo.src}
            width={ASSETS.logo.width}
            height={ASSETS.logo.height}
            alt="Antony Carrion — Web Designer"
            loading="eager"
            decoding="async"
            className="h-7 sm:h-9 w-auto object-contain select-none"
          />
        </button>

        {/* Center: Essential Navigation */}
        <nav
          aria-label="Navigazione principale"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-2 px-1 min-h-[40px] text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#F4F3EE]'
                    : 'text-[#A1A1AA] hover:text-[#F4F3EE]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1 right-1 h-[1.5px] bg-[#FF4500]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Sliding Language Switch (IT/ES) + Single Quote CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="relative inline-grid grid-cols-2 items-center p-1 rounded-full bg-white/[0.06] border border-white/10"
          >
            <span
              aria-hidden="true"
              style={{
                transform:
                  language === 'es'
                    ? 'translate3d(100%, 0, 0)'
                    : 'translate3d(0%, 0, 0)',
              }}
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#F4F3EE] transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            {(['it', 'es'] as const).map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    playSubtleClick();
                    setLanguage(lang);
                  }}
                  className={`relative z-10 px-2.5 py-1 min-h-[32px] min-w-[38px] rounded-full font-mono-tech text-xs font-medium uppercase cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'text-[#0A0A0C]'
                      : 'text-[#A1A1AA] hover:text-[#F4F3EE]'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              playSubtleClick();
              setMobileMenuOpen(false);
              onQuoteClick();
            }}
            className="press-tactile hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-body font-semibold text-xs sm:text-sm cursor-pointer"
          >
            <span>{content.nav.quoteBtn}</span>
            <IconArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => {
              playSubtleClick();
              setMobileMenuOpen((v) => !v);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={content.nav.menuAria}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.06] border border-white/10 text-[#F4F3EE] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <IconX className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <IconMenu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0C] border-b border-white/10 px-4 pb-6 pt-2">
          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-white/10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="flex items-center justify-between py-3.5 min-h-[48px] text-left font-display text-lg font-medium text-[#F4F3EE] cursor-pointer"
              >
                <span>{link.label}</span>
                <IconArrowUpRight className="w-4 h-4 text-[#FF4500]" />
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              playSubtleClick();
              setMobileMenuOpen(false);
              onQuoteClick();
            }}
            className="press-tactile mt-4 w-full min-h-[48px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] font-body font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{content.hero.primaryCta}</span>
            <IconArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </header>
  );
};
