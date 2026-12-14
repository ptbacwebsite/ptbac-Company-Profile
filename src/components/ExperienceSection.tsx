import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_EXPERIENCE,
  type ClientSectorGroup,
} from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE, RevealBlock } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const EXPERIENCE_BG_IMAGE = '/src/assets/images/bg_experience_refinery_1796827178542.jpg';

export type ExperienceFilter = 'all' | ClientSectorGroup;

interface ExperienceSectionProps {
  language: Language;
  activeFilter: ExperienceFilter;
  onFilterChange: (filter: ExperienceFilter) => void;
}

const DEFAULT_VISIBLE_SITES = 5;
const FEATURED_VISIBLE_SITES = 6;

export function ExperienceSection({
  language,
  activeFilter,
  onFilterChange,
}: ExperienceSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const t = UI_COPY[language].experience;

  const filteredClients =
    activeFilter === 'all'
      ? CLIENT_EXPERIENCE
      : CLIENT_EXPERIENCE.filter((item) => item.group === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filterTabs: { id: ExperienceFilter; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'pertamina', label: t.filters.pertamina },
    { id: 'upstream-petrochem', label: t.filters.upstream },
  ];

  const getCardColSpanClass = (clientId: string) => {
    if (clientId === 'pertamina-phe') {
      return 'md:col-span-6';
    }
    const upstreamIndex = filteredClients
      .filter((item) => item.id !== 'pertamina-phe')
      .findIndex((item) => item.id === clientId);

    if (upstreamIndex === 0 || upstreamIndex === 1) {
      return 'md:col-span-3 lg:col-span-2';
    }
    if (upstreamIndex === 2) {
      return 'md:col-span-2 lg:col-span-2';
    }
    return 'md:col-span-2 lg:col-span-3';
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
    >
      <SectionBackdrop
        src={EXPERIENCE_BG_IMAGE}
        alt="Indonesian coastal oil refinery and marine tanker loading jetty at golden hour"
        opacityClass="opacity-70 dark:opacity-65"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealBlock className="max-w-2xl mb-8 p-6 sm:p-7 rounded-xl bg-white/88 dark:bg-[#111827]/88 backdrop-blur-xs border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 tracking-wide mb-3">
            {t.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance">
            {t.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {t.subtitle}
          </p>
        </RevealBlock>

        {/* Client Sector Segmented Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-1.5 p-1 w-fit rounded-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 ${
                  isActive
                    ? 'bg-white dark:bg-[#1E293B] text-[#0F294D] dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F294D] dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Client Cards Grid */}
        <div
          key={activeFilter}
          className="grid grid-cols-1 md:grid-cols-6 gap-5 items-stretch"
        >
          {filteredClients.map((client, index) => {
            const isFeatured = client.id === 'pertamina-phe';
            const visibleLimit = isFeatured
              ? FEATURED_VISIBLE_SITES
              : DEFAULT_VISIBLE_SITES;
            const isExpanded = Boolean(expandedIds[client.id]);
            const hasMore = client.sites.length > visibleLimit;
            const visibleSites = isExpanded
              ? client.sites
              : client.sites.slice(0, visibleLimit);
            const remainingCount = client.sites.length - visibleLimit;

            return (
              <motion.article
                key={client.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(index * 0.035, 0.28),
                  ease: APPLE_EASE,
                }}
                className={`h-full p-6 rounded-xl bg-white/92 dark:bg-[#111827]/92 backdrop-blur-xs border border-slate-200 dark:border-slate-800 hover:border-sky-600/40 dark:hover:border-sky-400/40 transition-colors flex flex-col justify-between ${getCardColSpanClass(
                  client.id
                )}`}
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-400 truncate">
                    {t.groups[client.group]}
                  </p>

                  {/* Client Title */}
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F294D] dark:text-slate-100 leading-snug">
                    {client.customer}
                  </h3>

                  {client.entitiesSummary && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {client.entitiesSummary}
                    </p>
                  )}

                  {/* Unboxed site count summary */}
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {t.siteCountLabel(client.sites.length)}
                  </p>

                  {/* Site Locations */}
                  <ul
                    className={
                      isFeatured
                        ? 'mt-5 pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8'
                        : 'mt-5 pt-2 border-t border-slate-200 dark:border-slate-800'
                    }
                  >
                    {visibleSites.map((entry) => (
                      <li
                        key={entry.site}
                        className={`py-2.5 border-b border-slate-100 dark:border-slate-800/70 text-xs sm:text-sm ${
                          isFeatured ? '' : 'last:border-b-0'
                        }`}
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-200 leading-snug">
                          {entry.site}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {hasMore && (
                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(client.id)}
                      className="inline-flex items-center gap-1.5 py-1 text-xs font-semibold text-[#0369A1] dark:text-sky-400 hover:text-[#0F294D] dark:hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400 rounded"
                    >
                      <span>
                        {isExpanded
                          ? t.showLessSites
                          : t.showMoreSites(remainingCount)}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
