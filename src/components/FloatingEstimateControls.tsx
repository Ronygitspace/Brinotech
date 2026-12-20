import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calculator, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppUrl } from '../types';
import { ActionButton } from './ui/ActionButton';

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.75 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44Zm-8.46 18.33h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.9-9.89 9.9Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.48.71.31 1.26.49 1.69.63.71.22 1.35.19 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

type ActiveFloatingButton = 'estimate' | 'whatsapp';

export function FloatingEstimateControls() {
  const { currentPath, estimateOpen, openEstimateModal, navigate, siteSettings, whatsappDraft } = useSite();
  const [dwellOpen, setDwellOpen] = useState(false);
  const [activeFloating, setActiveFloating] = useState<ActiveFloatingButton>('estimate');

  const hiddenRoute = currentPath === '/admin';
  const whatsappHref = buildWhatsAppUrl(siteSettings.phone, whatsappDraft || undefined);

  // Alternate cleanly between Estimate and WhatsApp as the user scrolls through the page
  useEffect(() => {
    if (hiddenRoute) return;

    const updateActiveByScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = y / maxScroll;

      // Scroll bands: Top (0-24%) -> Estimate, Mid-Upper (24-54%) -> WhatsApp, Mid-Lower (54-80%) -> Estimate, Bottom (80%+) -> WhatsApp
      const next: ActiveFloatingButton =
        (ratio >= 0.24 && ratio < 0.54) || ratio >= 0.8 ? 'whatsapp' : 'estimate';
      setActiveFloating((prev) => (prev === next ? prev : next));
    };

    updateActiveByScroll();
    window.addEventListener('scroll', updateActiveByScroll, { passive: true });
    window.addEventListener('resize', updateActiveByScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveByScroll);
      window.removeEventListener('resize', updateActiveByScroll);
    };
  }, [hiddenRoute, currentPath]);

  useEffect(() => {
    if (hiddenRoute) return;
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem('brino_dwell_dismissed') === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    let minDwell = false;
    let shown = false;

    const maybeShow = () => {
      if (shown || estimateOpen) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = (window.scrollY || window.pageYOffset || 0) / maxScroll;
      if ((minDwell && ratio >= 0.22) || ratio >= 0.35) {
        shown = true;
        setDwellOpen(true);
      }
    };

    const timer = window.setTimeout(() => {
      minDwell = true;
      maybeShow();
    }, 3500);

    window.addEventListener('scroll', maybeShow, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', maybeShow);
    };
  }, [hiddenRoute, estimateOpen]);

  if (hiddenRoute) return null;

  const dismissDwell = () => {
    setDwellOpen(false);
    try {
      window.sessionStorage.setItem('brino_dwell_dismissed', '1');
    } catch {
      // ignore storage failure
    }
  };

  return (
    <>
      {!dwellOpen && (
        <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40">
          <AnimatePresence mode="wait" initial={false}>
            {activeFloating === 'whatsapp' ? (
              <motion.a
                key="floating-whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Message Brinotech directly on WhatsApp"
                className="inline-flex h-11 w-[136px] sm:w-[176px] items-center justify-center gap-2 px-3.5 sm:px-4 rounded-xl bg-[#0f172a] text-white border border-[#fbac3b]/45 shadow-[0_14px_32px_rgba(15,23,42,0.28)] hover:bg-[#fbac3b] hover:text-[#0f172a] font-[var(--font-display)] text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-current shrink-0" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">WhatsApp Chat</span>
              </motion.a>
            ) : (
              <motion.button
                key="floating-estimate"
                type="button"
                onClick={() => openEstimateModal('Web Engineering')}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex h-11 w-[136px] sm:w-[176px] items-center justify-center gap-2 px-3.5 sm:px-4 rounded-xl bg-[#0f172a] text-white border border-[#fbac3b]/45 shadow-[0_14px_32px_rgba(15,23,42,0.28)] hover:bg-[#fbac3b] hover:text-[#0f172a] font-[var(--font-display)] text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                aria-label="Open Project Scope and Estimate Calculator"
              >
                <Calculator className="w-4 h-4 text-current shrink-0" aria-hidden="true" />
                <span className="sm:hidden">Estimate</span>
                <span className="hidden sm:inline">Scope &amp; Estimate</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {dwellOpen && !estimateOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            role="region"
            aria-label="Complimentary architecture review"
            className="fixed right-4 left-4 sm:left-auto sm:right-6 bottom-4 sm:bottom-6 z-40 sm:w-[340px] bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-[0_24px_50px_rgba(15,23,42,0.22)]"
          >
            <button
              type="button"
              onClick={dismissDwell}
              aria-label="Dismiss consultation offer"
              className="absolute top-3 right-3 w-9 h-9 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-900 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] text-[#d97706] mb-1">
              Free Discovery Offer
            </span>
            <h5 className="text-base font-bold text-slate-900 leading-snug pr-8 mb-1.5">
              Need a technical estimate before committing?
            </h5>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Claim a free 5-day system blueprint &amp; milestone cost breakdown from our senior architects.
            </p>
            <div className="flex items-center gap-3">
              <ActionButton
                variant="primary"
                size="sm"
                onClick={() => {
                  dismissDwell();
                  openEstimateModal('Free 5-Day Technical Blueprint');
                }}
              >
                Calculate Scope
              </ActionButton>
              <a
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  dismissDwell();
                  navigate('/portfolio');
                }}
                className="text-xs font-bold text-slate-900 hover:text-[#d97706] transition-colors px-2 py-2"
              >
                View Work
              </a>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
