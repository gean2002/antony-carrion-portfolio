import React, { createContext, useContext, useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import {
  Language,
  PortfolioLocaleData,
  getPortfolioContent,
} from '../content/portfolio-data';

export type { Language };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: PortfolioLocaleData;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const META_BY_LANG: Record<Language, { title: string; description: string }> = {
  it: {
    title: 'Antony Carrion — Web Designer & Vibe Coder | Torino',
    description:
      'Portfolio di Antony Carrion, Web Designer & Vibe Coder a Torino. Siti web su misura, landing page ed e-commerce veloci (< 0.8s) progettati per convertire.',
  },
  es: {
    title: 'Antony Carrion — Web Designer & Vibe Coder | Turín & Remoto',
    description:
      'Portfolio de Antony Carrion, Web Designer & Vibe Coder. Sitios web a medida, landing pages y tiendas online rápidas (< 0.8s) diseñadas para convertir.',
  },
};

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'it';
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'it' || param === 'es') return param;
    const saved = localStorage.getItem('app_lang');
    if (saved === 'it' || saved === 'es') return saved;
  } catch {
    /* ignore storage errors */
  }
  return 'it';
}

function syncDocumentMeta(lang: Language) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  const meta = META_BY_LANG[lang];
  document.title = meta.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', meta.description);
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    syncDocumentMeta(language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    if (lang === language) return;
    const activeEl = document.activeElement as HTMLElement | null;

    const applyUpdate = () => {
      flushSync(() => {
        setLanguageState(lang);
      });
      try {
        localStorage.setItem('app_lang', lang);
      } catch {
        /* ignore */
      }
      syncDocumentMeta(lang);
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (
      typeof window !== 'undefined' &&
      docWithVT.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const transition = docWithVT.startViewTransition(applyUpdate);
      transition.finished.finally(() => {
        activeEl?.focus?.({ preventScroll: true });
      });
    } else {
      applyUpdate();
      activeEl?.focus?.({ preventScroll: true });
    }
  };

  const content = getPortfolioContent(language);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
