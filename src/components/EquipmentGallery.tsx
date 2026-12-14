import { useMemo } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EQUIPMENT_CATALOG,
  PRINCIPALS,
  type EquipmentItem,
  type PrincipalId,
} from '../data/companyProfile';
import { getEquipmentCopy, UI_COPY } from '../data/translations';
import { EquipmentVisual } from './EquipmentVisual';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE, RevealBlock } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const EQUIPMENT_BG_IMAGE = '/src/assets/images/bg_equipment_subsea_1796724361656.jpg';

export type PrincipalFilter = 'all' | PrincipalId;

interface EquipmentGalleryProps {
  language: Language;
  activePrincipal: PrincipalFilter;
  onPrincipalChange: (filter: PrincipalFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectEquipment: (item: EquipmentItem) => void;
}

export function EquipmentGallery({
  language,
  activePrincipal,
  onPrincipalChange,
  searchQuery,
  onSearchChange,
  onSelectEquipment,
}: EquipmentGalleryProps) {
  const t = UI_COPY[language].gallery;

  const filterTabs: { id: PrincipalFilter; label: string }[] = useMemo(
    () => [
      { id: 'all', label: t.allLabel },
      ...PRINCIPALS.map((p) => ({
        id: p.id,
        label: p.id === 'titan' ? 'Titan Subsea' : p.id === 'secc' ? 'Secc Oil & Gas' : p.name,
      })),
    ],
    [t.allLabel]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EQUIPMENT_CATALOG.filter((item) => {
      const matchesPrincipal =
        activePrincipal === 'all' || item.principalId === activePrincipal;
      if (!matchesPrincipal) return false;
      if (!query) return true;
      const localized = getEquipmentCopy(item, 'id');
      return (
        item.name.toLowerCase().includes(query) ||
        localized.name.toLowerCase().includes(query) ||
        item.principalName.toLowerCase().includes(query) ||
        item.applicationCategory.toLowerCase().includes(query) ||
        localized.applicationCategory.toLowerCase().includes(query) ||
        item.mediaSuitability.toLowerCase().includes(query) ||
        localized.mediaSuitability.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        localized.summary.toLowerCase().includes(query)
      );
    });
  }, [activePrincipal, searchQuery]);

  const countByFilter = useMemo(() => {
    const counts: Record<PrincipalFilter, number> = {
      all: EQUIPMENT_CATALOG.length,
      'gall-thomson': 0,
      klaw: 0,
      titan: 0,
      secc: 0,
    };
    for (const item of EQUIPMENT_CATALOG) {
      counts[item.principalId] += 1;
    }
    return counts;
  }, []);

  const handleReset = () => {
    onPrincipalChange('all');
    onSearchChange('');
  };

  return (
    <section
      id="equipment"
      className="relative overflow-hidden py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
    >
      <SectionBackdrop
        src={EQUIPMENT_BG_IMAGE}
        alt="Deep-sea subsea oil and gas pipeline manifold infrastructure on the ocean floor"
        opacityClass="opacity-70 dark:opacity-70"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 tracking-wide mb-3">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance">
              {t.heading}
            </h2>
          </div>

          <p className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums shrink-0">
            {t.showingPrefix} {filteredItems.length} {t.showingMiddle} {EQUIPMENT_CATALOG.length}{' '}
            {t.showingSuffix}
          </p>
        </RevealBlock>

        {/* Filter Controls Toolbar with Animated Sliding Active Indicator */}
        <RevealBlock
          delay={0.08}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8"
        >
          <div
            role="tablist"
            aria-label="Filter equipment by principal"
            className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto"
          >
            {filterTabs.map((tab) => {
              const isActive = activePrincipal === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onPrincipalChange(tab.id)}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
                    isActive
                      ? 'text-[#0F294D] dark:text-sky-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#0F294D] dark:hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="equipment-principal-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-slate-800 shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 ml-1.5 font-mono text-[11px] opacity-70 tabular-nums">
                    ({countByFilter[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="w-full pl-9 pr-9 py-2 rounded-lg text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-600 dark:focus:ring-sky-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </RevealBlock>

        {/* Gallery Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            className="p-12 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-center"
          >
            <h3 className="font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100">
              {t.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              {t.emptyBody}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#0F294D] text-white dark:bg-sky-500 dark:text-slate-950 hover:bg-[#0369A1] dark:hover:bg-sky-400 transition-colors"
            >
              {t.resetFilters}
            </button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const copy = getEquipmentCopy(item, language);
                return (
                  <motion.button
                    layout
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.28, ease: APPLE_EASE }}
                    onClick={() => onSelectEquipment(item)}
                    className="group text-left rounded-xl bg-white/95 dark:bg-[#111827]/92 backdrop-blur-xs border border-slate-200 dark:border-slate-800 hover:border-sky-600/60 dark:hover:border-sky-400/60 transition-colors duration-150 overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400"
                  >
                    <EquipmentVisual
                      item={item}
                      className="aspect-[4/3] w-full border-b border-slate-200 dark:border-slate-800"
                      imageClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between w-full">
                      <div>
                        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400 font-medium">
                            {item.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.principalName}</span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold text-[#0F294D] dark:text-slate-100 group-hover:text-[#0369A1] dark:group-hover:text-sky-400 transition-colors">
                          {copy.name}
                        </h3>

                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          {copy.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 w-full">
                        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {copy.mediaSuitability}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1] dark:text-sky-400 whitespace-nowrap shrink-0">
                          <span>{t.cardCta}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
