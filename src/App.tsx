/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VibeMonolithScrubber } from './components/VibeMonolithScrubber';
import { AboutAndServices } from './components/AboutAndServices';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { TechAndCtaSection } from './components/TechAndCtaSection';
import { FaqSection } from './components/FaqSection';
import { ContactsSection } from './components/ContactsSection';
import { AboutModal } from './components/AboutModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { LegalModal, LegalTab } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProjectItem, ServiceItem } from './content/portfolio-data';
import { ConsentState, getStoredConsent } from './utils/consent';

export default function App() {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [forceCookiePrefs, setForceCookiePrefs] = useState(false);
  const [consent, setConsent] = useState<ConsentState | null>(() => getStoredConsent());
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(undefined);
  const [preselectedNote, setPreselectedNote] = useState<string | undefined>(undefined);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  // Global top progress hairline (compositor scaleX only, zero React re-renders)
  useEffect(() => {
    let rafId: number | null = null;
    const updateProgress = () => {
      rafId = null;
      const el = scrollLineRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 72;
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerHeight
      );
      window.scrollTo({ top, behavior });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    const map: Record<ServiceItem['id'], string> = {
      'web-dev': 'website',
      markup: 'website',
      ecommerce: 'ecommerce',
      support: 'seo',
    };
    setPreselectedInterest(map[service.id] || 'website');
    scrollToSection('contacts');
  };

  const handleRequestSimilarProject = (project: ProjectItem) => {
    if (project.filterGroup === 'food') {
      setPreselectedInterest('ecommerce');
    } else {
      setPreselectedInterest('website');
    }
    setPreselectedNote(`Progetto simile a ${project.title} (${project.category})`);
    scrollToSection('contacts');
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-[#F4F3EE] font-body">
      {/* Top Signal Orange Scroll Hairline */}
      <div ref={scrollLineRef} aria-hidden="true" className="scroll-hairline" />

      {/* ACT 1: Minimal Floating Header */}
      <Navbar
        onQuoteClick={() => scrollToSection('contacts')}
        onNavigateSection={scrollToSection}
      />

      <main>
        {/* ACT 1: Monumental Hero (Dark #0A0A0C) */}
        <HeroSection
          onPrimaryCta={() => scrollToSection('contacts')}
          onSecondaryCta={() => scrollToSection('projects')}
        />

        {/* ACT 2: Apple-Style Frame Sequence Scrubber (Dark #0A0A0C, 240vh) */}
        <VibeMonolithScrubber />

        {/* ACT 3: Polarity Inversion to Light (#F4F3EE) — About + Interactive Services */}
        <AboutAndServices
          onOpenAboutModal={() => setIsAboutModalOpen(true)}
          onSelectService={handleSelectService}
        />

        {/* ACT 4: Portfolio Gallery Stage (Dark #0A0A0C) — 3 Sticky Cards + 7-Project Archive */}
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

        {/* ACT 5: Process Timeline (01-05) + Tech Stack + Volcanic CTA (Light #F4F3EE) */}
        <ProcessSection />
        <TechAndCtaSection onOpenContact={() => scrollToSection('contacts')} />

        {/* ACT 6: Editorial FAQ + High-Conversion Quote Form (Light #F4F3EE) + Dark Footer */}
        <FaqSection />
        <ContactsSection
          preselectedInterest={preselectedInterest}
          preselectedNote={preselectedNote}
          onOpenLegal={(tab) => setLegalTab(tab)}
          onOpenCookiePreferences={() => setForceCookiePrefs(true)}
        />
      </main>

      {/* Modals */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilarProject}
      />

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        onDiscussProject={() => scrollToSection('contacts')}
      />

      <LegalModal
        tab={legalTab}
        onChangeTab={setLegalTab}
        onClose={() => setLegalTab(null)}
      />

      {/* Privacy-First Cookie Banner */}
      <CookieBanner
        forceOpen={forceCookiePrefs}
        onForceOpenHandled={() => setForceCookiePrefs(false)}
        onConsentChange={setConsent}
        onOpenPolicy={() => setLegalTab('cookies')}
      />

      {/* Discreet Floating WhatsApp Button (Auto-hides over mobile form) */}
      <WhatsAppButton />

      {/* Vercel Web Analytics — mounted ONLY after explicit analytics consent */}
      {consent?.analytics && <Analytics />}
    </div>
  );
}
