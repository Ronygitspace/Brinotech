import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calculator, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from './ui/ActionButton';

export function FloatingEstimateControls() {
  const { currentPath, estimateOpen, openEstimateModal, navigate } = useSite();
  const [dwellOpen, setDwellOpen] = useState(false);

  const hiddenRoute = currentPath === '/admin';

  useEffect(() => {
    if (hiddenRoute) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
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
      if (shown || estimateOpen || !minDwell) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = (window.scrollY || window.pageYOffset || 0) / maxScroll;
      if (ratio >= 0.3) {
        shown = true;
        setDwellOpen(true);
      }
    };

    const timer = window.setTimeout(() => {
      minDwell = true;
      maybeShow();
    }, 12000);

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
        <motion.button
          type="button"
          onClick={() => openEstimateModal('Web Engineering')}
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className="inline-flex fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[#0f172a] text-white border border-[#fbac3b]/45 shadow-[0_14px_32px_rgba(15,23,42,0.28)] hover:bg-[#fbac3b] hover:text-[#0f172a] font-[var(--font-display)] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          aria-label="Open Project Scope and Estimate Calculator"
        >
          <Calculator className="w-4 h-4 text-current shrink-0" aria-hidden="true" />
          <span className="sm:hidden">Estimate</span>
          <span className="hidden sm:inline">Scope &amp; Estimate</span>
        </motion.button>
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
