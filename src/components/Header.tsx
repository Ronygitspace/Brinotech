import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ActionButton } from './ui/ActionButton';
import { prefetchRoute } from '../utils/routePrefetch';

type MenuKey = 'services' | 'portfolio' | 'about' | 'contact';

interface BulletLink {
  label: string;
  path?: string;
  action?: 'estimate';
  preset?: string;
}

const MENU_ITEMS: Array<{
  key: MenuKey;
  label: string;
  path: string;
  bullets: BulletLink[];
}> = [
  {
    key: 'services',
    label: 'Services',
    path: '/services',
    bullets: [
      { label: 'Custom Software', path: '/services/custom-software' },
      { label: 'Web Engineering', path: '/services/web-engineering' },
      { label: 'Mobile Apps', path: '/services/mobile-apps' },
      { label: 'AI Automation Workflows', path: '/services/ai-automation-workflows' },
      { label: 'AI Voice Agents', path: '/services/ai-voice-agents' },
      { label: 'Private LLM & RAG', path: '/services/private-llm-rag' },
      { label: 'AI Architecture Blueprint', path: '/services#services-ai-architecture' },
    ],
  },
  {
    key: 'portfolio',
    label: 'Portfolio',
    path: '/portfolio',
    bullets: [],
  },
  {
    key: 'about',
    label: 'About',
    path: '/about',
    bullets: [
      { label: 'Our Company', path: '/about' },
      { label: 'Tools & Technologies', path: '/about#about-tech-stack' },
      { label: 'Partner Reviews', path: '/about#about-testimonials' },
      { label: 'Careers', path: '/careers' },
    ],
  },
  {
    key: 'contact',
    label: 'Contact',
    path: '/contact',
    bullets: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'Scope Estimator', action: 'estimate', preset: 'Web Engineering' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    ],
  },
];

