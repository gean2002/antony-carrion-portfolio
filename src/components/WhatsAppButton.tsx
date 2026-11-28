import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { playTechBlip } from '../utils/audio';
import { IconWhatsApp } from './Icons';

export const WhatsAppButton: React.FC = () => {
  const { content } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [hiddenOnMobileForm, setHiddenOnMobileForm] = useState(false);

  // Hide floating WhatsApp button on mobile when the quote form card is in view
  useEffect(() => {
    const target = document.getElementById('contact-form-card');
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const isMobile = window.innerWidth < 1024;
        setHiddenOnMobileForm(isMobile && entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    const onResize = () => {
      if (window.innerWidth >= 1024) setHiddenOnMobileForm(false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex items-center select-none pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-200 ${
        hiddenOnMobileForm
          ? 'opacity-0 translate-y-4 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      <div
        className={`hidden sm:flex items-center mr-3 px-3.5 py-2 rounded-full bg-[#0A0A0C] border border-white/15 text-[#F4F3EE] text-xs font-medium shadow-xl transition-[opacity,transform] duration-200 pointer-events-none ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981] mr-2 shrink-0" />
        <span>{content.whatsapp.tooltip}</span>
      </div>

      <a
        href={content.contacts.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={content.whatsapp.aria}
        onClick={() => playTechBlip()}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="press-tactile relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0C] hover:bg-[#121216] border border-white/20 hover:border-[#10B981] text-[#F4F3EE] flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.45)] cursor-pointer"
      >
        <IconWhatsApp className="w-6 h-6 text-[#10B981]" />
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-[#10B981] border-2 border-[#0A0A0C]"
        />
      </a>
    </div>
  );
};
