import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from './ui/ActionButton';
import { PWAInstallButton } from './PWAInstallButton';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Header() {
  const { currentPath, navigate, openEstimateModal } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled((window.scrollY || window.pageYOffset || 0) > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (linkPath: string) => {
    if (linkPath === '/') return currentPath === '/';
    if (linkPath === '/portfolio') {
      return currentPath === '/portfolio' || currentPath.startsWith('/projects/');
    }
    return currentPath === linkPath;
  };

  const solidHeader = scrolled || currentPath === '/admin' || currentPath.startsWith('/projects/');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#0b1120]/94 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(2,6,23,0.55)] py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-[#0b1120]/80 to-transparent py-3 sm:py-4 lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-Element Brand Wordmark / Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-[#fbac3b]"
          aria-label="Brinotech Home"
        >
          <img
            src="/static/images/logo.png"
            alt="Brinotech"
            className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
                className={`relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 font-[var(--font-display)] ${
                  active ? 'text-[#fbac3b]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#fbac3b]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Tablet/Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:block">
            <ActionButton
              variant="primary"
              size="sm"
              showArrow
              onClick={() => openEstimateModal('Web Engineering')}
            >
              Get an Estimate
            </ActionButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-y-auto max-h-[calc(100dvh-68px)] bg-[#0b1120]/98 backdrop-blur-xl border-t border-white/10 mt-2.5"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className={`min-h-[44px] flex items-center px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors font-[var(--font-display)] ${
                      active
                        ? 'bg-white/10 text-[#fbac3b]'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/careers"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/careers');
                }}
                className={`min-h-[44px] flex items-center px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors font-[var(--font-display)] ${
                  currentPath === '/careers'
                    ? 'bg-white/10 text-[#fbac3b]'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                Careers
              </a>
              <div className="sm:hidden pt-3 mt-1.5 border-t border-white/10 flex flex-col gap-2">
                <ActionButton
                  variant="primary"
                  size="md"
                  showArrow
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openEstimateModal('Web Engineering');
                  }}
                >
                  Get an Estimate
                </ActionButton>
                <PWAInstallButton variant="dark" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
