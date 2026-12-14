import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLIENT_EXPERIENCE,
  COMPANY_INFO,
  EQUIPMENT_CATALOG,
  PRINCIPALS,
  type EquipmentItem,
  type PrincipalId,
} from '../data/companyProfile';
import { getEquipmentCopy, UI_COPY } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import type { ExperienceFilter } from './ExperienceSection';
import { LanguageSwitcher, type Language } from './LanguageSwitcher';
import { APPLE_EASE } from './MotionPrimitives';
import { ThemeSwitcher, type ThemeMode } from './ThemeSwitcher';

type MenuKey = 'about' | 'services' | 'equipment' | 'principals' | 'experience';

interface NavbarProps {
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onFilterByPrincipal: (principalId: PrincipalId | 'all') => void;
  onFilterBySearch: (query: string) => void;
  onFilterExperience: (filter: ExperienceFilter) => void;
  onSelectEquipment: (item: EquipmentItem) => void;
}

const FEATURED_EQUIPMENT_IDS = [
  'gt-petal',
  'gt-flip-flap',
  'klaw-erc',
  'klaw-dry-break',
  'titan-leak-clamp',
  'secc-hot-stab',
];

export function Navbar({
  theme,
  onThemeChange,
  language,
  onLanguageChange,
  onFilterByPrincipal,
  onFilterBySearch,
  onFilterExperience,
  onSelectEquipment,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const t = UI_COPY[language].nav;
  const servicesList = UI_COPY[language].services.items;
  const principalsCopy = UI_COPY[language].principals.items;

  const navItems: { key: MenuKey; label: string; href: string }[] = [
    { key: 'about', label: t.about, href: '#about' },
    { key: 'services', label: t.services, href: '#services' },
    { key: 'equipment', label: t.equipment, href: '#equipment' },
    { key: 'principals', label: t.principals, href: '#principals' },
    { key: 'experience', label: t.experience, href: '#experience' },
  ];

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (key: MenuKey) => {
    clearCloseTimer();
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const closeImmediately = () => {
    clearCloseTimer();
    setActiveMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeImmediately();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const featuredProducts = FEATURED_EQUIPMENT_IDS.map((id) =>
    EQUIPMENT_CATALOG.find((item) => item.id === id)
  ).filter((item): item is EquipmentItem => Boolean(item));

  const scrollToSection = (sectionId: string) => {
    closeImmediately();
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Apple-style dimmed blurred page scrim when mega-menu is open */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            key="nav-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: APPLE_EASE }}
            onClick={closeImmediately}
            className="hidden md:block fixed inset-x-0 top-16 bottom-0 z-30 bg-slate-950/20 dark:bg-slate-950/55 backdrop-blur-xs"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        onMouseLeave={scheduleClose}
        onMouseEnter={clearCloseTimer}
        className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-slate-50/92 dark:bg-[#090E17]/92 backdrop-blur-md"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
          {/* Brand Logo & Wordmark */}
          <a
            href="#top"
            onClick={closeImmediately}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 rounded-lg"
          >
            <BrandLogo size="sm" priority />
            <span className="font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#0F294D] dark:text-slate-100">
              {COMPANY_INFO.name}
            </span>
          </a>

          {/* Primary Navigation Links with Apple-style Hover Triggers */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-3.5 lg:gap-6 text-[13px] lg:text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((item) => {
              const isOpen = activeMenu === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => openMenu(item.key)}
                  onFocus={() => openMenu(item.key)}
                  onClick={closeImmediately}
                  aria-expanded={isOpen}
                  className={`relative whitespace-nowrap shrink-0 py-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 rounded ${
                    isOpen
                      ? 'text-[#0369A1] dark:text-sky-400'
                      : 'hover:text-[#0F294D] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isOpen && (
                    <motion.span
                      layoutId="nav-hover-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0369A1] dark:bg-sky-400"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Utility & Primary Action: Language Switcher + Interface Theme Switcher + Contact Sales */}
          <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <LanguageSwitcher language={language} onChange={onLanguageChange} />
            </div>

            <div className="hidden sm:block">
              <ThemeSwitcher theme={theme} onChange={onThemeChange} compactOnTablet />
            </div>

            <a
              href="#contact"
              onClick={closeImmediately}
              className="hidden sm:inline-flex items-center justify-center px-3.5 lg:px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F294D] text-white hover:bg-[#0369A1] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
            >
              {t.contactSales}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Apple-Style Full-Width Hover Mega-Menu Curtain */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key="mega-menu-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleClose}
              className="hidden md:block absolute inset-x-0 top-full z-40 border-b border-slate-200 dark:border-slate-800 bg-white/97 dark:bg-[#0D1526]/97 backdrop-blur-xl shadow-xl"
            >
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-9">
                <AnimatePresence mode="wait">
                  {activeMenu === 'about' && (
                    <motion.div
                      key="menu-about"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-12 gap-10"
                    >
                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.exploreTitle}
                        </p>
                        <ul className="space-y-2">
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToSection('about')}
                              className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.background}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToSection('about')}
                              className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.visionMission}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToSection('contact')}
                              className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.hq}
                            </button>
                          </li>
                        </ul>
                      </div>

                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.industriesTitle}
                        </p>
                        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                          {UI_COPY[language].hero.sectors.map((sector) => (
                            <li key={sector}>{sector}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.docsTitle}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {t.mega.docsSummary}
                        </p>
                        <a
                          href={COMPANY_INFO.profilePdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeImmediately}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] dark:text-sky-400 hover:underline pt-1"
                        >
                          <FileText className="w-4 h-4" aria-hidden="true" />
                          <span>{t.mega.profilePdf}</span>
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {activeMenu === 'services' && (
                    <motion.div
                      key="menu-services"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-12 gap-10"
                    >
                      <div className="col-span-5 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.coreCapTitle}
                        </p>
                        <ul className="space-y-2.5">
                          {servicesList.map((service) => (
                            <li key={service.number}>
                              <button
                                type="button"
                                onClick={() => scrollToSection('services')}
                                className="group flex items-baseline gap-2.5 text-left"
                              >
                                <span className="font-mono text-xs text-sky-700 dark:text-sky-400 tabular-nums">
                                  {service.number}
                                </span>
                                <span className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 group-hover:text-[#0369A1] dark:group-hover:text-sky-400 transition-colors">
                                  {service.title}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.opScopeTitle}
                        </p>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                          {t.mega.opScopes.map((scope) => (
                            <li key={scope}>{scope}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-3 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.engDeskTitle}
                        </p>
                        <ul className="space-y-2 text-sm font-medium">
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToSection('contact')}
                              className="text-[#0369A1] dark:text-sky-400 hover:underline text-left"
                            >
                              {t.mega.reqConsult}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => scrollToSection('contact')}
                              className="text-slate-700 dark:text-slate-200 hover:text-[#0369A1] dark:hover:text-sky-400 text-left"
                            >
                              {t.mega.schedRefurb}
                            </button>
                          </li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeMenu === 'equipment' && (
                    <motion.div
                      key="menu-equipment"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-12 gap-10"
                    >
                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.shopPrincipalTitle}
                        </p>
                        <ul className="space-y-2">
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterByPrincipal('all');
                                scrollToSection('equipment');
                              }}
                              className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.allEquipment}
                            </button>
                          </li>
                          {PRINCIPALS.map((principal) => (
                            <li key={principal.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  onFilterByPrincipal(principal.id);
                                  scrollToSection('equipment');
                                }}
                                className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                              >
                                {principal.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-5 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.openDossierTitle}
                        </p>
                        <ul className="space-y-2 text-sm">
                          {featuredProducts.map((product) => {
                            const localized = getEquipmentCopy(product, language);
                            return (
                              <li key={product.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    closeImmediately();
                                    onSelectEquipment(product);
                                  }}
                                  className="text-slate-700 dark:text-slate-200 hover:text-[#0369A1] dark:hover:text-sky-400 font-medium transition-colors text-left"
                                >
                                  {localized.name}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="col-span-3 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.byFluidTitle}
                        </p>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterBySearch('Crude');
                                scrollToSection('equipment');
                              }}
                              className="hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.fluidCrude}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterBySearch('LPG');
                                scrollToSection('equipment');
                              }}
                              className="hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.fluidLpg}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterBySearch('Subsea');
                                scrollToSection('equipment');
                              }}
                              className="hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.fluidSubsea}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterBySearch('Hot Stab');
                                scrollToSection('equipment');
                              }}
                              className="hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.fluidQcdc}
                            </button>
                          </li>
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeMenu === 'principals' && (
                    <motion.div
                      key="menu-principals"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-12 gap-10"
                    >
                      <div className="col-span-6 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.authOemsTitle}
                        </p>
                        <ul className="space-y-2.5">
                          {PRINCIPALS.map((principal) => (
                            <li key={principal.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  onFilterByPrincipal(principal.id);
                                  scrollToSection('equipment');
                                }}
                                className="text-left group"
                              >
                                <div className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 group-hover:text-[#0369A1] dark:group-hover:text-sky-400 transition-colors">
                                  {principal.name}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  {principalsCopy[principal.id].specialty}
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-6 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.officialSitesTitle}
                        </p>
                        <ul className="space-y-2.5 text-sm">
                          {PRINCIPALS.map((principal) => (
                            <li key={principal.id}>
                              <a
                                href={principal.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeImmediately}
                                className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                              >
                                <span>
                                  {principal.name} {t.mega.officialSiteSuffix}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {activeMenu === 'experience' && (
                    <motion.div
                      key="menu-experience"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: APPLE_EASE }}
                      className="grid grid-cols-12 gap-10"
                    >
                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.expScopeTitle}
                        </p>
                        <ul className="space-y-2">
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterExperience('all');
                                scrollToSection('experience');
                              }}
                              className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.expViewAll}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterExperience('pertamina');
                                scrollToSection('experience');
                              }}
                              className="font-display text-base font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.expPertamina}
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onFilterExperience('upstream-petrochem');
                                scrollToSection('experience');
                              }}
                              className="font-display text-base font-semibold text-[#0F294D] dark:text-slate-100 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                            >
                              {t.mega.expUpstream}
                            </button>
                          </li>
                        </ul>
                      </div>

                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.industriesTitle}
                        </p>
                        <ul className="space-y-2 text-sm">
                          {CLIENT_EXPERIENCE.slice(0, 6).map((client) => (
                            <li key={client.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  onFilterExperience(client.group);
                                  scrollToSection('experience');
                                }}
                                className="text-slate-700 dark:text-slate-200 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors text-left"
                              >
                                <span className="truncate">{client.customer}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-4 space-y-3">
                        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                          {t.mega.expSpanTitle}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {t.mega.expSpanBody}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-4 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800 sm:hidden">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.languageLabel}
                </span>
                <LanguageSwitcher language={language} onChange={onLanguageChange} />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.themeLabel}
                </span>
                <ThemeSwitcher theme={theme} onChange={onThemeChange} />
              </div>
            </div>

            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeImmediately}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeImmediately}
              className="block text-center mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0F294D] text-white dark:bg-sky-500 dark:text-slate-950"
            >
              {t.contactSales}
            </a>
          </div>
        )}
      </header>
    </>
  );
}
