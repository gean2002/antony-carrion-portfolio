import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ConsentState, getStoredConsent, saveConsent } from '../utils/consent';
import { IconCookie, IconX } from './Icons';

interface CookieBannerProps {
  forceOpen: boolean;
  onForceOpenHandled: () => void;
  onConsentChange: (consent: ConsentState) => void;
  onOpenPolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  forceOpen,
  onForceOpenHandled,
  onConsentChange,
  onOpenPolicy,
}) => {
  const { content } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) {
      onConsentChange(stored);
      setAnalytics(stored.analytics);
    } else {
      setVisible(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (forceOpen) {
      const stored = getStoredConsent();
      setAnalytics(stored?.analytics ?? false);
      setShowDetails(true);
      setVisible(true);
      onForceOpenHandled();
    }
  }, [forceOpen, onForceOpenHandled]);

  const decide = (analyticsChoice: boolean) => {
    const state = saveConsent(analyticsChoice);
    onConsentChange(state);
    setVisible(false);
    setShowDetails(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pointer-events-none"
      role="dialog"
      aria-live="polite"
      aria-label={content.cookie.title}
    >
      <div className="pointer-events-auto mx-auto max-w-2xl bg-[#0A0A0C]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-5 sm:p-6 text-[#F4F3EE]">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FF632B]">
            <IconCookie className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display font-bold text-base text-[#F4F3EE]">
              {content.cookie.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              {content.cookie.text}{' '}
              <button
                type="button"
                onClick={onOpenPolicy}
                className="text-[#FF632B] hover:text-[#F4F3EE] underline underline-offset-2 cursor-pointer"
              >
                {content.cookie.readPolicy}
              </button>
            </p>
          </div>
          {showDetails && (
            <button
              type="button"
              onClick={() => setShowDetails(false)}
              aria-label={content.cookie.close}
              className="p-2 text-[#8E8E93] hover:text-[#F4F3EE] cursor-pointer"
            >
              <IconX className="w-4 h-4" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {showDetails && (
          <div className="mt-4 space-y-2.5">
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display font-bold text-xs uppercase tracking-wider text-[#F4F3EE]">
                  {content.cookie.necessary}
                </span>
                <span className="font-mono-tech text-[11px] text-[#10B981]">
                  {content.cookie.alwaysActive}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                {content.cookie.necessaryDesc}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="consent-analytics"
                  className="font-display font-bold text-xs uppercase tracking-wider text-[#F4F3EE] cursor-pointer"
                >
                  {content.cookie.analytics}
                </label>
                <button
                  id="consent-analytics"
                  type="button"
                  role="switch"
                  aria-checked={analytics}
                  onClick={() => setAnalytics((v) => !v)}
                  className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                    analytics ? 'bg-[#FF4500]' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-[#F4F3EE] transition-transform duration-150 ${
                      analytics ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA] leading-relaxed">
                {content.cookie.analyticsDesc}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {showDetails ? (
            <button
              type="button"
              onClick={() => decide(analytics)}
              className="press-tactile px-4 py-2.5 min-h-[44px] rounded-full border border-white/20 hover:border-white/40 text-xs font-semibold text-[#F4F3EE] cursor-pointer"
            >
              {content.cookie.save}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowDetails(true)}
              className="press-tactile px-4 py-2.5 min-h-[44px] rounded-full border border-white/20 hover:border-white/40 text-xs font-semibold text-[#F4F3EE] cursor-pointer"
            >
              {content.cookie.customize}
            </button>
          )}
          <button
            type="button"
            onClick={() => decide(false)}
            className="press-tactile px-4 py-2.5 min-h-[44px] rounded-full bg-[#F4F3EE] hover:bg-white text-[#0A0A0C] text-xs font-semibold cursor-pointer"
          >
            {content.cookie.rejectAll}
          </button>
          <button
            type="button"
            onClick={() => decide(true)}
            className="press-tactile px-4 py-2.5 min-h-[44px] rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-[#0A0A0C] text-xs font-semibold cursor-pointer"
          >
            {content.cookie.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
};
