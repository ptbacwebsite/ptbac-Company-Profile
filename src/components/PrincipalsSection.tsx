import { ArrowUpRight, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { PRINCIPALS, type PrincipalId } from '../data/companyProfile';
import { UI_COPY } from '../data/translations';
import type { Language } from './LanguageSwitcher';
import { APPLE_EASE, RevealBlock, StaggerGrid } from './MotionPrimitives';
import { SectionBackdrop } from './SectionBackdrop';

const PRINCIPALS_BG_IMAGE = '/src/assets/images/bg_principals_fpso_1796724363040.jpg';

interface PrincipalsSectionProps {
  language: Language;
  onFilterByPrincipal: (principalId: PrincipalId) => void;
}

export function PrincipalsSection({ language, onFilterByPrincipal }: PrincipalsSectionProps) {
  const t = UI_COPY[language].principals;

  return (
    <section
      id="principals"
      className="relative overflow-hidden py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
    >
      <SectionBackdrop
        src={PRINCIPALS_BG_IMAGE}
        alt="Offshore FPSO vessel transferring crude oil via floating marine hose string to a shuttle tanker"
        opacityClass="opacity-75 dark:opacity-65"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold text-sky-800 dark:text-sky-300 tracking-wide mb-3">
            {t.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294D] dark:text-slate-100 text-balance">
            {t.heading}
          </h2>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PRINCIPALS.map((principal, index) => {
            const copy = t.items[principal.id];
            return (
              <motion.article
                key={principal.id}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: APPLE_EASE },
                  },
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
                className="p-6 sm:p-8 rounded-xl bg-white/92 dark:bg-[#111827]/90 backdrop-blur-xs border border-slate-200 dark:border-slate-800 hover:border-sky-600/40 dark:hover:border-sky-400/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                      0{index + 1} · {copy.tagline}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F294D] dark:text-slate-100">
                    {principal.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-400">
                    {copy.specialty}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {copy.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onFilterByPrincipal(principal.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] dark:text-sky-400 hover:text-[#0F294D] dark:hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.viewEquipment(principal.name)}</span>
                  </button>

                  <a
                    href={principal.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F294D] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.officialSite}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