export function Header() {
  const { currentPath, projects, navigate, openEstimateModal } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey | null>(null);

  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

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
    setActiveMenu(null);
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openMenu = (key: MenuKey) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const handleSelectBullet = (item: BulletLink) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (item.action === 'estimate') {
      openEstimateModal(item.preset || 'Web Engineering');
      return;
    }
    if (item.path) navigate(item.path);
  };

  const isMenuActive = (key: MenuKey) => {
    if (key === 'services') return currentPath === '/services' || currentPath.startsWith('/services/');
    if (key === 'portfolio') return currentPath === '/portfolio' || currentPath.startsWith('/projects/');
    if (key === 'about') return currentPath === '/about' || currentPath === '/careers';
    if (key === 'contact') {
      return currentPath === '/contact' || currentPath === '/privacy' || currentPath === '/terms-and-conditions';
    }
    return false;
  };

  const getBullets = (key: MenuKey): BulletLink[] => {
    const base = MENU_ITEMS.find((m) => m.key === key)?.bullets || [];
    if (key !== 'portfolio') return base;
    return [
      ...base,
      ...projects.slice(0, 4).map((p) => ({
        label: p.name.split('—')[0].trim(),
        path: `/projects/${p.id}`,
      })),
    ];
  };

  const solidHeader =
    scrolled || currentPath === '/admin' || currentPath.startsWith('/projects/');

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#0b1120]/96 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(2,6,23,0.55)] py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-[#0b1120]/85 to-transparent py-3 sm:py-4 lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActiveMenu(null);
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

        {/* Desktop Nav with Compact Bullet-List Dropdowns */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2.5" aria-label="Primary navigation">
          <a
            href="/"
            onMouseEnter={() => setActiveMenu(null)}
            onClick={(e) => {
              e.preventDefault();
              setActiveMenu(null);
              navigate('/');
            }}
            className={`relative px-3 py-2 rounded-lg text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
              currentPath === '/' ? 'text-[#fbac3b]' : 'text-slate-200 hover:text-white'
            }`}
          >
            Home
            {currentPath === '/' && (
              <motion.span
                layoutId="header-active-underline"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#fbac3b]"
              />
            )}
          </a>

          {MENU_ITEMS.map((menu) => {
            const active = isMenuActive(menu.key);
            const isOpen = activeMenu === menu.key;
            const bullets = getBullets(menu.key);

            return (
              <div
                key={menu.key}
                className="relative"
                onMouseEnter={() => {
                  openMenu(menu.key);
                  prefetchRoute(menu.path);
                }}
                onMouseLeave={scheduleClose}
              >
                <a
                  href={menu.path}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onFocus={() => {
                    openMenu(menu.key);
                    prefetchRoute(menu.path);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveMenu(null);
                    navigate(menu.path);
                  }}
                  className={`relative inline-flex items-center px-3 py-2 rounded-lg text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isOpen || active ? 'text-[#fbac3b]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <span>{menu.label}</span>
                  {active && !isOpen && (
                    <motion.span
                      layoutId="header-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#fbac3b]"
                    />
                  )}
                </a>

                {/* Compact Polished Dropdown List Box */}
                <AnimatePresence>
                  {isOpen && bullets.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 5, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-full mt-2 min-w-[244px] rounded-2xl overflow-hidden bg-[#0c1425]/96 backdrop-blur-2xl border border-white/12 ring-1 ring-black/40 shadow-[0_24px_56px_-14px_rgba(2,6,23,0.8)]"
                    >
                      <div
                        className="h-[2px] w-full bg-gradient-to-r from-[#fbac3b] via-[#fbac3b]/55 to-transparent"
                        aria-hidden="true"
                      />
                      <ul
                        role="menu"
                        className="p-2 list-none m-0 space-y-0.5"
                      >
                        {bullets.map((item) => {
                          const itemActive = Boolean(
                            item.path &&
                              !item.path.includes('#') &&
                              currentPath === item.path
                          );
                          return (
                            <li key={`${menu.key}-${item.label}`} role="none">
                              <button
                                type="button"
                                role="menuitem"
                                onMouseEnter={() => prefetchRoute(item.path)}
                                onClick={() => handleSelectBullet(item)}
                                className={`w-full flex items-center px-3.5 py-2.5 rounded-xl text-left text-[13.5px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                                  itemActive
                                    ? 'bg-white/[0.08] text-[#fbac3b] font-semibold'
                                    : 'text-slate-200 hover:text-white hover:bg-white/[0.07] hover:pl-4'
                                }`}
                              >
                                <span className="truncate">{item.label}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:block">
            <ActionButton
              variant="primary"
              size="sm"
              showArrow
              onClick={() => {
                setActiveMenu(null);
                openEstimateModal('Web Engineering');
              }}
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

      {/* Mobile & Tablet Compact Bullet Accordion */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-y-auto max-h-[calc(100dvh-68px)] bg-[#0b1120]/98 backdrop-blur-xl border-t border-white/10 mt-2.5"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-0.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className={`min-h-[44px] flex items-center px-3 py-2 rounded-lg text-[15px] font-semibold transition-colors ${
                  currentPath === '/' ? 'text-[#fbac3b] bg-white/5' : 'text-slate-200 hover:text-white'
                }`}
              >
                Home
              </a>

              {MENU_ITEMS.map((menu) => {
                const expanded = mobileExpanded === menu.key;
                const active = isMenuActive(menu.key);
                const bullets = getBullets(menu.key);

                return (
                  <div key={menu.key}>
                    <a
                      href={menu.path}
                      aria-expanded={expanded}
                      onClick={(e) => {
                        e.preventDefault();
                        prefetchRoute(menu.path);
                        if (expanded || bullets.length === 0) {
                          setMobileOpen(false);
                          navigate(menu.path);
                        } else {
                          setMobileExpanded(menu.key);
                        }
                      }}
                      className={`w-full min-h-[44px] flex items-center px-3 py-2 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer text-left ${
                        active || expanded ? 'text-[#fbac3b]' : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <span>{menu.label}</span>
                    </a>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.16 }}
                          className="overflow-hidden mx-2 mb-2 rounded-xl bg-white/[0.04] border border-white/10 p-1.5 list-none space-y-0.5"
                        >
                          {bullets.map((item) => {
                            const itemActive = Boolean(
                              item.path &&
                                !item.path.includes('#') &&
                                currentPath === item.path
                            );
                            return (
                              <li key={`${menu.key}-${item.label}`}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectBullet(item)}
                                  className={`w-full flex items-center px-3.5 py-2.5 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                                    itemActive
                                      ? 'bg-white/[0.08] text-[#fbac3b] font-semibold'
                                      : 'font-medium text-slate-200 hover:text-white hover:bg-white/[0.07]'
                                  }`}
                                >
                                  <span className="truncate">{item.label}</span>
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="sm:hidden pt-3 mt-2 border-t border-white/10">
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
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
